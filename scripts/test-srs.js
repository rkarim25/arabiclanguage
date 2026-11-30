/* The scheduler that owns the interval — js/srs.js. Pins the promises made to
   Reza on 2026-10-09: he gives a verdict (✗ ≈ ✓ ★), the site sets the date;
   time actually spent away drives the schedule; same-day repeats cannot inflate;
   a stumble never promotes; one tap never makes a word "solid"; legacy cards
   migrate without losing their box; batches balance new and old and never come
   back empty while there is anything to show.
   Run: node scripts/test-srs.js */
const path = require("path");
const SRS = require(path.join(__dirname, "..", "js", "srs.js"));
const DAY = 86400000;
let fails = 0;
const ok = m => console.log("  ✓ " + m);
const fail = m => { console.log("  ✗ " + m); fails++; };
const yes = (c, m) => (c ? ok(m) : fail(m));
const T0 = Date.parse("2026-10-01T09:00:00Z");

console.log("\n-- verdicts set the date, he doesn't --");
{
  let c = SRS.next(null, "yes", T0);
  yes(c.s === 2 && c.box <= 1 && (c.due - T0) / DAY > 1.5, "a new ✓ card comes back in ~2 days and sits in box ≤ 1");
  c = SRS.next(null, "no", T0);
  yes(c.box === 0 && c.due - T0 === 10 * 60000 && c.l === 1, "a new ✗ card comes back in 10 minutes, box 0, one lapse");
  c = SRS.next(null, "solid", T0);
  yes(c.s === 5 && c.box === 1, "ONE ★ tap on a new word is a claim: box stays ≤ 1 (not solid)");
  const c2 = SRS.next(c, "solid", T0 + 1 * DAY);
  yes(c2.n === 2 && c2.box >= 2 && c2.s > 8, "★ again the next day is proof: box ≥ 2, stability > 8 d");
}

console.log("\n-- time away drives the schedule --");
{
  const base = SRS.next(SRS.next(null, "yes", T0), "yes", T0 + 2 * DAY);   // s ≈ 5 d
  const onTime = SRS.next(base, "yes", base.u + base.s * DAY);
  const late = SRS.next(base, "yes", base.u + 6 * base.s * DAY);
  yes(late.s > onTime.s * 1.5, `a ✓ after a LONG gap grows stability more than an on-time ✓ (${late.s} vs ${onTime.s})`);
  let same = base;
  for (let i = 0; i < 5; i++) same = SRS.next(same, "yes", base.u + (i + 1) * 60000);
  yes(same.s < base.s * 1.35, `five ✓ within minutes barely move stability (${base.s} → ${same.s})`);
  yes(same.n === base.n, "…and do not add distinct-day proofs");
  const early = SRS.next(base, "yes", base.u + 0.2 * base.s * DAY);
  yes(early.s >= base.s * 1.05, "an early ✓ still never shrinks stability");
}

console.log("\n-- ✗ and ≈ --");
{
  let c = { box: 4, due: T0 + 14 * DAY, u: T0, s: 14, d: 5, n: 3, r: 4, l: 0, g: "yes", ls: T0 };
  const miss = SRS.next(c, "no", T0 + 10 * DAY);
  yes(miss.box === 0 && miss.s < 2 && miss.due - (T0 + 10 * DAY) === 600000, "✗ on a 14-day word collapses it and asks again in 10 min");
  const re = SRS.next(miss, "yes", miss.u + 11 * 60000);
  yes(re.s >= 1 && re.box <= 1, "✓ eleven minutes after a ✗ graduates to a day, not a week");
  const stumble = SRS.next(c, "maybe", T0 + 10 * DAY);
  yes(stumble.box === 4 && stumble.s >= 14 && stumble.s < 30, "≈ holds the band — never promotes, never resets");
  const s3 = { box: 2, due: T0 + 5 * DAY, u: T0, s: 5, d: 5, n: 2, r: 3, l: 0, g: "yes", ls: T0 };
  yes(SRS.next(s3, "maybe", T0 + 5 * DAY).box === 2, "≈ at the top of a band stays in the band");
  const retired = SRS.rate("k", "yes", { srs: { k: { box: 5, due: SRS.NEVER_DUE, b: "never", u: T0 } } });
  yes(!retired.b && retired.g === "yes", "a ✓ on a ⊘ word is a verdict again — it un-retires (12 Oct: the tap used to be a silent no-op)");
  const stillRet = SRS.rate("k", "maybe", { srs: { k: { box: 5, due: SRS.NEVER_DUE, b: "never", u: T0 } } });
  yes(stillRet.b === "never", "…a ≈ alone leaves it retired");
  const unret = SRS.next({ box: 5, due: SRS.NEVER_DUE, b: "never", u: T0 }, "no", T0 + DAY);
  yes(!unret.b && unret.box === 0, "…and a ✗ un-retires it");
}

console.log("\n-- legacy cards --");
{
  const old = { box: 3, due: T0 + 7 * DAY, u: T0 };
  const m = SRS.migrate(Object.assign({}, old), T0 + DAY);
  yes(Math.abs(m.s - 7) < 0.01 && m.n === 2, "a box-3 card migrates to s = 7 d with two proofs (keeps its standing)");
  const after = SRS.next(old, "yes", T0 + 7 * DAY);
  yes(after.box >= 3, "…and a ✓ on it does not demote it");
  const r = SRS.retrievability(SRS.migrate({ box: 5, due: T0 + 30 * DAY, u: T0 }), T0 + 30 * DAY);
  yes(Math.abs(r - 0.9) < 0.001, "recall at the due date is the 90% target");
  yes(SRS.boxFromS(30, 5) === 5 && SRS.boxFromS(0.5, 5) === 0 && SRS.boxFromS(30, 1) === 1, "box projection: 30 d → 5, <1 d → 0, unproven → ≤ 1");
  yes(SRS.FROM_LEGACY.good === "yes" && SRS.FROM_LEGACY.hard === "maybe" && SRS.FROM_LEGACY.strong === "solid" && SRS.TO_LEGACY.no === "repeat", "old grades and buckets map both ways");
}

console.log("\n-- batches --");
{
  const now = T0 + 30 * DAY;
  const srs = {};
  const pool = [];
  for (let i = 0; i < 30; i++) {
    pool.push({ key: "k" + i });
    if (i < 10) srs["k" + i] = { box: 2, due: now - DAY, u: now - 5 * DAY, s: 4, d: 5, n: 2, r: 2, l: 0, g: "yes", ls: now - 5 * DAY };          // due
    else if (i < 20) srs["k" + i] = { box: 3, due: now + 10 * DAY, u: now - DAY, s: 11, d: 5, n: 2, r: 3, l: 0, g: "solid", ls: now - DAY };    // ahead
  }
  srs.k3.g = "no"; srs.k3.box = 0; srs.k3.s = 0.3;
  const b = SRS.buildBatch(pool, { size: 10, srs, now });
  const nDue = b.filter(x => +x.key.slice(1) < 10).length, nNew = b.filter(x => +x.key.slice(1) >= 20).length;
  yes(b.length === 10 && nDue === 7 && nNew === 3, `balanced = 7 due + 3 new (${nDue}/${nNew})`);
  const w = SRS.buildBatch(pool, { size: 10, srs, now, mode: "weakest" });
  yes(w[0].key === "k3", "weakest-first leads with the ✗ card");
  const redo = SRS.buildBatch(pool, { size: 10, srs, now, mode: "redo", redoKeys: b.map(x => x.key) });
  yes(redo.length === 10 && redo.every(x => b.some(y => y.key === x.key)) && redo[0].key === "k3", "redo keeps the same ten, re-ordered weakest first");
  const noneDue = SRS.buildBatch(pool.slice(10, 20), { size: 10, srs, now });
  yes(noneDue.length === 10, "nothing due and nothing new → the ten closest to fading, never an empty batch");
  const cool = new Set(b.map(x => x.key));
  const nxt = SRS.buildBatch(pool, { size: 10, srs, now, exclude: cool });
  yes(nxt.every(x => !cool.has(x.key)), "session cooldown keeps the last batch out of the next one");
  const boosted = SRS.buildBatch(pool, { size: 10, srs, now, boost: k => (k === "k9" ? 100 : 0) });
  yes(boosted[0].key === "k9", "a recent test miss jumps the queue");
}

console.log("\n-- bounds & labels --");
{
  let c = null;
  for (let i = 0; i < 40; i++) c = SRS.next(c, "solid", (c ? c.due : T0) + DAY);
  yes(c.s <= SRS.P.sMax && isFinite(c.due), "stability is capped and due is finite after 40 ★");
  c = null;
  for (let i = 0; i < 20; i++) c = SRS.next(c, "no", T0 + i * 60000);
  yes(c.s >= SRS.P.sMin && c.l === 20, "stability has a floor after 20 ✗ and lapses are counted");
  yes(/min/.test(SRS.nextLabel({ due: Date.now() + 600000 })) && /tomorrow/.test(SRS.nextLabel({ due: Date.now() + DAY })) && /wk/.test(SRS.nextLabel({ due: Date.now() + 21 * DAY })), "next-date labels read as minutes / tomorrow / weeks");
  const html = SRS.rateBarHtml("ev-x:1", "rateWord", [3]);
  yes(/m-dot m-grey/.test(html) && /✗/.test(html) && /≈/.test(html) && /✓/.test(html) && !/★/.test(html) && /rateWord\('ev-x:1', 'yes', 3\)/.test(html) && /⊘/.test(html), "the inline bar carries the earned dot + neutral ✗ · ≈ · ✓ + ⊘ and the handler call");
}

console.log("\n-- live earned mastery dots (⚪ / 🔴 / 🟡 / 🟢) --");
{
  const srs = {};
  yes(SRS.masteryState("w:1", { srs, now: T0 }).level === "grey", "unseen card starts as ⚪ grey (Unseen)");
  SRS.rate("w:1", "no", { srs, now: T0 });
  yes(SRS.masteryState("w:1", { srs, now: T0 + 60000 }).level === "red", "missed card turns 🔴 red (Needs work)");
  SRS.rate("w:2", "yes", { srs, now: T0 });
  yes(SRS.masteryState("w:2", { srs, now: T0 + 3600000 }).level === "amber", "1st-day ✓ turns 🟡 amber (Building) — cannot fake green in one sitting");
  SRS.rate("w:2", "yes", { srs, now: T0 + 2 * DAY });
  yes(SRS.masteryState("w:2", { srs, now: T0 + 2.5 * DAY }).level === "green", "2nd-day ✓ earns 🟢 green (Mastered across 2+ days)");
  yes(SRS.masteryState("w:2", { srs, now: T0 + 40 * DAY }).level === "amber", "overdue card whose recall decayed below 85% drops from 🟢 green back to 🟡 amber dynamically");
  SRS.rate("w:3", "retire", { srs, now: T0 });
  yes(SRS.masteryState("w:3", { srs, now: T0 }).level === "green", "⊘ retired card counts as 🟢 green");
  const sc = SRS.summaryCounts(["w:1", "w:2", "w:3", "w:4"], { srs, now: T0 + 2.5 * DAY });
  yes(sc.green === 2 && sc.red === 1 && sc.grey === 1 && sc.total === 4, `summaryCounts tallies green/amber/red/grey accurately (${JSON.stringify(sc)})`);
}


console.log("\n-- the 12 Oct audit: no compounding, local days, a backlog throttles new cards --");
{
  const local = (y, m, d, h) => new Date(y, m - 1, d, h, 0, 0).getTime();
  let c = SRS.next(null, "solid", local(2026, 10, 1, 9));
  for (let i = 1; i <= 5; i++) c = SRS.next(c, "solid", local(2026, 10, 1, 9) + i * 60000);
  yes(c.s <= 7 && (c.due - local(2026, 10, 1, 9)) / DAY <= 7.5, `five ★ in five minutes on a new card stay within a week (s=${c.s}, due in ${Math.round((c.due - local(2026, 10, 1, 9)) / DAY)} d)`);
  yes(c.box <= 1 && c.n === 1, "…and it is still one day's proof, box ≤ 1");
  const a = SRS.next(SRS.next(null, "yes", local(2026, 10, 2, 6)), "yes", local(2026, 10, 2, 18));
  yes(a.n === 1, "06:00 and 18:30 the same day are ONE day of proof (not two 12-hour halves)");
  const b = SRS.next(SRS.next(null, "yes", local(2026, 10, 2, 22)), "yes", local(2026, 10, 3, 8));
  yes(b.n === 2, "22:00 and 08:00 the next morning are TWO days of proof");
  const srs = {}, pool = [];
  const now = local(2026, 10, 5, 9);
  for (let i = 0; i < 25; i++) { pool.push({ key: "d" + i }); srs["d" + i] = { s: 1, u: now - 5 * DAY, box: 1, n: 1, g: "yes", due: now - DAY }; }
  for (let i = 0; i < 10; i++) pool.push({ key: "n" + i });
  const batch = SRS.buildBatch(pool, { size: 10, srs, now });
  yes(batch.filter(x => /^n/.test(x.key)).length === 1, `with 25 due, a batch carries ONE new card, not three (${batch.filter(x => /^n/.test(x.key)).length})`);
}

console.log("\n-- M1.2 & M1.3: s:q: tail-key preservation & homograph-safe aliases --");
{
  const fs = require("fs");
  const ROOT = path.join(__dirname, "..");
  const aliases = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "aliases.json"), "utf8"));
  SRS.setAliases(aliases.groups);

  // Tail-key adoption preserves legacy 1-based last-verse cards
  const migSrs = {
    "s:q:fatiha:7": { box: 3, due: T0 + 7 * DAY, u: T0 },
    "s:q:kursi:1": { box: 2, due: T0 + 3 * DAY, u: T0 }
  };
  SRS.adoptAliases(migSrs);
  yes(migSrs["s:q:fatiha:6"] && migSrs["s:q:fatiha:6"].box === 3 &&
      migSrs["s:q:kursi:0"] && migSrs["s:q:kursi:0"].box === 2,
    "adoptAliases preserves legacy 1-based tail keys (s:q:fatiha:7 -> :6, s:q:kursi:1 -> :0)");

  const verses = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "verses.json"), "utf8"));
  const singleVerseSurahs = new Set((verses.surahs || []).filter(s => (s.verses || []).length === 1).map(s => s.id));
  const groupList = Object.values(aliases.groups);
  const no01Collision = groupList.every(g => {
    const z = g.find(k => /^s:q:([^:]+):0$/.test(k));
    if (!z) return true;
    const sur = z.split(":")[2];
    if (singleVerseSurahs.has(sur)) return true; // 1-verse surah bridges legacy 1-based tail :1 -> :0
    return !g.includes(`s:q:${sur}:1`);
  });
  yes(no01Collision, "no multi-verse surah alias group merges s:q:<surah>:0 with s:q:<surah>:1");

  // Minimal-pair non-collision checks
  const shareGroup = (a, b) => (SRS.aliasOf(a) || []).includes(b);
  const minimalPairs = [
    ["qc:0", "qc:60"],
    ["qc:6", "qc:61"],
    ["qc:6", "qc:66"],
    ["qc:6", "ev-time:0"],
    ["qc:1", "qw:ikhlas:3:2"],
    ["ev-lesson-muawwidhatayn:10", "ev-lesson-divine:0"],
    ["ev-lesson-muawwidhatayn:10", "qw:fatiha:3:0"],
    ["qc:62", "qc:93"],
    ["qc:62", "fam-3lm:2"],
    ["qc:110", "qc:143"],
    ["fam-ktb:0", "fam-ktb:2"],
    ["fam-ktb:0", "fam-ktb:4"],
    ["ev-lesson-routine:0", "qc:70"],
    ["ev-people:1", "ev-people:2"],
    ["fam-dhhb:0", "fam-dhhb:4"],
    // Cross-الـ homograph pairs (M1 Iteration 2 regression)
    ["qc:7", "qw:kursi:0:48"],
    ["qc:46", "qw:nas:5:1"],
    ["ev-lesson-muawwidhatayn:1", "fam-flq:1"],
    ["qw:falaq:0:3", "fam-flq:1"],
    ["qc:69", "qs:81:20:0"],
    ["qs:81:27:3", "qs:92:3:2"],
    ["qs:78:17:2", "qw:kawthar:1:0"],
    ["qs:87:3:1", "qw:qadr:0:4"],
    ["fam-ktb:4", "qs:83:7:2"],
    ["ev-haram:3", "qs:79:35:4"],
    ["ev-lesson-routine:19", "qs:81:16:1"],
    ["qc:77", "qs:92:17:1"]
  ];
  const badPair = minimalPairs.find(([a, b]) => shareGroup(a, b));
  yes(!badPair, badPair ? `minimal pair collided: ${badPair[0]} vs ${badPair[1]}` : `all ${minimalPairs.length} semantic minimal pairs stay strictly separate in aliases.json`);

  // Same-word aliases remain preserved (including genuine الـ pairs)
  yes(shareGroup("qc:1", "qw:fatiha:0:1") &&
      shareGroup("qc:20", "fam-qwl:4") &&
      shareGroup("qc:20", "qw:ikhlas:0:0") &&
      shareGroup("ev-lesson-muawwidhatayn:10", "qw:nas:1:0") &&
      shareGroup("qc:119", "qw:fatiha:3:2") &&
      shareGroup("qc:51", "qw:fatiha:0:3") &&
      shareGroup("qc:147", "qw:fatiha:1:0") &&
      shareGroup("ev-lesson-muawwidhatayn:1", "qw:falaq:0:3") &&
      shareGroup("qw:fatiha:6:0", "qw:fatiha:5:1"),
    "true same-word and genuine الـ aliases remain linked (din, rahim, hamd, falaq, sirat)");

  // js/app.js vocKey keeps all minimal pairs distinct across vocab sources (>710 unique)
  const appSrc = fs.readFileSync(path.join(ROOT, "js", "app.js"), "utf8");
  const vocM = appSrc.match(/function vocKey\(s\) \{[\s\S]*?\n\}/);
  yes(!!vocM, "js/app.js defines vocKey()");
  if (vocM) {
    const vocKeyFn = new Function(vocM[0] + "\nreturn vocKey;")();
    const D = f => JSON.parse(fs.readFileSync(path.join(ROOT, "data", f), "utf8"));
    const uniq = new Set();
    D("classes.json").classes.forEach(c => (c.vocabulary || []).forEach(v => uniq.add(vocKeyFn(v.ar))));
    D("quran-core.json").words.forEach(w => uniq.add(vocKeyFn(w.ar)));
    D("everyday.json").groups.forEach(g => g.members.forEach(m => uniq.add(vocKeyFn(m.ar))));
    D("families.json").families.forEach(f => f.members.forEach(m => uniq.add(vocKeyFn(m.ar))));
    yes(uniq.size > 710, `vocKey preserves minimal pairs across vocab pool (${uniq.size} > 710 unique items)`);
  }

  // js/app.js pageWordKey resolves inflected nouns & lemmas while blocking vocalized homograph fallbacks
  const regBlockM = appSrc.match(/let _pageWordKeys[\s\S]*?function pageWordKey\(disp\) \{[\s\S]*?\n\}/);
  const normM = appSrc.match(/function normalizeAr\(s\) \{[\s\S]*?\n\}/);
  const stripM = appSrc.match(/function stripTashkeel\(s\) \{[\s\S]*?\n\}/) || appSrc.match(/const stripTashkeel = [^;]+;/);
  if (vocM && regBlockM && normM && stripM) {
    const srsObj = {};
    const api = new Function("getSrs", "store", "logEvent", `
      ${stripM[0]}
      ${normM[0]}
      ${vocM[0]}
      ${regBlockM[0]}
      return { registerWordKeys, pageWordKey };
    `)(() => srsObj, { set: () => {} }, () => {});
    const wkMap = {
      "الله": "qc:1",
      "علي": "qc:7",
      "جنة": "qc:46",
      "وجد": "qc:114",
      "اسمع": "ev-commands:5",
      "حمد": "qc:147",
      "دين": "qc:119",
      "رحيم": "qc:51"
    };
    const vocMap = {
      "اللَّه": "qc:1",
      "مِن": "qc:0",
      "مَن": "qc:60",
      "عَلَى": "qc:7",
      "جَنَّة": "qc:46",
      "وَجَدَ": "qc:114",
      "اِسْمَع": "ev-commands:5",
      "مَلَك": "ev-lesson-divine:0",
      "سُلَّم": "ev-lesson-home:24",
      "مَلِك": "ev-lesson-muawwidhatayn:10",
      "رَحِيم": "qc:51",
      "حَمْد": "qc:147",
      "دِين": "qc:119",
      "الفَلَق": "ev-lesson-muawwidhatayn:1"
    };
    api.registerWordKeys(wkMap, vocMap);
    const fn = api.pageWordKey;
    yes(fn("مَلَكًا") === "ev-lesson-divine:0" && fn("السُّلَّمُ") === "ev-lesson-home:24" &&
        fn("مَلِكِ") === "ev-lesson-muawwidhatayn:10" &&
        fn("مِنْ") === "qc:0" && fn("مَنْ") === "qc:60" && fn("من") === null,
      "pageWordKey resolves case/tanwin/sun-shadda inflections (مَلَكًا, السُّلَّمُ, مَلِكِ, مِنْ, مَنْ) without homograph leak");
    yes(fn("ٱلرَّحِيمِ") === "qc:51" && fn("ٱلۡحَمۡدُ") === "qc:147" &&
        fn("ٱلدِّينِ") === "qc:119" && fn("ٱلۡفَلَقِ") === "ev-lesson-muawwidhatayn:1",
      "pageWordKey resolves vocalized inflected Qur'an lemmas (ٱلرَّحِيمِ, ٱلۡحَمۡدُ, ٱلدِّينِ, ٱلۡفَلَقِ)");
    yes(fn("ٱلۡعَلِيُّ") === null && fn("ٱلۡجِنَّةِ") === null && fn("لَهُ") === null &&
        fn("وَجَدٌّ") === null && fn("أَسْمَعُ") === null,
      "pageWordKey returns null on non-matching vocalized homographs (ٱلۡعَلِيُّ, ٱلۡجِنَّةِ, لَهُ, وَجَدٌّ, أَسْمَعُ)");
  }

  // wkMap builders & _wordKeyFor fallbacks across HTML pages never strip ال from الله into "له"
  for (const htmlFile of ["index.html", "words.html", "quran.html", "audio.html", "sentences.html", "chapters.html"]) {
    const src = fs.readFileSync(path.join(ROOT, htmlFile), "utf8");
    yes(/=== "الله"/.test(src), `${htmlFile} guards "الله" before stripping ال in wkMap builder`);
    yes(/registerWordKeys\(\s*wkMap\s*,\s*vocMap\s*,\s*(ambigNorms|AMBIGUOUS_NORMS|Q_AMBIGUOUS_NORMS)\s*\)/.test(src),
      `${htmlFile} passes vocMap and ambigNorms to registerWordKeys`);
    if (/_wordKeyFor\(/.test(src)) {
      yes(!/_wordKeyFor\(\s*normalizeAr\(ar\)\.replace\(\s*\/\^ال\//.test(src),
        `${htmlFile} does not use unguarded _wordKeyFor(normalizeAr(ar).replace(/^ال/, "")) fallback`);
    }
  }

  // sentences.html & chapters.html registerWordKeys builders protect tw: homographs and isolate pageWordKey
  if (vocM && regBlockM && normM && stripM) {
    const D = f => JSON.parse(fs.readFileSync(path.join(ROOT, "data", f), "utf8"));
    const clsData = D("classes.json"), qcData = D("quran-core.json"), evData = D("everyday.json"), famData = D("families.json");
    const runPageBuilderCheck = (label, buildFn) => {
      const srsObj = {
        "tw:من": { box: 2, u: 100 },
        "tw:علي": { box: 2, u: 100 },
        "tw:جنة": { box: 2, u: 100 },
        "tw:ملك": { box: 2, u: 100 },
        "tw:له": { box: 2, u: 100 }
      };
      const api = new Function("getSrs", "store", "logEvent", `
        ${stripM[0]}
        ${normM[0]}
        ${vocM[0]}
        ${regBlockM[0]}
        return { registerWordKeys, pageWordKey, normalizeAr, vocKey };
      `)(() => srsObj, { set: () => {} }, () => {});
      const { wkMap, vocMap, ambigNorms } = buildFn(api);
      api.registerWordKeys(wkMap, vocMap, ambigNorms);
      const fn = api.pageWordKey;
      yes(!!srsObj["tw:من"] && !!srsObj["tw:علي"] && !!srsObj["tw:جنة"] && !!srsObj["tw:ملك"] && !!srsObj["tw:له"],
        `${label}: registerWordKeys does NOT adopt/delete tw:من, tw:علي, tw:جنة, tw:ملك, or tw:له`);
      yes(fn("ٱلۡعَلِيُّ") === null && fn("ٱلۡجِنَّةِ") === null && fn("لَهُ") === null &&
          fn("وَجَدٌّ") === null && fn("أَسْمَعُ") === null && fn("من") === null &&
          fn("علي") === null && fn("جنة") === null && fn("ملك") === null && fn("له") === null,
        `${label}: pageWordKey returns null on vocalized & unvocalized homographs`);
      yes(fn("مَلَكًا") === "ev-lesson-divine:0" && fn("السُّلَّمُ") === "ev-lesson-home:24" &&
          fn("مَلِكِ") === "ev-lesson-muawwidhatayn:10" && fn("مِنْ") === "qc:0" && fn("مَنْ") === "qc:60" &&
          fn("ٱلۡحَمۡدُ") === "qc:147" && fn("ٱلدِّينِ") === "qc:119" &&
          (fn("ٱلرَّحِيمِ") === "fam-rhm:3" || fn("ٱلرَّحِيمِ") === "qc:51"),
        `${label}: pageWordKey resolves real inflected lemmas & Qur'an words (مَلَكًا, السُّلَّمُ, مَلِكِ, مِنْ, مَنْ, ٱلرَّحِيمِ, ٱلۡحَمۡدُ, ٱلدِّينِ)`);
    };

    runPageBuilderCheck("sentences.html", api => {
      const normVocs = new Map();
      const trackNorm = ar => {
        const raw = api.normalizeAr(ar || "");
        const bare = raw === "الله" ? raw : raw.replace(/^ال/, "");
        const vk = api.vocKey(ar);
        if (!bare || !vk) return;
        if (!normVocs.has(bare)) normVocs.set(bare, new Set());
        normVocs.get(bare).add(vk);
      };
      (clsData.classes || []).forEach(c => (c.vocabulary || []).forEach(v => trackNorm(v.ar)));
      (qcData.words || []).forEach(w => trackNorm(w.ar));
      (evData.groups || []).forEach(g => (g.members || []).forEach(m => trackNorm(m.ar)));
      (famData.families || []).forEach(f => (f.members || []).forEach(m => trackNorm(m.ar)));
      const ambigNorms = new Set([...normVocs.entries()].filter(([, s]) => s.size > 1).map(([b]) => b));
      const wkMap = {}, vocMap = {};
      const regW = (k, ar) => {
        if (!k || !ar) return;
        const n = api.normalizeAr(ar);
        const bare = n === "الله" ? n : n.replace(/^ال/, "");
        if (bare && !ambigNorms.has(bare) && !wkMap[bare]) wkMap[bare] = k;
        const vk = api.vocKey(ar);
        if (vk && !vocMap[vk]) vocMap[vk] = k;
      };
      (clsData.classes || []).forEach(c => (c.vocabulary || []).forEach(v => regW(v.key, v.ar)));
      (qcData.words || []).forEach((w, i) => regW(`qc:${i}`, w.ar));
      (evData.groups || []).forEach(g => (g.members || []).forEach((m, i) => regW(`ev-${g.id}:${i}`, m.ar)));
      (famData.families || []).forEach(f => (f.members || []).forEach((m, i) => regW(`fam-${f.id}:${i}`, m.ar)));
      return { wkMap, vocMap, ambigNorms };
    });

    runPageBuilderCheck("chapters.html", api => {
      const normVocs = new Map();
      const trackNorm = ar => {
        const raw = api.normalizeAr(ar || "");
        const bare = raw === "الله" ? raw : raw.replace(/^ال/, "");
        const vk = api.vocKey(ar);
        if (!bare || !vk) return;
        if (!normVocs.has(bare)) normVocs.set(bare, new Set());
        normVocs.get(bare).add(vk);
      };
      (qcData.words || []).forEach(w => trackNorm(w.ar));
      (evData.groups || []).forEach(g => (g.members || []).forEach(m => trackNorm(m.ar)));
      (famData.families || []).forEach(f => (f.members || []).forEach(m => trackNorm(m.ar)));
      const ambigNorms = new Set([...normVocs.entries()].filter(([, s]) => s.size > 1).map(([b]) => b));
      const wkMap = {}, vocMap = {};
      const addWk = (k, ar) => {
        if (!k || !ar) return;
        const rawN = api.normalizeAr(ar);
        const n = rawN === "الله" ? rawN : rawN.replace(/^ال/, "");
        if (n && !ambigNorms.has(n) && !wkMap[n]) wkMap[n] = k;
        const vk = api.vocKey(ar);
        if (vk && !vocMap[vk]) vocMap[vk] = k;
      };
      (qcData.words || []).forEach((w, i) => addWk(`qc:${i}`, w.ar));
      (evData.groups || []).forEach(g => (g.members || []).forEach((m, i) => addWk(`ev-${g.id}:${i}`, m.ar)));
      (famData.families || []).forEach(f => (f.members || []).forEach((m, i) => addWk(`fam-${f.id}:${i}`, m.ar)));
      return { wkMap, vocMap, ambigNorms };
    });
  }

  // index.html qPatIds uses canonical "tenses" instead of stale "past-present"
  const idxSrc = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const qpM = idxSrc.match(/const qPatIds = new Set\((\[[^\]]+\])\)/);
  const gramData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "grammar.json"), "utf8"));
  const validGram = new Set(gramData.patterns.map(p => p.id));
  yes(qpM && JSON.parse(qpM[1]).includes("tenses") && !JSON.parse(qpM[1]).includes("past-present") &&
      JSON.parse(qpM[1]).every(id => validGram.has(id)),
    "index.html qPatIds uses canonical grammar IDs including 'tenses'");
}
console.log(fails ? `\n${fails} FAILED` : "\nALL TESTS PASS");
process.exit(fails ? 1 : 0);
