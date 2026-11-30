/* gen-aliases.js — one word, one card (COACH-LOOP gap E, built 12 Oct)
   The same word is carded under several keys (ev-…, qc:, story-NN:, qw:, w:, tw:),
   and 31 sentences carry two keys for one Arabic string. The scheduler used to
   schedule each twin separately and the counts doubled. This writes data/aliases.json:
   { groups: { canonical: [every key for that word or sentence] } }. js/srs.js writes
   a verdict to every key in the group and counts the group once; app.js adopts the
   strongest existing card into the whole group on load.
   Run: node scripts/gen-aliases.js  (after gen-sentences.js) */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const D = f => JSON.parse(fs.readFileSync(path.join(ROOT, "data", f), "utf8"));
const norm = s => String(s || "").replace(/[ً-ٰـۖ-ۭ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/[؟،؛.!?,]/g, "").replace(/[^؀-ۿ\s]/g, "").replace(/\s+/g, " ").trim();
const vocKey = s => String(s || "")
  .replace(/\u06E1/g, "\u0652")
  .replace(/[\u0640\u06D6-\u06ED\u0653]/g, "")
  .replace(/ٱ/g, "ا")
  .replace(/(^|\s)ال\u0652/g, "$1ال")
  .replace(/\u064E?\u0670/g, "\u0670")
  .replace(/\u0621\u064E?\u0627/g, "آ")
  .replace(/([\u064E-\u0650\u064B-\u064D])\u0651/g, "\u0651$1")
  .replace(/^([؀-ۿ])\u0651/, "$1")
  .replace(/[؟،؛.!?,]/g, "")
  .replace(/\u0652(?=\s|$)/g, "")
  .replace(/وا\u0652(?=\s|$)/g, "وا")
  .replace(/\s+/g, " ").trim();
const nounCaseStem = vk => String(vk || "").split(" ").map(w => {
  w = w.replace(/[\u064B\u064C\u064D\u064F\u0650]$/g, "");
  w = w.replace(/ا\u064B$/g, "ا");
  if (/^ال/.test(w) || /\u0629\u064E$/.test(w)) w = w.replace(/\u064E$/g, "");
  return w;
}).join(" ");

const parent = new Map();
const find = k => { while (parent.has(k) && parent.get(k) !== k) k = parent.get(k); return k; };
const union = (a, b) => { if (!parent.has(a)) parent.set(a, a); if (!parent.has(b)) parent.set(b, b); const ra = find(a), rb = find(b); if (ra !== rb) parent.set(rb, ra); };

/* words: every key list the bank already resolved per word (homograph-safe in gen-sentences.js) */
const bank = D("sentence-bank.json");
bank.sentences.forEach(s => (s.words || []).forEach(w => {
  const keys = (w && w.keys) || [];
  for (let i = 1; i < keys.length; i++) union(keys[0], keys[i]);
}));
/* sentences & vocabulary: the same Arabic under two keys (bank, chapters, classes, everyday, quran-core, families, phrases, verses, Say your day) */
const byNorm = new Map();
const byNormStem = new Map();
const normStems = new Map();
const claim = (ar, key) => {
  const n = norm(ar);
  if (!n || !key) return;
  const st = nounCaseStem(vocKey(ar));
  if (!normStems.has(n)) normStems.set(n, new Set());
  if (st) normStems.get(n).add(st);
  if (!byNorm.has(n)) byNorm.set(n, []);
  if (!byNorm.get(n).includes(key)) byNorm.get(n).push(key);
  const nk = n + "|" + st;
  if (!byNormStem.has(nk)) byNormStem.set(nk, []);
  if (!byNormStem.get(nk).includes(key)) byNormStem.get(nk).push(key);
};
bank.sentences.forEach(s => claim(s.ar, s.key));
try { D("chapters.json").chapters.forEach(c => (c.sentences || []).forEach((s, i) => claim(s.ar, `chap:${c.num}:${i}`))); } catch (e) {}
try {
  D("classes.json").classes.forEach(c => {
    (c.sentences || []).forEach((s, i) => claim(s.ar, `cls:${c.id}:${i}`));
    (c.vocabulary || []).forEach(v => claim(v.ar, v.key));
  });
} catch (e) {}
try { D("quran-core.json").words.forEach((w, i) => claim(w.ar, `qc:${i}`)); } catch (e) {}
try {
  D("everyday.json").groups.forEach(g => g.members.forEach((m, i) => {
    claim(m.ar, `ev-${g.id}:${i}`);
    if (m.ar.includes("/")) m.ar.split("/").map(p => p.trim()).filter(Boolean).forEach(p => claim(p, `ev-${g.id}:${i}`));
  }));
} catch (e) {}
try { D("families.json").families.forEach(f => (f.members || []).forEach((m, i) => claim(m.ar, `fam-${f.id}:${i}`))); } catch (e) {}
try { D("phrases.json").groups.forEach(g => g.members.forEach((m, i) => claim(m.ar, `ph-${g.id}:${i}`))); } catch (e) {}
try { D("myday.json").sentences.forEach(s => claim(s.ar, s.id)); } catch (e) {}
try {
  D("verses.json").surahs.forEach(s => {
    const vs = s.verses || [];
    vs.forEach((v, vi) => {
      claim(v.ar, `s:q:${s.id}:${vi}`);
      (v.words || []).forEach((w, wi) => claim(Array.isArray(w) ? w[0] : w.ar, `qw:${s.id}:${vi}:${wi}`));
    });
    // Legacy 1-based tail-key bridge (e.g. s:q:fatiha:7 -> s:q:fatiha:6, s:q:kursi:1 -> s:q:kursi:0)
    if (vs.length > 0) union(`s:q:${s.id}:${vs.length - 1}`, `s:q:${s.id}:${vs.length}`);
  });
} catch (e) {}
let sentDupes = 0;
byNorm.forEach((keys, n) => {
  const isHomograph = !n.includes(" ") && (normStems.get(n) ? normStems.get(n).size : 0) > 1;
  if (!isHomograph) {
    if (keys.length > 1) { sentDupes++; for (let i = 1; i < keys.length; i++) union(keys[0], keys[i]); }
  }
});
byNormStem.forEach((keys, nk) => {
  const n = nk.split("|")[0];
  const isHomograph = !n.includes(" ") && (normStems.get(n) ? normStems.get(n).size : 0) > 1;
  if (isHomograph && keys.length > 1) {
    sentDupes++;
    for (let i = 1; i < keys.length; i++) union(keys[0], keys[i]);
  }
});

/* groups, canonical = the key the site prefers (a real deck card before a form key) */
const rank = k => /^(qc|ev-|ph-|story-|fam-|chap)/.test(k) ? 0 : /^(qw|qs|s:|md:)/.test(k) ? 1 : /^tw:/.test(k) ? 3 : 2;
const groups = new Map();
parent.forEach((_, k) => { const r = find(k); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(k); });
const out = {};
groups.forEach(keys => {
  if (keys.length < 2) return;
  keys.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, undefined, { numeric: true }));
  out[keys[0]] = keys;
});
const json = { version: 1, built: new Date().toISOString().slice(0, 10), note: "one word, one card — js/srs.js writes a verdict to every key here and counts the group once", groups: out };
fs.writeFileSync(path.join(ROOT, "data", "aliases.json"), JSON.stringify(json));
const n = Object.keys(out).length, total = Object.values(out).reduce((a, g) => a + g.length, 0);
console.log(`aliases.json: ${n} groups covering ${total} keys (${sentDupes} duplicated sentences)`);
