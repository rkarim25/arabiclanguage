/* Automated tests for js/practice.js — Adaptive Practice batch composer */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const Practice = require("../js/practice.js");
const FreeTry = require("../js/freetry.js");

const ROOT = path.join(__dirname, "..");
const gramData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "grammar.json"), "utf8"));
const bankData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "sentence-bank.json"), "utf8"));
const evData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "everyday.json"), "utf8"));
const freqData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "frequency.json"), "utf8"));

const grammarPool = Practice.buildGrammarPool(gramData.patterns);
const wordPool = [];
evData.groups.slice(0, 6).forEach(g => g.members.forEach((m, i) => {
  wordPool.push({ key: `ev-${g.id}:${i}`, ar: m.ar, en: m.en, tr: m.tr || "", src: "everyday" });
}));
const sentencePool = bankData.sentences.filter(s => s.track === "quran").slice(0, 50)
  .concat(bankData.sentences.filter(s => s.track !== "quran").slice(0, 80))
  .map(s => ({
    key: s.key || s.id, ar: s.ar, en: s.en, tr: s.tr || "",
    words: (s.words || []).map(w => Array.isArray(w) ? w : [w.ar, w.en]),
    src: s.src || "bank", track: s.track || "everyday",
    ref: s.ref || null, surah: s.surah || null, wordKeys: s.wordKeys || [],
    pattern: s.pattern || "-", frames: s.frames || []
  }));

let passed = 0;
function yes(cond, msg) {
  if (!cond) { console.error("  ✗ " + msg); process.exit(1); }
  console.log("  ✓ " + msg);
  passed++;
}

const now = Date.now();
const DAY = 86400000;

console.log("\n-- Practice: effort equivalence & adaptive behaviour --");

// 1. Steady 10-sentence equivalent workload
{
  const srs = {};
  wordPool.slice(0, 5).forEach(w => { srs[w.key] = { box: 1, s: 0.4, g: "no", u: now - DAY, due: now - 3600000 }; });
  grammarPool.slice(0, 2).forEach(g => { srs[g.key] = { box: 1, s: 0.5, g: "maybe", u: now - 2 * DAY, due: now - 3600000 }; });
  const log = [{ e: "sentence-rate", g: "yes", t: now - 12 * 3600000 }];

  const b = Practice.buildBatch({ now, srs, log, words: wordPool, sentences: sentencePool, grammar: grammarPool, freq: freqData.words, FreeTry });
  yes(b.budget === 10, "steady session targets 10.0 sentence-effort units");
  yes(b.effort >= 9.5 && b.effort <= 10.5, `steady batch lands at equivalent 10-sentence effort (got ${b.effort})`);
  yes(b.counts.word > 0 && b.counts.sentence > 0 && b.counts.grammar > 0 && b.counts.quran > 0,
    `comprehensive mix spans vocab (${b.counts.word}), sentences (${b.counts.sentence}), grammar (${b.counts.grammar}), and Qur'an (${b.counts.quran})`);
}

// 2. Heavy mood taps -> lighter 6-unit review-only session
{
  const srs = {};
  wordPool.slice(0, 6).forEach(w => { srs[w.key] = { box: 2, s: 2, g: "yes", u: now - 3 * DAY, due: now - 3600000 }; });
  sentencePool.slice(0, 10).forEach(s => { srs[s.key] = { box: 2, s: 2, g: "yes", u: now - 3 * DAY, due: now - 3600000 }; });
  const log = [
    { e: "sentence-rate", g: "yes", t: now - 2 * DAY },
    { e: "mood", mood: "heavy", t: now - 2 * DAY },
    { e: "mood", mood: "heavy", t: now - DAY }
  ];
  const b = Practice.buildBatch({ now, srs, log, words: wordPool, sentences: sentencePool, grammar: grammarPool, freq: freqData.words, FreeTry });
  yes(b.diag.light && b.budget === 6, "two heavy mood taps drop budget to 6.0 effort units");
  yes(!b.diag.allowNew, "heavy energy mode pauses new items (review-only)");
  yes(b.effort >= 5.5 && b.effort <= 6.5, `light batch lands at 6-sentence effort (got ${b.effort})`);
}

// 3. Comeback after >=4 days away -> gentle 6-unit review-only session
{
  const srs = {};
  wordPool.slice(0, 8).forEach(w => { srs[w.key] = { box: 2, s: 2, g: "yes", u: now - 7 * DAY, due: now - 2 * DAY }; });
  sentencePool.slice(0, 10).forEach(s => { srs[s.key] = { box: 2, s: 2, g: "yes", u: now - 7 * DAY, due: now - 2 * DAY }; });
  const log = [{ e: "vocab-rate", g: "yes", t: now - 6 * DAY }];
  const b = Practice.buildBatch({ now, srs, log, words: wordPool, sentences: sentencePool, grammar: grammarPool, freq: freqData.words, FreeTry });
  yes(b.diag.comeback && b.budget === 6 && !b.diag.allowNew, "returning after a 6-day gap triggers comeback mode (6 units, review-only)");
}

// 4. Not a fixed pattern: vocab-slip spike vs Qur'an-ear drought shift composition dynamically
{
  const srsVocabSpike = {};
  wordPool.slice(0, 12).forEach(w => { srsVocabSpike[w.key] = { box: 0, s: 0.2, g: "no", u: now - DAY, due: now - 3600000 }; });
  // Recent Qur'an practice already done today -> quranUnits drops to 0, vocab expands!
  const logVocabFocus = [
    { e: "qtest-done", t: now - 3600000 },
    { e: "qlisten-test", t: now - 3600000 },
    { e: "qtest-done", t: now - 1800000 }
  ];
  const b1 = Practice.buildBatch({ now, srs: srsVocabSpike, log: logVocabFocus, words: wordPool, sentences: sentencePool, grammar: grammarPool, freq: freqData.words, FreeTry });

  // Contrast: 0 word slips, 0 recent ear events -> Qur'an expands, fewer words!
  const srsCleanWords = {};
  sentencePool.filter(s => s.track !== "quran").slice(0, 15).forEach(s => { srsCleanWords[s.key] = { box: 4, s: 20, g: "solid", u: now - DAY, due: now + 15 * DAY }; });
  const logNoEar = Array.from({ length: 12 }, (_, i) => ({ e: "sent-drill", ok: true, t: now - (i + 1) * 3600000 }));
  const b2 = Practice.buildBatch({ now, srs: srsCleanWords, log: logNoEar, words: wordPool, sentences: sentencePool, grammar: grammarPool, freq: freqData.words, FreeTry });

  yes(b1.counts.word > b2.counts.word && b1.counts.quran < b2.counts.quran,
    `composition adapts dynamically (vocab-slip day: ${b1.counts.word} words/${b1.counts.quran} Qur'an vs ear-gap day: ${b2.counts.word} words/${b2.counts.quran} Qur'an)`);
}

// 5. Incremental Multi-Batch Progression: Batch 1 advances active weekly Chapter sentences; Batch 2 & Batch 3 shift toward review!
{
  const chapData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "chapters.json"), "utf8"));
  const chapPool = [];
  chapData.chapters.forEach(c => (c.sentences || []).forEach((s, idx) => {
    chapPool.push({
      key: `chap:${c.num}:${idx}`, ar: s.ar, en: s.en, tr: s.tr || "",
      words: s.words || [], src: "chapters", track: "everyday", pattern: s.pattern || null, frames: s.frames || []
    });
  }));
  const fullSentences = chapPool.concat(sentencePool);
  const srs = {};
  // Seed 20 seen items (due/shaky) so incremental batches have real review material
  sentencePool.filter(s => s.track !== "quran").slice(0, 12).forEach(s => {
    srs[s.key] = { box: 1, s: 1.0, g: "maybe", u: now - 2 * DAY, due: now - 3600000 };
  });
  wordPool.slice(0, 14).forEach(w => {
    srs[w.key] = { box: 1, s: 1.0, g: "no", u: now - 2 * DAY, due: now - 3600000 };
  });
  grammarPool.slice(0, 3).forEach(g => {
    srs[g.key] = { box: 1, s: 1.0, g: "maybe", u: now - 2 * DAY, due: now - 3600000 };
  });
  sentencePool.filter(s => s.track === "quran").slice(0, 4).forEach(q => {
    srs[q.key] = { box: 2, s: 2.0, g: "yes", u: now - 5 * DAY, due: now - 3600000 };
  });

  // Chapters 1-3 passed -> Chapter 4 is active weekly lesson!
  const baseLog = [
    { e: "chap-test", chap: "chap-1", score: 100, pass: true, t: now - 14 * DAY },
    { e: "chap-test", chap: "chap-2", score: 100, pass: true, t: now - 10 * DAY },
    { e: "chap-test", chap: "chap-3", score: 100, pass: true, t: now - 4 * DAY },
    { e: "sentence-rate", g: "yes", t: now - DAY }
  ];

  const b1 = Practice.buildBatch({
    now, srs, log: baseLog, words: wordPool, sentences: fullSentences,
    grammar: grammarPool, grammarPatterns: gramData.patterns, freq: freqData.words, FreeTry
  });
  yes(b1.batchNum === 1 && b1.diag.activeChapNum === 4, `Batch 1 detects active weekly Chapter 4 (got batch=${b1.batchNum}, chap=${b1.diag.activeChapNum})`);
  const ch4InB1 = b1.list.filter(x => String(x.key).startsWith("chap:4:"));
  yes(ch4InB1.length >= 1, `Batch 1 advances active weekly Chapter 4 sentences (${ch4InB1.length} included)`);

  const logAfterB1 = baseLog.concat([{ e: "tryit-free-done", kind: "myday", n: b1.list.length, ok: 9, t: now - 600000 }]);
  const b2 = Practice.buildBatch({
    now, srs, log: logAfterB1, exclude: new Set(b1.list.map(x => x.key)),
    words: wordPool, sentences: fullSentences, grammar: grammarPool, grammarPatterns: gramData.patterns, freq: freqData.words, FreeTry
  });
  const logAfterB2 = logAfterB1.concat([{ e: "tryit-free-done", kind: "myday", n: b2.list.length, ok: 10, t: now - 300000 }]);
  const b3 = Practice.buildBatch({
    now, srs, log: logAfterB2, exclude: new Set(b1.list.concat(b2.list).map(x => x.key)),
    words: wordPool, sentences: fullSentences, grammar: grammarPool, grammarPatterns: gramData.patterns, freq: freqData.words, FreeTry
  });
  yes(b2.batchNum === 2 && b3.batchNum === 3, "completed daily rounds increment Batch 1 → Batch 2 → Batch 3 automatically");
  yes(b3.reviewPct >= b2.reviewPct && b2.reviewPct > b1.reviewPct && b3.reviewPct >= 90,
    `review share rises across incremental batches (Batch 1: ${b1.reviewPct}% → Batch 2: ${b2.reviewPct}% → Batch 3: ${b3.reviewPct}%)`);

  // Inline grammar rule attachment + AI Speaking Brief
  const gramMap = Practice.buildGrammarMap(gramData.patterns);
  yes(gramMap.negation && /لَمْ/.test(gramMap.negation.rule) && /لَا ذَهَبْتُ/.test(gramMap.negation.rule),
    "negation grammar rule explains لَمْ + short present vs مَا + past and warns against ✗ لَا ذَهَبْتُ");
  const brief = Practice.buildSpeakingBrief(b1.list, { srs, grammarMap: gramMap, batchNum: 1, activeChapNum: 4 });
  yes(/Practice Batch 1/.test(brief) && /AI VOICE SESSION REPORT/.test(brief) && ch4InB1.every(s => brief.includes(s.ar)),
    "buildSpeakingBrief produces a ready-to-paste 3-5 min AI voice brief containing the batch's exact sentences & report block");
}

// 6. Teach vs Review modes across unseen vs seen items
{
  const lcData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "lesson-cards.json"), "utf8"));
  const LessonCards = require("../js/lesson-cards.js");
  const lcPool = LessonCards.buildPracticePool(lcData.cards);
  const srs = {};
  wordPool.slice(0, 6).forEach(w => { srs[w.key] = { box: 0, s: 0.3, g: "no", u: now - DAY, due: now - 3600000 }; });
  grammarPool.slice(0, 1).forEach(g => { srs[g.key] = { box: 0, s: 0.4, g: "no", u: now - DAY, due: now - 3600000 }; });

  const b = Practice.buildBatch({
    now, srs, log: [{ e: "sentence-rate", g: "yes", t: now - DAY }],
    words: wordPool, sentences: sentencePool, grammar: grammarPool,
    grammarPatterns: gramData.patterns, lessonCards: lcPool, freq: freqData.words, FreeTry
  });
  const newItems = b.list.filter(x => !(srs[x.key] && srs[x.key].u));
  const revItems = b.list.filter(x => !!(srs[x.key] && srs[x.key].u));
  yes(newItems.length > 0 && newItems.every(x => x.practiceMode === "teach" && x._autoReveal === true),
    `unseen Practice items enter in explicit Teach mode (_autoReveal=true across ${newItems.length} unseen items)`);
  yes(revItems.length > 0 && revItems.every(x => x.practiceMode === "review" && x._autoReveal === false),
    `seen Practice items enter in Review mode (_autoReveal=false across ${revItems.length} seen items)`);
}

// 7. Bidirectional Auto-Sync: syncVerdict updates Chapter sentences, line pointer, and canonical + raw vocab keys
{
  const chapData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "chapters.json"), "utf8"));
  const chapPool = [];
  chapData.chapters.forEach(c => (c.sentences || []).forEach((s, idx) => {
    chapPool.push({ key: `chap:${c.num}:${idx}`, ar: s.ar, en: s.en, words: s.words || [], src: "chapters", track: "everyday" });
  }));
  const memStore = { "ats-srs": { "tw:انا": { box: 0, g: "no", u: now - DAY }, "أَنَا": { box: 0, g: "no", u: now - DAY } } };
  const mockStore = {
    get: (k, d) => (k in memStore ? memStore[k] : d),
    set: (k, v) => { memStore[k] = v; }
  };
  const mockRate = (k, g) => {
    const s = mockStore.get("ats-srs", {});
    const card = { box: g === "yes" ? 3 : 0, s: g === "yes" ? 7 : 0.2, g, u: now, due: now + (g === "yes" ? 7 * DAY : 600000) };
    s[k] = card;
    mockStore.set("ats-srs", s);
    return card;
  };
  const wkMap = { "انا": "ev-people:0" };
  for (let i = 0; i < 3; i++) {
    const cs = chapPool.find(x => x.key === `chap:4:${i}`);
    Practice.syncVerdict({
      item: { key: `myday:test-${i}`, kind: "sentence", ar: cs.ar, en: cs.en, words: [["أَنَا", "I"]] },
      grade: "yes",
      srsApi: { rate: mockRate },
      getSrs: () => mockStore.get("ats-srs", {}),
      store: mockStore,
      chapters: chapData.chapters,
      wordKeyFor: ar => (ar === "أَنَا" ? wkMap["انا"] : null)
    });
  }
  const srsAfter = mockStore.get("ats-srs", {});
  yes(srsAfter["chap:4:0"] && srsAfter["chap:4:1"] && srsAfter["chap:4:2"],
    "syncVerdict cross-syncs practiced sentences onto matching Chapter sentence keys (chap:4:0..2)");
  yes(mockStore.get("ats-chap-line-chap-4", 0) === 3 && mockStore.get("ats-current-chap-id", "") === "chap-4",
    "syncVerdict advances active Chapter line pointer (ats-chap-line-chap-4 -> 3)");
  yes(srsAfter["ev-people:0"] && srsAfter["tw:انا"].box === 3 && srsAfter["أَنَا"].box === 3,
    "syncVerdict syncs constituent canonical word keys (ev-*), tw:* twins, and Chapter raw-Arabic keys");
}

// 8. Hands-free Commute Queue + Screen Modality Compensation + Capability Ledger
{
  const lcData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "lesson-cards.json"), "utf8"));
  const LessonCards = require("../js/lesson-cards.js");
  const lcPool = LessonCards.buildPracticePool(lcData.cards);
  const chapData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "chapters.json"), "utf8"));
  const chapPool = [];
  chapData.chapters.forEach(c => (c.sentences || []).forEach((s, idx) => {
    chapPool.push({ key: `chap:${c.num}:${idx}`, ar: s.ar, en: s.en, words: s.words || [], src: "chapters", track: "everyday", pattern: s.pattern || "-" });
  }));
  const allSents = chapPool.concat(sentencePool);
  const srs = {};
  wordPool.slice(0, 6).forEach(w => { srs[w.key] = { box: 1, s: 0.6, g: "maybe", u: now - 2 * DAY, due: now - 3600000 }; });

  const cq = Practice.buildCommuteQueue({
    now, srs,
    log: [
      { e: "chap-test", chap: "chap-1", pass: true, t: now - 10 * DAY },
      { e: "chap-test", chap: "chap-2", pass: true, t: now - 8 * DAY },
      { e: "chap-test", chap: "chap-3", pass: true, t: now - 5 * DAY }
    ],
    scriptLines: [chapPool[0]],
    sentences: allSents,
    freeTrySentences: chapPool.slice(30, 34),
    lessonCards: lcPool,
    words: wordPool,
    homework: new Set([wordPool[8].key])
  });
  const cqKinds = new Set(cq.map(x => x.kind));
  const ruleItem = cq.find(x => x.kind === "rule");
  yes(cqKinds.has("script") && cqKinds.has("rule") && cqKinds.has("say") && cqKinds.has("quran") && cqKinds.has("word"),
    `buildCommuteQueue assembles full 5-part hands-free commute (${[...cqKinds].join(", ")})`);
  yes(ruleItem && ruleItem.enCue && !/[\u0600-\u06FF]/.test(ruleItem.enCue) && ruleItem.arModel,
    "Commute Lesson Card rule cue uses pure English audioCue (offline neural MP3 safe) + Arabic model");

  // Simulate 3 pocket commute sessions with ungraded pocket-heard words & sentences, 0 screen sessions
  const unvWord = wordPool[12].key;
  const unvSent = chapPool[31].key;
  const commuteHeavyLog = [
    { e: "chap-test", chap: "chap-1", pass: true, t: now - 12 * DAY },
    { e: "chap-test", chap: "chap-2", pass: true, t: now - 10 * DAY },
    { e: "chap-test", chap: "chap-3", pass: true, t: now - 8 * DAY },
    { e: "commute-done", min: 13, taught: 8, sents: 5, keys: [unvWord], ungradedKeys: [unvWord], sentKeys: [unvSent], ungradedSentKeys: [unvSent], t: now - 3 * DAY },
    { e: "commute-done", min: 13, taught: 7, sents: 5, keys: [unvWord], ungradedKeys: [unvWord], sentKeys: [unvSent], ungradedSentKeys: [unvSent], t: now - 2 * DAY },
    { e: "commute-done", min: 13, taught: 9, sents: 6, keys: [unvWord], ungradedKeys: [unvWord], sentKeys: [unvSent], ungradedSentKeys: [unvSent], t: now - 4 * 3600000 }
  ];
  const compBatch = Practice.buildBatch({
    now, srs, log: commuteHeavyLog, words: wordPool, sentences: allSents,
    grammar: grammarPool, grammarPatterns: gramData.patterns, lessonCards: lcPool, freq: freqData.words, FreeTry
  });
  yes(compBatch.diag.commuteHeavy && compBatch.diag.commuteDebt,
    "diagnose detects heavy commute streak + unverified pocket items (commuteHeavy & commuteDebt = true)");
  const verifyHits = compBatch.list.filter(x => x.practiceMode === "commute-verify");
  yes(verifyHits.some(x => x.key === unvWord) && verifyHits.some(x => x.key === unvSent),
    `Screen Practice automatically pulls pocket-heard commute words & sentences for visual Screen Check (${verifyHits.length} verified)`);
  yes(compBatch.counts.lessonCard === 1 && compBatch.counts.grammar >= 1,
    `Screen Practice compensates for audio-only commutes by guaranteeing visual Lesson Card (${compBatch.counts.lessonCard}) & Grammar vowel check (${compBatch.counts.grammar})`);

  const caps = Practice.summarizeCapabilities({
    now, srs, log: commuteHeavyLog, words: wordPool, sentences: allSents, grammar: grammarPool, lessonCards: lcPool
  });
  yes(caps.modality.commuteHeavy && caps.gaps.some(g => /commute/i.test(g)) && caps.concepts.lessonCardsTotal === lcPool.length,
    "summarizeCapabilities tracks honest capability breakdown & flags unverified commute gaps");

  // 9. Immediate same-day Motivation & Energy adjustment (single 'heavy' mood tap today -> instant light 6-unit review; 'fine' overrides past heavy; 'good' enters surge)
  const heavyTodayLog = [{ e: "sentence-rate", g: "yes", t: now - DAY }, { e: "mood", mood: "heavy", t: now - 120000 }];
  const bHeavyToday = Practice.buildBatch({
    now, srs, log: heavyTodayLog, words: wordPool, sentences: allSents, grammar: grammarPool, freq: freqData.words, FreeTry
  });
  yes(bHeavyToday.diag.light && bHeavyToday.budget === 6 && !bHeavyToday.diag.allowNew && bHeavyToday.diag.motivation.activeMode === "light",
    "a single 'heavy' mood tap today immediately switches Practice to Light 6-unit review-only mode");

  const recoveredLog = [
    { e: "mood", mood: "heavy", t: now - 2 * DAY },
    { e: "mood", mood: "heavy", t: now - DAY },
    { e: "mood", mood: "fine", t: now - 60000 }
  ];
  const bRecovered = Practice.buildBatch({
    now, srs, log: recoveredLog, words: wordPool, sentences: allSents, grammar: grammarPool, freq: freqData.words, FreeTry
  });
  yes(!bRecovered.diag.light && bRecovered.budget === 10 && bRecovered.diag.motivation.activeMode === "steady",
    "tapping 'fine' (Steady) today immediately restores full 10-unit Daily Core even after 2 heavy days");

  const goodTodayLog = [{ e: "sentence-rate", g: "yes", t: now - DAY }, { e: "mood", mood: "good", t: now - 60000 }];
  const bGoodToday = Practice.buildBatch({
    now, srs, log: goodTodayLog, words: wordPool, sentences: allSents, grammar: grammarPool, freq: freqData.words, FreeTry
  });
  yes(bGoodToday.diag.mode === "surge" && bGoodToday.diag.motivation.activeMode === "surge",
    "tapping 'good' (Energised) today immediately activates Surge mode");

  // 10. Re-geared Qur'ān-by-Ear Engine ("Engine First, Surahs as Proving Ground")
  const qcData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "quran-core.json"), "utf8"));
  yes(Practice.classifyQuranWord("مِنْ", "from; of") === "glue" &&
      Practice.classifyQuranWord("قَالَ", "he said") === "verb" &&
      Practice.classifyQuranWord("اللَّه", "Allah") === "noun",
    "classifyQuranWord separates Glue/Particles, Core Verbs, and Core Nouns cleanly");

  const qcWords = qcData.words.map((w, i) => ({
    key: "qc:" + i, ar: w.ar, en: w.en, tr: w.tr || "", src: "quran", qcRank: i, qcFreq: w.n || 0
  }));
  const qcLookup = Practice.buildKnownNormLookup(qcWords);
  const coldHardAyah = {
    key: "s:qs:88:13",
    ar: "فِيهَا سُرُرٌ مَرْفُوعَةٌ وَأَكْوَابٌ مَوْضُوعَةٌ",
    en: "In it are raised couches and cups put in place",
    track: "quran",
    ref: "88:13"
  };
  const easyUnlockedAyah = {
    key: "s:qs:99:1",
    ar: "مِنْ رَبِّ وَيَوْمٍ",
    en: "test composable short phrase",
    track: "quran",
    ref: "99:1"
  };
  const salahAyah = {
    key: "s:q:fatiha:1",
    ar: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَالَمِينَ",
    en: "Praise be to Allah, Lord of the worlds",
    track: "quran",
    ref: "1:2"
  };
  const holdIdx = (arTarget) => qcWords.findIndex(w => w.ar.replace(/[ً-ْ]/g, "") === arTarget);
  const partialSrs = {
    "qc:0": { box: 2, s: 7, u: now - 3 * DAY, due: now + 4 * DAY }, // مِنْ
  };
  const rabbIdx = holdIdx("رَبّ"), yawmIdx = holdIdx("يَوْم");
  if (rabbIdx >= 0) partialSrs["qc:" + rabbIdx] = { box: 2, s: 7, u: now - 3 * DAY, due: now + 4 * DAY };
  if (yawmIdx >= 0) partialSrs["qc:" + yawmIdx] = { box: 2, s: 7, u: now - 3 * DAY, due: now + 4 * DAY };

  const rdSalah = Practice.ayahReadiness(salahAyah, partialSrs, qcLookup);
  const rdCold = Practice.ayahReadiness(coldHardAyah, partialSrs, qcLookup);
  const rdEasy = Practice.ayahReadiness(easyUnlockedAyah, partialSrs, qcLookup);
  yes(rdSalah.isSalah === true && !rdCold.isComposable && rdEasy.isComposable === true,
    `ayahReadiness identifies Salah anchor (isSalah=${rdSalah.isSalah}), gates cold dense ayah (${rdCold.unknownWords} unknown -> composable=${rdCold.isComposable}), and unlocks i+1 ayah (${rdEasy.knownWords}/${rdEasy.totalWords})`);

  const quranBatch = Practice.buildBatch({
    now,
    batchNum: 1,
    srs: partialSrs,
    log: [{ e: "sent-drill", ok: true, how: "mic", t: now - DAY }],
    words: qcWords.concat(wordPool),
    quranCore: qcData.words,
    sentences: chapPool.slice(30, 38).concat([coldHardAyah, easyUnlockedAyah]),
    grammar: grammarPool,
    lessonCards: lcPool,
    freq: freqData.words,
    FreeTry
  });
  yes(!quranBatch.list.some(x => x.key === "s:qs:88:13") || quranBatch.list.some(x => x.key === "s:qs:99:1"),
    "Practice prefers unlocked i+1 ayah & top Core Qur'ān words instead of ambushing Reza with gated cold verses");

  const qCaps = Practice.summarizeCapabilities({
    now, srs: partialSrs, log: [], words: qcWords, quranCore: qcData.words,
    sentences: [salahAyah, coldHardAyah, easyUnlockedAyah], grammar: grammarPool, lessonCards: lcPool
  });
  yes(qCaps.quran.coreWordsHeld >= 2 && qCaps.quran.coreWordsTotal === 151 && qCaps.quran.mushafCoveragePct > 0 && qCaps.quran.composableAyahsUnlocked >= 1,
    `summarizeCapabilities reports real Core 151 coverage (${qCaps.quran.coreWordsHeld}/151 = ${qCaps.quran.mushafCoveragePct}% Mushaf, ${qCaps.quran.composableAyahsUnlocked} i+1 unlocked)`);

  // Mosque, Friday Khutbah & Common Du'ās integration
  yes(Practice.MOSQUE_KEY_RE && Practice.MOSQUE_KEY_RE.test("ev-khutba:0") && Practice.MOSQUE_KEY_RE.test("ev-duas:0") && Practice.MOSQUE_KEY_RE.test("ev-masjid:0"),
    "Practice.MOSQUE_KEY_RE matches Friday khutbah, du'ā, and imam keys");

  const evJson = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "everyday.json"), "utf8"));
  const mosqueWords = [];
  const mosqueSents = [];
  ["khutba", "duas", "masjid"].forEach(gid => {
    const g = (evJson.groups || []).find(x => x.id === gid);
    (g ? g.members : []).forEach((m, i) => {
      const k = `ev-${gid}:${i}`;
      const toks = String(m.ar || "").trim().split(/\s+/);
      if (toks.length >= 2) {
        mosqueSents.push({ key: k, kind: "sentence", track: "conv", ar: m.ar, en: m.en, tr: m.tr || "", words: toks.map(w => [w]), src: "everyday", pattern: "imperative" });
      } else {
        mosqueWords.push({ key: k, kind: "word", ar: m.ar, en: m.en, tr: m.tr || "", words: [[m.ar, m.en]], src: "everyday" });
      }
    });
  });

  const mosqueCaps = Practice.summarizeCapabilities({
    now,
    srs: { "ev-khutba:0": { box: 2, s: 7, u: now - DAY, due: now + 5 * DAY }, "lc:khutbah-roadmap": { box: 2, s: 7, u: now - DAY, due: now + 5 * DAY } },
    log: [], words: mosqueWords, sentences: mosqueSents, grammar: [], lessonCards: lcPool
  });
  yes(mosqueCaps.mosque && mosqueCaps.mosque.total === 60 && mosqueCaps.mosque.held >= 1 && mosqueCaps.mosque.cardsTotal === 2 && mosqueCaps.mosque.cardsHeld >= 1,
    `summarizeCapabilities reports Mosque/Khutbah/Du'ā progress (${mosqueCaps.mosque.held}/${mosqueCaps.mosque.total} cues, ${mosqueCaps.mosque.cardsHeld}/${mosqueCaps.mosque.cardsTotal} roadmaps)`);

  // Friday Jumu'ah window weaves Mosque sentence and teaches lc:khutbah-roadmap when Quran cards are already held
  const fridayNow = Date.UTC(2026, 10, 13, 9, 0, 0); // Friday 2026-11-13
  const qHeldSrs = { "qc:0": { box: 3, s: 14, u: fridayNow - DAY, due: fridayNow + 10 * DAY } };
  lcPool.filter(c => c.category === "quran").forEach(c => {
    qHeldSrs[c.key] = { box: 3, s: 14, u: fridayNow - DAY, due: fridayNow + 10 * DAY };
  });
  const fridayBatch = Practice.buildBatch({
    now: fridayNow,
    batchNum: 1,
    srs: qHeldSrs,
    log: [{ e: "sent-drill", ok: true, how: "mic", t: fridayNow - DAY }],
    words: qcWords.concat(mosqueWords),
    quranCore: qcData.words,
    sentences: chapPool.slice(30, 38).concat(mosqueSents),
    grammar: [],
    lessonCards: lcPool,
    freq: freqData.words,
    FreeTry
  });
  yes(fridayBatch.list.some(x => Practice.MOSQUE_KEY_RE.test(x.key || "")),
    "Friday buildBatch weaves in a Mosque, Friday Khutbah, or Common Du'ā cue");
  yes(fridayBatch.list.some(x => x.key === "lc:khutbah-roadmap"),
    "Friday buildBatch proactively teaches lc:khutbah-roadmap");

  const commuteMosque = Practice.buildCommuteQueue({
    now: fridayNow,
    srs: qHeldSrs,
    log: [
      { e: "chap-test", chap: "chap-1", pass: true, t: fridayNow - 10 * DAY },
      { e: "chap-test", chap: "chap-2", pass: true, t: fridayNow - 8 * DAY },
      { e: "chap-test", chap: "chap-3", pass: true, t: fridayNow - 5 * DAY }
    ],
    scriptLines: [chapPool[0]],
    sentences: chapPool.slice(30, 34).concat(mosqueSents),
    freeTrySentences: chapPool.slice(30, 34),
    words: mosqueWords,
    lessonCards: lcPool,
    FreeTry
  });
  yes(Array.isArray(commuteMosque) && commuteMosque.some(x => Practice.MOSQUE_KEY_RE.test(x.key || "")),
    "buildCommuteQueue weaves a Mosque/Khutbah/Du'ā phrase into commute rotation");
}

// 10. M1 Iteration 2 & 3 regression: syncVerdict standalone UMD root + homograph tw: guards
{
  const T_OLD = now - 5 * DAY;
  const mem = { "ats-srs": { "tw:من": { box: 1, s: 1, g: "maybe", u: T_OLD, due: now - DAY } } };
  const mockStore = { get: (k, d) => (k in mem ? mem[k] : d), set: (k, v) => { mem[k] = v; } };
  const mockRate = (k, g) => {
    const s = mockStore.get("ats-srs", {});
    const c = { box: g === "yes" ? 2 : 0, s: g === "yes" ? 3 : 0.2, g, u: now, due: now + DAY };
    s[k] = c;
    mockStore.set("ats-srs", s);
    return c;
  };
  Practice.syncVerdict({
    item: { key: "qc:0", kind: "word", ar: "مِنْ", en: "from" },
    grade: "yes",
    srsApi: { rate: mockRate },
    getSrs: () => mockStore.get("ats-srs", {}),
    store: mockStore,
    now
  });
  const after = mockStore.get("ats-srs", {});
  yes(after["qc:0"] && after["qc:0"].g === "yes" && after["tw:من"].u === T_OLD && after["tw:من"].g === "maybe",
    "syncVerdict on homograph qc:0 (مِنْ) does NOT mutate pre-existing tw:من card");

  // Standalone CommonJS syncVerdict without passing srsApi (uses globalThis / root)
  const SRS = require("../js/srs.js");
  const prevGlobals = { SRS: global.SRS, getSrs: global.getSrs, store: global.store, logEvent: global.logEvent };
  const cjsMem = {
    "ats-srs": {
      "tw:شمس": { box: 1, s: 1, g: "maybe", u: T_OLD, due: now - DAY },
      "tw:علي": { box: 1, s: 1, g: "maybe", u: T_OLD, due: now - DAY },
      "tw:جنة": { box: 1, s: 1, g: "maybe", u: T_OLD, due: now - DAY },
      "tw:له": { box: 1, s: 1, g: "maybe", u: T_OLD, due: now - DAY },
      "tw:من": { box: 1, s: 1, g: "maybe", u: T_OLD, due: now - DAY }
    }
  };
  global.SRS = SRS;
  global.getSrs = () => cjsMem["ats-srs"] || {};
  global.store = { get: (k, d) => (k in cjsMem ? cjsMem[k] : d), set: (k, v) => { cjsMem[k] = v; } };
  global.logEvent = () => {};
  try {
    const resShams = Practice.syncVerdict({
      key: "ev-lesson-weather:2",
      item: { key: "ev-lesson-weather:2", kind: "word", ar: "شَمْس", en: "sun" },
      grade: "yes", now
    });
    const resAli = Practice.syncVerdict({ key: "qc:7", item: { key: "qc:7", kind: "word", ar: "عَلَى", en: "on" }, grade: "yes", now });
    const resJanna = Practice.syncVerdict({ key: "qc:46", item: { key: "qc:46", kind: "word", ar: "جَنَّة", en: "garden" }, grade: "yes", now });
    const resAllah = Practice.syncVerdict({ key: "qc:1", item: { key: "qc:1", kind: "word", ar: "اللَّه", en: "Allah" }, grade: "yes", now });
    const resMin = Practice.syncVerdict({ key: "qc:0", item: { key: "qc:0", kind: "word", ar: "مِنْ", en: "from" }, grade: "yes", now });
    const resChap = Practice.syncVerdict({
      key: "chap:1:0",
      item: { key: "chap:1:0", kind: "sentence", ar: "عَلَى جَنَّة اللَّه", en: "test", words: [["عَلَى", "on"], ["جَنَّة", "garden"], ["اللَّه", "Allah"]] },
      grade: "yes", now
    });
    const s = cjsMem["ats-srs"];
    yes(resShams !== null && resAli !== null && resJanna !== null && resAllah !== null && resMin !== null && resChap !== null,
      "standalone Practice.syncVerdict works without explicit srsApi via UMD root/globalThis");
    yes(s["tw:شمس"].u !== T_OLD && s["tw:علي"].u === T_OLD && s["tw:جنة"].u === T_OLD && s["tw:له"].u === T_OLD && s["tw:من"].u === T_OLD,
      "standalone syncVerdict mutates unambiguous tw:شمس while protecting tw:علي, tw:جنة, tw:له, tw:من");
  } finally {
    Object.entries(prevGlobals).forEach(([k, v]) => {
      if (v === undefined) delete global[k];
      else global[k] = v;
    });
  }

  // Browser VM standalone syncVerdict with real app.js registerWordKeys / pageWordKey
  const vm = require("vm");
  const appSrc = fs.readFileSync(path.join(ROOT, "js", "app.js"), "utf8");
  const ctx = vm.createContext({
    console, Date, Math, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON, Error,
    setTimeout: () => 0, clearTimeout: () => {},
    window: null, document: null, location: { search: "", hash: "", pathname: "/index.html" },
    localStorage: { _d: {}, getItem: () => null, setItem: () => {}, removeItem: () => {} },
    fetch: () => Promise.resolve({ json: () => Promise.resolve({}) })
  });
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js", "srs.js"), "utf8"), ctx);
  vm.runInContext(`
    var store = { _m: {}, get(k, d) { return k in this._m ? this._m[k] : d; }, set(k, v) { this._m[k] = v; } };
    var getSrs = () => store.get("ats-srs", {});
    var logEvent = () => {};
    ${appSrc.match(/function stripTashkeel\(s\) \{[\s\S]*?\n\}/)[0]}
    ${appSrc.match(/function normalizeAr\(s\) \{[\s\S]*?\n\}/)[0]}
    ${appSrc.match(/function vocKey\(s\) \{[\s\S]*?\n\}/)[0]}
    ${appSrc.match(/let _pageWordKeys[\s\S]*?function pageWordKey\(disp\) \{[\s\S]*?\n\}/)[0]}
  `, ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js", "practice.js"), "utf8"), ctx);

  // Sub-case A: js/app.js loaded in VM WITHOUT registerWordKeys called -> tw:شمس/مكتب/انا must still update!
  ctx.store.set("ats-srs", {
    "tw:شمس": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:مكتب": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:انا": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:علي": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:جنة": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:له": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:من": { box: 1, s: 1, g: "maybe", u: T_OLD }
  });
  ctx.Practice.syncVerdict({ key: "ev-lesson-weather:2", item: { key: "ev-lesson-weather:2", kind: "word", ar: "شَمْس" }, grade: "yes" });
  ctx.Practice.syncVerdict({ key: "fam-ktb:3", item: { key: "fam-ktb:3", kind: "word", ar: "مَكْتَب" }, grade: "yes" });
  ctx.Practice.syncVerdict({ key: "ev-people:0", item: { key: "ev-people:0", kind: "word", ar: "أَنَا" }, grade: "yes" });
  ctx.Practice.syncVerdict({ key: "chap:1:0", item: { key: "chap:1:0", kind: "sentence", ar: "عَلَى جَنَّة اللَّه", words: [["عَلَى", "on"], ["جَنَّة", "garden"], ["اللَّه", "Allah"]] }, grade: "yes" });
  const unregSrs = ctx.getSrs();
  yes(unregSrs["tw:شمس"].u !== T_OLD && unregSrs["tw:مكتب"].u !== T_OLD && unregSrs["tw:انا"].u !== T_OLD &&
      unregSrs["tw:علي"].u === T_OLD && unregSrs["tw:جنة"].u === T_OLD && unregSrs["tw:له"].u === T_OLD && unregSrs["tw:من"].u === T_OLD,
    "VM Practice.syncVerdict updates tw:شمس/مكتب/انا and protects tw:علي/جنة/له/من even when registerWordKeys was NOT called");
  const qcData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "quran-core.json"), "utf8"));
  const famData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "families.json"), "utf8"));
  const clsData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "classes.json"), "utf8"));
  const normVocs = new Map();
  const track = ar => {
    const rawN = ctx.normalizeAr(ar);
    const bare = rawN === "الله" ? rawN : rawN.replace(/^ال/, "");
    const vk = ctx.vocKey(ar);
    if (!bare || !vk) return;
    if (!normVocs.has(bare)) normVocs.set(bare, new Set());
    normVocs.get(bare).add(vk);
  };
  (clsData.classes || []).forEach(c => (c.vocabulary || []).forEach(v => track(v.ar)));
  qcData.words.forEach(w => track(w.ar));
  evData.groups.forEach(g => g.members.forEach(m => track(m.ar)));
  (famData.families || []).forEach(f => (f.members || []).forEach(m => track(m.ar)));
  const ambig = new Set([...normVocs.entries()].filter(([, s]) => s.size > 1).map(([b]) => b));
  const wkMap = {}, vocMap = {};
  const reg = (k, ar) => {
    const rawN = ctx.normalizeAr(ar);
    const n = rawN === "الله" ? rawN : rawN.replace(/^ال/, "");
    const vk = ctx.vocKey(ar);
    if (n && !ambig.has(n) && !wkMap[n]) wkMap[n] = k;
    if (vk && !vocMap[vk]) vocMap[vk] = k;
  };
  (clsData.classes || []).forEach(c => (c.vocabulary || []).forEach(v => reg(v.key, v.ar)));
  qcData.words.forEach((w, i) => reg(`qc:${i}`, w.ar));
  evData.groups.forEach(g => g.members.forEach((m, i) => reg(`ev-${g.id}:${i}`, m.ar)));
  (famData.families || []).forEach(f => (f.members || []).forEach((m, i) => reg(`fam-${f.id}:${i}`, m.ar)));
  ctx.store.set("ats-srs", {});
  ctx.registerWordKeys(wkMap, vocMap, ambig);
  ctx.store.set("ats-srs", {
    "tw:شمس": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:مكتب": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:انا": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:علي": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:جنة": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:له": { box: 1, s: 1, g: "maybe", u: T_OLD },
    "tw:من": { box: 1, s: 1, g: "maybe", u: T_OLD }
  });
  ctx.Practice.syncVerdict({ key: "ev-lesson-weather:2", item: { key: "ev-lesson-weather:2", kind: "word", ar: "شَمْس" }, grade: "yes" });
  ctx.Practice.syncVerdict({ key: "fam-ktb:3", item: { key: "fam-ktb:3", kind: "word", ar: "مَكْتَب" }, grade: "yes" });
  ctx.Practice.syncVerdict({ key: "ev-people:0", item: { key: "ev-people:0", kind: "word", ar: "أَنَا" }, grade: "yes" });
  ctx.Practice.syncVerdict({ key: "chap:1:0", item: { key: "chap:1:0", kind: "sentence", ar: "عَلَى جَنَّة اللَّه", words: [["عَلَى", "on"], ["جَنَّة", "garden"], ["اللَّه", "Allah"]] }, grade: "yes" });
  const vmSrs = ctx.getSrs();
  yes(vmSrs["tw:شمس"].u !== T_OLD && vmSrs["tw:مكتب"].u !== T_OLD && vmSrs["tw:انا"].u !== T_OLD,
    "VM Practice.syncVerdict mutates genuine unambiguous twins (tw:شمس, tw:مكتب, tw:انا)");
  yes(vmSrs["tw:علي"].u === T_OLD && vmSrs["tw:جنة"].u === T_OLD && vmSrs["tw:له"].u === T_OLD && vmSrs["tw:من"].u === T_OLD &&
      vmSrs["qc:7"] && vmSrs["qc:46"] && vmSrs["qc:1"],
    "VM sentence chap:1:0 syncs qc:7/qc:46/qc:1 without mutating tw:علي, tw:جنة, tw:له, or tw:من");
}

// 11. M2: High-slip consolidation + controlled teach drip (wordSlips = 54) & safety invariants
{
  const lcData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "lesson-cards.json"), "utf8"));
  const LessonCards = require("../js/lesson-cards.js");
  const lcPool = LessonCards.buildPracticePool(lcData.cards);
  const chapData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "chapters.json"), "utf8"));
  const chapPool = [];
  chapData.chapters.forEach(c => (c.sentences || []).forEach((s, idx) => {
    chapPool.push({
      key: `chap:${c.num}:${idx}`, ar: s.ar, en: s.en, tr: s.tr || "",
      words: s.words || [], src: "chapters", track: "everyday", pattern: s.pattern || "-", frames: s.frames || []
    });
  }));
  const qcData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "quran-core.json"), "utf8"));
  const qcWords = qcData.words.map((w, i) => ({
    key: "qc:" + i, ar: w.ar, en: w.en, tr: w.tr || "", src: "quran", qcRank: i, qcFreq: w.n || 0
  }));
  const evAll = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "everyday.json"), "utf8"));
  const slipWords = [];
  evAll.groups.forEach(g => g.members.forEach((m, i) => {
    slipWords.push({ key: `ev-${g.id}:${i}`, ar: m.ar, en: m.en, tr: m.tr || "", src: "everyday" });
  }));
  const mosqueSents = [];
  ["khutba", "duas", "masjid"].forEach(gid => {
    const g = (evAll.groups || []).find(x => x.id === gid);
    (g ? g.members : []).forEach((m, i) => {
      const toks = String(m.ar || "").trim().split(/\s+/);
      if (toks.length >= 2) {
        mosqueSents.push({ key: `ev-${gid}:${i}`, kind: "sentence", track: "conv", ar: m.ar, en: m.en, tr: m.tr || "", words: toks.map(w => [w]), src: "everyday", pattern: "imperative" });
      }
    });
  });

  const srs54 = {};
  slipWords.slice(0, 54).forEach(w => {
    srs54[w.key] = { box: 0, s: 0.3, g: "no", u: now - 2 * DAY, due: now - 3600000 };
  });
  sentencePool.filter(s => s.track !== "quran").slice(0, 6).forEach(s => {
    srs54[s.key] = { box: 1, s: 1.0, g: "maybe", u: now - 2 * DAY, due: now - 3600000 };
  });
  const baseLog = [
    { e: "chap-test", chap: "chap-1", pass: true, t: now - 14 * DAY },
    { e: "chap-test", chap: "chap-2", pass: true, t: now - 10 * DAY },
    { e: "chap-test", chap: "chap-3", pass: true, t: now - 5 * DAY },
    { e: "vocab-rate", g: "yes", t: now - 4 * DAY },
    { e: "vocab-rate", g: "yes", t: now - 3 * DAY },
    { e: "vocab-rate", g: "yes", t: now - 2 * DAY },
    { e: "vocab-rate", g: "yes", t: now - DAY }
  ];

  const allWords54 = qcWords.concat(slipWords.slice(0, 80));
  const allSents54 = chapPool.concat(mosqueSents, sentencePool);
  const bDrip = Practice.buildBatch({
    now, batchNum: 1, srs: srs54, log: baseLog,
    words: allWords54, quranCore: qcData.words, sentences: allSents54,
    grammar: grammarPool, grammarPatterns: gramData.patterns, lessonCards: lcPool,
    freq: freqData.words, FreeTry
  });

  const newItemsDrip = bDrip.list.filter(x => !(srs54[x.key] && srs54[x.key].u));
  const revItemsDrip = bDrip.list.filter(x => !!(srs54[x.key] && srs54[x.key].u));
  const newEffortDrip = newItemsDrip.reduce((a, x) => a + (Practice.EFFORT[x.kind] || 1), 0);
  yes(bDrip.diag.wordSlips === 54 && bDrip.diag.highSlipDebt === true && bDrip.diag.allowTeachDrip === true && !bDrip.diag.allowNew,
    `wordSlips=54 activates highSlipDebt + allowTeachDrip while keeping general allowNew=false`);
  yes(bDrip.list.some(x => /^chap:4:/.test(x.key || "")),
    "Batch 1 with 54 word slips still advances Chapter 4 sentences (chap:4:*)");
  yes(bDrip.list.some(x => Practice.MOSQUE_KEY_RE.test(x.key || "")),
    "Batch 1 with 54 word slips still includes a Mosque/Khutbah cue");
  yes(bDrip.list.some(x => /^qc:\d+$/.test(x.key || "") && !(srs54[x.key] && srs54[x.key].u)),
    "Batch 1 with 54 word slips still teaches unseen Core Qur'ān words (qc:*)");
  yes(bDrip.list.some(x => x.kind === "lesson-card" && x.lcMode === "teach"),
    "Batch 1 with 54 word slips still teaches an unseen Lesson Card");
  yes(revItemsDrip.length >= 2 && newEffortDrip <= bDrip.diag.maxTotalNewEffort + 0.01,
    `drip leaves consolidation headroom (${revItemsDrip.length} review/slip items, newEffort=${newEffortDrip}/${bDrip.diag.maxTotalNewEffort})`);

  // Safety invariants: light, comeback, recentPassRate < 0.55, batchNum = 3
  const bLight = Practice.buildBatch({
    now, batchNum: 1, srs: srs54,
    log: baseLog.concat([{ e: "mood", mood: "heavy", t: now - 60000 }]),
    words: allWords54, quranCore: qcData.words, sentences: allSents54,
    grammar: grammarPool, lessonCards: lcPool, freq: freqData.words, FreeTry
  });
  const bLowPass = Practice.buildBatch({
    now, batchNum: 1, srs: srs54,
    log: [
      { e: "vocab-rate", g: "no", t: now - 4000 },
      { e: "vocab-rate", g: "no", t: now - 3000 },
      { e: "vocab-rate", g: "no", t: now - 2000 },
      { e: "vocab-rate", g: "no", t: now - 1000 }
    ],
    words: allWords54, quranCore: qcData.words, sentences: allSents54,
    grammar: grammarPool, lessonCards: lcPool, freq: freqData.words, FreeTry
  });
  const bBatch3 = Practice.buildBatch({
    now, batchNum: 3, srs: srs54, log: baseLog,
    words: allWords54, quranCore: qcData.words, sentences: allSents54,
    grammar: grammarPool, lessonCards: lcPool, freq: freqData.words, FreeTry
  });
  yes(!bLight.diag.allowTeachDrip && !bLight.diag.allowNew && bLight.teachCount === 0,
    "light (heavy mood) freezes teach drip (allowTeachDrip=false, teachCount=0)");
  yes(!bLowPass.diag.allowTeachDrip && !bLowPass.diag.allowNew && bLowPass.teachCount === 0,
    "recentPassRate < 55% freezes teach drip (allowTeachDrip=false, teachCount=0)");
  yes(!bBatch3.diag.allowTeachDrip && !bBatch3.diag.allowNew && bBatch3.reviewPct >= 90,
    `batchNum=3 freezes teach drip and stays deep review (${bBatch3.reviewPct}% review)`);

  // Regression: recentErrors >= 3 (nGramTarget=2) must NOT overflow maxTotalNewEffort / maxNewItems or starve Lesson Cards
  const nonMosqueSlipWords = [];
  evAll.groups.filter(g => !["khutba", "duas", "masjid"].includes(g.id)).forEach(g => g.members.forEach((m, i) => {
    nonMosqueSlipWords.push({ key: `ev-${g.id}:${i}`, ar: m.ar, en: m.en, tr: m.tr || "", src: "everyday" });
  }));
  const srs54NonMosque = {};
  nonMosqueSlipWords.slice(0, 54).forEach(w => {
    srs54NonMosque[w.key] = { box: 0, s: 0.3, g: "no", u: now - 2 * DAY, due: now - 3600000 };
  });
  sentencePool.filter(s => s.track !== "quran").slice(0, 6).forEach(s => {
    srs54NonMosque[s.key] = { box: 1, s: 1.0, g: "maybe", u: now - 2 * DAY, due: now - 3600000 };
  });
  const errLog = baseLog.concat([
    { e: "vocab-rate", g: "yes", t: now - 12 * 3600000 },
    { e: "vocab-rate", g: "yes", t: now - 10 * 3600000 },
    { e: "sent-drill", ok: false, err: "tense", key: "chap:4:0", t: now - 5 * 3600000 },
    { e: "sent-drill", ok: false, err: "tense", key: "chap:4:1", t: now - 4 * 3600000 },
    { e: "sent-drill", ok: false, err: "tense", key: "chap:4:2", t: now - 3 * 3600000 }
  ]);
  const wordsWithNonMosque = qcWords.concat(nonMosqueSlipWords.slice(0, 80));

  const b1Err54 = Practice.buildBatch({
    now, batchNum: 1, srs: srs54NonMosque, log: errLog,
    words: wordsWithNonMosque, quranCore: qcData.words, sentences: allSents54,
    grammar: grammarPool, grammarPatterns: gramData.patterns, lessonCards: lcPool,
    freq: freqData.words, FreeTry
  });
  const new1Err54 = b1Err54.list.filter(x => !(srs54NonMosque[x.key] && srs54NonMosque[x.key].u));
  const eff1Err54 = new1Err54.reduce((a, x) => a + (Practice.EFFORT[x.kind] || 1), 0);
  const lc1Err54 = b1Err54.list.filter(x => x.kind === "lesson-card" && x.lcMode === "teach");
  yes(b1Err54.diag.recentErrors >= 3 && eff1Err54 <= b1Err54.diag.maxTotalNewEffort + 0.01 && lc1Err54.length >= 1,
    `Batch 1 wordSlips=54 + recentErrors=${b1Err54.diag.recentErrors}: newEffort=${eff1Err54}<=${b1Err54.diag.maxTotalNewEffort} and unseen LC not starved (${lc1Err54.length})`);

  const b2Err54 = Practice.buildBatch({
    now, batchNum: 2, srs: srs54NonMosque, log: errLog,
    words: wordsWithNonMosque, quranCore: qcData.words, sentences: allSents54,
    grammar: grammarPool, grammarPatterns: gramData.patterns, lessonCards: lcPool,
    freq: freqData.words, FreeTry
  });
  const new2Err54 = b2Err54.list.filter(x => !(srs54NonMosque[x.key] && srs54NonMosque[x.key].u));
  const eff2Err54 = new2Err54.reduce((a, x) => a + (Practice.EFFORT[x.kind] || 1), 0);
  yes(b2Err54.diag.recentErrors >= 3 && eff2Err54 <= b2Err54.diag.maxTotalNewEffort + 0.01 && b2Err54.reviewPct >= 78,
    `Batch 2 wordSlips=54 + recentErrors=${b2Err54.diag.recentErrors}: newEffort=${eff2Err54}<=${b2Err54.diag.maxTotalNewEffort}, reviewPct=${b2Err54.reviewPct}%`);

  const b1ErrClean = Practice.buildBatch({
    now, batchNum: 1, srs: {}, log: errLog,
    words: wordsWithNonMosque, quranCore: qcData.words, sentences: allSents54,
    grammar: grammarPool, grammarPatterns: gramData.patterns, lessonCards: lcPool,
    freq: freqData.words, FreeTry
  });
  const new1ErrClean = b1ErrClean.list.filter(x => x._practice && x._practice.isNew);
  const eff1ErrClean = new1ErrClean.reduce((a, x) => a + (Practice.EFFORT[x.kind] || 1), 0);
  const lc1ErrClean = b1ErrClean.list.filter(x => x.kind === "lesson-card" && x.lcMode === "teach");
  yes(b1ErrClean.diag.allowNew && eff1ErrClean <= b1ErrClean.diag.maxTotalNewEffort + 0.01 && new1ErrClean.length <= b1ErrClean.diag.maxNewItems && lc1ErrClean.length >= 1,
    `Batch 1 srs={} + recentErrors=${b1ErrClean.diag.recentErrors}: newEffort=${eff1ErrClean}<=${b1ErrClean.diag.maxTotalNewEffort}, newItems=${new1ErrClean.length}<=${b1ErrClean.diag.maxNewItems}, unseen LC=${lc1ErrClean.length}`);
}

// 12. M2: index.html Qur'an alisten-grade qw: emission, default quiz mode, #srsLegend slug fix, chapters/class produce tests
{
  const vm = require("vm");
  const idxHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const chapsHtml = fs.readFileSync(path.join(ROOT, "chapters.html"), "utf8");
  const clsHtml = fs.readFileSync(path.join(ROOT, "class.html"), "utf8");
  const chapsJson = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "chapters.json"), "utf8"));
  const validGramIds = new Set(gramData.patterns.map(p => p.id));

  // Verify chapters.json and chapters.html grammar.id alignment
  const inlineChapsMatch = chapsHtml.match(/const CHAPTERS = (\[[\s\S]*?\]);\r?\n/);
  yes(Boolean(inlineChapsMatch), "chapters.html embeds inline CHAPTERS array");
  const inlineChaps = vm.runInNewContext("(" + inlineChapsMatch[1] + ")");
  yes(chapsJson.chapters.length === 10 && inlineChaps.length === 10 &&
      chapsJson.chapters.every((c, i) => c.grammar && validGramIds.has(c.grammar.id) && inlineChaps[i].grammar && inlineChaps[i].grammar.id === c.grammar.id),
    "all 10 chapters in data/chapters.json & chapters.html carry valid matching grammar.id from data/grammar.json");

  // VM test for index.html cardHtml, revealAllCards, rateSentence alisten-grade & #srsLegend
  const cardFnMatch = idxHtml.match(/function cardHtml\(s, idx\) \{[\s\S]*?\n\}/);
  const revAllMatch = idxHtml.match(/function revealAllCards\(\) \{[\s\S]*?\n\}/);
  const rateFnMatch = idxHtml.match(/function rateSentence\(key, g, cardIdx, how, meta\) \{[\s\S]*?\n\}/);
  yes(Boolean(cardFnMatch && revAllMatch && rateFnMatch), "index.html exposes cardHtml, revealAllCards, rateSentence");

  const loggedEvents = [];
  const vmMem = { "ats-srs": { "qw:fatiha:0:1": { box: 1, s: 1, g: "maybe", u: now - DAY } } };
  const qItem = {
    key: "s:q:fatiha:0", kind: "quran", track: "quran",
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    en: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
    words: [["بِسْمِ", "In the name"], ["اللَّهِ", "Allah"], ["الرَّحْمَٰنِ", "Merciful"], ["الرَّحِيمِ", "Merciful"]],
    wk: [["qw:fatiha:0:0"], ["qw:fatiha:0:1"], ["qw:fatiha:0:2"], ["qw:fatiha:0:3"]],
    wordKeys: ["qw:fatiha:0:0", "qw:fatiha:0:1", "qw:fatiha:0:2", "qw:fatiha:0:3", "qw:ikhlas:0:1"],
    _autoReveal: false
  };
  const iCtx = vm.createContext({
    console, Date, Math, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON, Error,
    encodeURIComponent, decodeURIComponent,
    document: { getElementById: () => null },
    window: null,
    SRS: { rate: (k, g) => ({ box: g === "yes" ? 2 : 0, s: 3, g }), paintBar: () => {}, rateBarHtml: () => "" },
    TryIt: { badgeHtml: () => "", slotHtml: () => "" },
    Practice: { syncVerdict: () => ({ nc: { box: 2, s: 3, g: "yes" } }) },
    store: { get: (k, d) => (k in vmMem ? vmMem[k] : d), set: (k, v) => { vmMem[k] = v; } },
    getSrs: () => vmMem["ats-srs"],
    logEvent: ev => loggedEvents.push(ev),
    autoSync: () => {},
    normalizeAr: s => String(s || ""),
    CHAPTERS_LIST: [],
    IS_ADAPTIVE_PRACTICE: true,
    ACTIVE_SENTENCES: [qItem],
    REVEALED: new Set(),
    BULK_REVEALED: new Set(),
    BATCH_RATED: new Set(),
    SESSION_COOLDOWN: new Set(),
    promptDirection: "en-first",
    practiceViewMode: "quiz",
    sourceLinkMeta: () => null,
    famLookup: () => null,
    renderGrammarRuleHtml: () => "",
    renderCapabilityDrawerHTML: () => "",
    updateOverallStats: () => {},
    updateSessionProgress: () => {},
    savePracticeBatchSession: () => {},
    saveNonAdaptiveBatchSession: () => {},
    render10Cards: () => {}
  });
  iCtx.window = iCtx;
  vm.runInContext(`${cardFnMatch[0]}\n${revAllMatch[0]}\n${rateFnMatch[0]}`, iCtx);

  const qHtml = iCtx.cardHtml(qItem, 0);
  yes(qHtml.includes("Show meaning →") && !qHtml.includes("Show Arabic →"),
    "index.html cardHtml forces Qur'ān cards Arabic/Alafasy-first even when promptDirection is en-first");

  // Case A: Quiz mode, unrevealed -> emits alisten-grade on s:q:fatiha:0 + own qw:fatiha:0:*, excludes cross-surah qw:ikhlas:0:1
  loggedEvents.length = 0;
  iCtx.rateSentence("s:q:fatiha:0", "yes", 0);
  const alistenA = loggedEvents.filter(e => e.e === "alisten-grade");
  yes(alistenA.some(e => e.key === "s:q:fatiha:0" && e.ok === true) &&
      alistenA.filter(e => /^qw:fatiha:0:/.test(e.key)).length === 4 &&
      !alistenA.some(e => e.key === "qw:ikhlas:0:1"),
    "rateSentence in Quiz mode logs alisten-grade on ayah and own qw:fatiha:0:* tokens without cross-surah aliases");

  // Case B: Read mode -> emits 0 alisten-grade
  loggedEvents.length = 0;
  iCtx.practiceViewMode = "read";
  iCtx.rateSentence("s:q:fatiha:0", "yes", 0);
  yes(loggedEvents.filter(e => e.e === "alisten-grade").length === 0,
    "rateSentence in Read mode does NOT inflate earEvidence (0 alisten-grade)");

  // Case C: Bulk revealed -> emits 0 alisten-grade
  loggedEvents.length = 0;
  iCtx.practiceViewMode = "quiz";
  iCtx.revealAllCards();
  iCtx.rateSentence("s:q:fatiha:0", "yes", 0);
  yes(loggedEvents.filter(e => e.e === "alisten-grade").length === 0,
    "rateSentence after revealAllCards() does NOT emit alisten-grade");

  // Case D: how === "ear" -> logs qw: tokens without double-logging s:q:fatiha:0
  loggedEvents.length = 0;
  iCtx.rateSentence("s:q:fatiha:0", "yes", 0, "ear");
  const alistenD = loggedEvents.filter(e => e.e === "alisten-grade");
  yes(!alistenD.some(e => e.key === "s:q:fatiha:0") && alistenD.filter(e => /^qw:fatiha:0:/.test(e.key)).length === 4,
    "rateSentence with how='ear' emits qw:fatiha:0:* without double-logging s:q:fatiha:0");

  // Case E: how === "mic" after TryIt.ear (st[0].ear = true) -> skips duplicate s:q:fatiha:0 while logging qw: tokens
  loggedEvents.length = 0;
  iCtx.BULK_REVEALED.clear();
  iCtx.TryIt.state = () => ({ st: { 0: { ear: true } } });
  iCtx.rateSentence("s:q:fatiha:0", "yes", 0, "mic");
  const alistenE = loggedEvents.filter(e => e.e === "alisten-grade");
  yes(!alistenE.some(e => e.key === "s:q:fatiha:0") && alistenE.filter(e => /^qw:fatiha:0:/.test(e.key)).length === 4,
    "rateSentence with how='mic' after TryIt ear emits qw:fatiha:0:* without double-logging s:q:fatiha:0");

  // Index #srsLegend human-readable grammar name & FreeTry grammarMap
  yes(/GRAMMAR_MAP\[gf\]\s*&&\s*GRAMMAR_MAP\[gf\]\.shortName/.test(idxHtml),
    "index.html #srsLegend resolves GRAMMAR_MAP[gf].shortName instead of leaking raw slug");
  const gramMap = Practice.buildGrammarMap(gramData.patterns);
  const ftHuman = FreeTry.plan(sentencePool.filter(s => s.pattern && s.pattern !== "-").slice(0, 12), {
    now, srs: {}, log: [], freq: freqData.words, grammarMap: gramMap, size: 6
  });
  yes(ftHuman.list.every(s => !/:\s*(prep-pron|who-acts|past-tu|lam-li)\b/.test((s._try && s._try.why) || "")),
    "FreeTry.plan with grammarMap produces plain-language grammar focus reasons without raw slugs");

  // Syntax & produce-question verification for chapters.html & class.html
  const chapsScriptMatches = [...chapsHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  chapsScriptMatches.forEach((m, idx) => new vm.Script(m[1], { filename: `chapters-inline-${idx}.js` }));
  const clsScriptMatches = [...clsHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  clsScriptMatches.forEach((m, idx) => new vm.Script(m[1], { filename: `class-inline-${idx}.js` }));
  yes(true, "chapters.html and class.html inline scripts parse cleanly");

  const runChapMatch = chapsHtml.match(/function runChapterTest\(\) \{[\s\S]*?\n\}/);
  const buildClsMatch = clsHtml.match(/function buildClassMasteryQuestions\(\) \{[\s\S]*?\n\}/);
  yes(Boolean(runChapMatch && buildClsMatch), "found runChapterTest in chapters.html and buildClassMasteryQuestions in class.html");

  const clsDataJson = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "classes.json"), "utf8"));
  for (const cid of ["c-2026-09-27", "c-2026-10-11", "c-2026-08-30"]) {
    const cCtx = vm.createContext({
      CURRENT_CLASS_ID: cid,
      STORY_DATA: null,
      CLASS_DATA: clsDataJson
    });
    vm.runInContext(buildClsMatch[0], cCtx);
    const qs = cCtx.buildClassMasteryQuestions();
    const prodQs = qs.filter(q => q.type === "produce");
    yes(prodQs.length === 2 && prodQs.every(q => q.targetAr && q.srsKey && Array.isArray(q.opts)),
      `class.html buildClassMasteryQuestions (${cid}) emits 2 type='produce' questions with targetAr & srsKey`);
  }
  yes(/type:\s*"produce"/.test(runChapMatch[0]) && /checkChapProd/.test(runChapMatch[0]) && /micChapProd/.test(runChapMatch[0]),
    "chapters.html runChapterTest includes type='produce' active production questions with typed & mic grading");
}

console.log(`\n✓ ${passed} Practice assertions passed.\n`);
