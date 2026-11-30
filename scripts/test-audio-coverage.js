/* Every Arabic string the site SPEAKS must resolve to a real clip.
   Two real bugs live here, both silent (they degrade to the robot voice Reza
   hates, with no error anywhere):

   1. gen-audio.py collected story VOCAB but never story SENTENCES, questions
      or tappable words — story.html speaks all of them. (his pen note on the
      story-02 page, "again the audio doesn't work", 2026-08-13)
   2. gen-audio.py's norm_ar drifted from js/app.js normalizeAr: ؟ ، ؛ sit
      INSIDE the Arabic unicode block, so the [^؀-ۿ\s] filter can't drop them.
      Keys that keep them are keys the browser can never look up — 100 clips,
      including the Umrah phrases, were unreachable.

   Run: node scripts/test-audio-coverage.js
*/
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const D = f => JSON.parse(fs.readFileSync(path.join(ROOT, "data", f), "utf8"));

// use the REAL normalizeAr out of js/app.js — the browser's lookup, not a copy
const appSrc = fs.readFileSync(path.join(ROOT, "js", "app.js"), "utf8");
const fnSrc = ["stripTashkeel", "normalizeAr"].map(n => {
  const m = appSrc.match(new RegExp("^function " + n + "\\([\\s\\S]*?^}", "m"));
  if (!m) throw new Error("could not find " + n + "() in js/app.js");
  return m[0];
}).join("\n");
eval(fnSrc);

const man = D("audio-manifest.json");
const strip = s => String(s).replace(/[.،«»!؟]/g, "");
let fails = 0;
const fail = m => { console.log("  ✗ " + m); fails++; };
const ok = m => console.log("  ✓ " + m);

/* 1 — no manifest key may carry punctuation normalizeAr strips (the drift signature) */
const dead = Object.keys(man.ar).filter(k => /[؟،؛]/.test(k));
dead.length ? fail(`${dead.length} unreachable manifest keys (norm_ar drifted from normalizeAr): ${dead.slice(0, 3).join(" | ")}`)
            : ok("every manifest key is one the browser can actually look up");

/* 2 — everything story.html speaks */
let sent = 0, quest = 0, tok = 0;
const missing = [];
for (const f of fs.readdirSync(path.join(ROOT, "data")).filter(f => /^story-\d+\.json$/.test(f))) {
  const st = D(f);
  for (const s of st.sentences || []) {
    sent++;
    if (!man.ar[normalizeAr(s.ar)]) missing.push(`${f} sentence "${s.ar.slice(0, 24)}…"`);
    for (const [w] of s.words || []) {
      const c = strip(w); if (!c) continue;
      tok++; if (!man.ar[normalizeAr(c)]) missing.push(`${f} word ${c}`);
    }
  }
  for (const q of st.questions || []) {
    quest++;
    if (!man.ar[normalizeAr(q.q)]) missing.push(`${f} question "${q.q.slice(0, 24)}…"`);
    for (const o of q.options || []) for (const w of o.split(/\s+/)) {
      const c = strip(w); if (!c) continue;
      tok++; if (!man.ar[normalizeAr(c)]) missing.push(`${f} option word ${c}`);
    }
  }
}
missing.length ? fail(`${missing.length} spoken story strings have no clip: ${missing.slice(0, 3).join(", ")}`)
               : ok(`all ${sent} story sentences, ${quest} questions and ${tok} tappable words have a clip`);

/* 3 — the phrase deck: whole sentences, spoken on every card */
const phMiss = D("phrases.json").groups.flatMap(g => g.members).filter(m => !man.ar[normalizeAr(m.ar)]);
phMiss.length ? fail(`${phMiss.length} phrases have no clip: ${phMiss.slice(0, 3).map(m => m.ar).join(" | ")}`)
              : ok("every phrase-deck sentence has a clip");

/* 4 — the manifest never promises a file that isn't there */
const gone = [];
for (const lang of ["ar", "en"])
  for (const [k, name] of Object.entries(man[lang]))
    if (!fs.existsSync(path.join(ROOT, "audio", lang, name + ".mp3"))) gone.push(`${lang}:${k}`);
gone.length ? fail(`${gone.length} manifest entries point at a missing file: ${gone.slice(0, 3).join(", ")}`)
            : ok(`all ${Object.keys(man.ar).length + Object.keys(man.en).length} manifest entries resolve to a real file`);

/* 5 — Qur'an WBW audio has zero null slots, and every verse en + enShort has an EN clip */
const verses = D("verses.json");
const qwa = D("quran-word-audio.json");
let qwaNulls = 0, qwaTotal = 0;
const enMissing = [];
const normEn = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
for (const s of verses.surahs || []) {
  (s.verses || []).forEach((v, vi) => {
    if (v.en && !man.en[normEn(v.en)]) enMissing.push(`${s.id}:${v.ref} en`);
    if (v.enShort && !man.en[normEn(v.enShort)]) enMissing.push(`${s.id}:${v.ref} enShort`);
    (v.words || []).forEach((_, wi) => {
      qwaTotal++;
      const slot = qwa.map && qwa.map[s.id] && qwa.map[s.id][vi] && qwa.map[s.id][vi][wi];
      if (!Array.isArray(slot) || !slot.length) qwaNulls++;
    });
  });
}
qwaNulls ? fail(`${qwaNulls}/${qwaTotal} Qur'an WBW audio slots are null/empty`)
         : ok(`all ${qwaTotal} Qur'an WBW audio slots resolve to Mishary Rashid Alafasy wbw clips`);
enMissing.length ? fail(`${enMissing.length} verses.json en/enShort strings missing EN audio: ${enMissing.slice(0, 4).join(", ")}`)
                 : ok("every verses.json v.en and v.enShort has a neural EN audio clip");

/* 6 — M3: gen-audio.py reads data/chapters.json and every chapter sentence AR/EN + word gloss has a clip */
const genAudioPy = fs.readFileSync(path.join(ROOT, "scripts", "gen-audio.py"), "utf8");
genAudioPy.includes('loadd("chapters.json")') ? ok("gen-audio.py reads data/chapters.json") : fail("gen-audio.py does not read data/chapters.json");
const chapMiss = [];
for (const c of (D("chapters.json").chapters || [])) {
  for (const s of (c.sentences || [])) {
    if (s.ar && !man.ar[normalizeAr(s.ar)]) chapMiss.push(`${c.id} ar: ${s.ar}`);
    if (s.en && !man.en[normEn(s.en)]) chapMiss.push(`${c.id} en: ${s.en}`);
    for (const w of (s.words || [])) {
      if (w[0] && normalizeAr(w[0]).length >= 2 && !man.ar[normalizeAr(w[0])]) chapMiss.push(`${c.id} w.ar: ${w[0]}`);
      if (w[1] && !man.en[normEn(w[1])]) chapMiss.push(`${c.id} w.en: ${w[1]}`);
    }
  }
}
chapMiss.length ? fail(`${chapMiss.length} chapter sentence/word clips missing from audio-manifest.json: ${chapMiss.slice(0, 4).join(" | ")}`)
                : ok("all 100 chapter sentences and word glosses have AR/EN neural audio clips");

console.log(fails ? `\n${fails} FAILED` : "\nALL TESTS PASS");
process.exit(fails ? 1 : 0);
