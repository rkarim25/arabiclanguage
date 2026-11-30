/* Automated test suite for Lesson Cards (data/lesson-cards.json + js/lesson-cards.js + Practice integration) */
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const ROOT = path.join(__dirname, "..");
const LessonCards = require(path.join(ROOT, "js", "lesson-cards.js"));
const Practice = require(path.join(ROOT, "js", "practice.js"));

let passed = 0;
function check(name, fn) {
  fn();
  console.log("  ✓ " + name);
  passed++;
}

const lcData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "lesson-cards.json"), "utf8"));
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "audio-manifest.json"), "utf8"));
const gramData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "grammar.json"), "utf8"));
const bankData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "sentence-bank.json"), "utf8"));

const normAr = s => String(s || "").replace(/[ً-ٰـۖ-ۭ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/[؟،؛]/g, "").replace(/[^؀-ۿ\s]/g, "").replace(/\s+/g, " ").trim();

check("lesson-cards.json contains at least 12 structured Lesson Cards spanning multiple categories + 5 Qur'ān Decoding cards", () => {
  assert(Array.isArray(lcData.cards) && lcData.cards.length >= 12);
  const cats = new Set(lcData.cards.map(c => c.category));
  assert(cats.has("grammar") && cats.has("nuance") && cats.has("quran") && cats.has("conversation"));
  const qIds = new Set(lcData.cards.filter(c => c.category === "quran").map(c => c.id));
  ["quran-glue-chains", "quran-active-passive", "quran-plural-story", "quran-verb-shifts", "sadr-vs-qalb"].forEach(id => {
    assert(qIds.has(id), "missing Qur'ān Decoding Lesson Card: " + id);
  });
});

check("every Lesson Card has unique id, title, arTitle, summary, visual diagram, rows, pure English audioCue, and quickCheck", () => {
  const ids = new Set();
  for (const c of lcData.cards) {
    assert(c.id && !ids.has(c.id), "duplicate or missing id: " + c.id);
    ids.add(c.id);
    assert(c.title && c.arTitle && c.summary);
    assert(c.diagram && ["timeline", "lanes", "fortress"].includes(c.diagram.type));
    assert(Array.isArray(c.rows) && c.rows.length >= 3);
    assert(c.quickCheck && c.quickCheck.prompt && c.quickCheck.answerAr);
    assert(c.audioCue && c.audioCue.length >= 30 && !/[\u0600-\u06FF]/.test(c.audioCue), "audioCue must be pure English: " + c.id);
  }
  assert(typeof LessonCards.reciteOrSpeak === "function", "LessonCards.reciteOrSpeak must be exposed for Alafasy ayah playback");
});

check("Negation Lesson Card (lc:negation) renders visual diagram, 5 pairings table, and ✗ لَا ذَهَبْتُ warning", () => {
  const neg = lcData.cards.find(c => c.id === "negation");
  assert(neg);
  const html = LessonCards.renderBodyHtml(neg, { setsLink: true });
  assert(html.includes("لَمْ أَذْهَبْ إِلَى العَمَلِ"));
  assert(html.includes("مَا ذَهَبْتُ إِلَى العَمَلِ"));
  assert(html.includes("لَا ذَهَبْتُ"));
  assert(html.includes("sets.html#lc-negation"));
});

check("Verb Tenses Lesson Card (lc:verb-tenses) includes She (هِيَ) and They (هُمْ: ذَهَبُوا / يَذْهَبُونَ / سَيَذْهَبُونَ) with legible .ar-inline spans", () => {
  const vt = lcData.cards.find(c => c.id === "verb-tenses");
  assert(vt);
  const html = LessonCards.renderBodyHtml(vt, { setsLink: true });
  assert(html.includes("هُمْ") && html.includes("يَذْهَبُونَ إِلَى المَسْجِدِ") && html.includes("ذَهَبُ<b>وا</b>") && html.includes("<b>سَ</b>يَذْهَبُونَ"));
  assert(html.includes("هِيَ") && html.includes("تَذْهَبُ إِلَى البَيْتِ"));
  assert(html.includes('class="ar-inline"'), "inline Arabic inside table cells/summaries must wrap in .ar-inline");
});

check("every spoken Arabic example across all Lesson Cards resolves to a real neural MP3 clip", () => {
  for (const c of lcData.cards) {
    for (const r of c.rows) {
      if (!r.ar) continue;
      const h = manifest.ar[normAr(r.ar)];
      assert(h, `missing manifest entry for Lesson Card ${c.id} row: ${r.ar}`);
      assert(fs.existsSync(path.join(ROOT, "audio", "ar", h + ".mp3")));
    }
    if (c.quickCheck && c.quickCheck.speakAr) {
      const h = manifest.ar[normAr(c.quickCheck.speakAr)];
      assert(h, `missing manifest entry for Lesson Card ${c.id} quickCheck: ${c.quickCheck.speakAr}`);
      assert(fs.existsSync(path.join(ROOT, "audio", "ar", h + ".mp3")));
    }
    if (c.quickCheck && Array.isArray(c.quickCheck.speakParts)) {
      for (const p of c.quickCheck.speakParts) {
        const h = manifest.ar[normAr(p)];
        assert(h, `missing manifest entry for Lesson Card ${c.id} speakPart: ${p}`);
        assert(fs.existsSync(path.join(ROOT, "audio", "ar", h + ".mp3")), `missing mp3 for Lesson Card ${c.id} speakPart: ${p}`);
      }
    }
  }
});

check("Practice PROACTIVELY TEACHES an unseen Lesson Card at #1 when a batch uses its concept", () => {
  const pool = LessonCards.buildPracticePool(lcData.cards);
  const gramPool = Practice.buildGrammarPool(gramData.patterns);
  const negSents = bankData.sentences.filter(s => s.pattern === "negation").slice(0, 6).map(s => ({
    key: s.key, ar: s.ar, en: s.en, tr: s.tr || "", words: s.words || [], src: s.src || "bank", track: "everyday", pattern: s.pattern
  }));
  const now = Date.now();
  const built = Practice.buildBatch({
    now,
    batchNum: 1,
    activeChapNum: 2,
    srs: {},
    log: [{ e: "vocab-rate", g: "yes", t: now - 3600000 }],
    words: [],
    sentences: negSents,
    grammar: gramPool,
    lessonCards: pool,
    exclude: new Set()
  });
  assert(built.counts.lessonCard === 1, "expected 1 lesson card in batch");
  assert(built.list[0].kind === "lesson-card", "teach-mode lesson card must lead at #1");
  assert(built.list[0].key === "lc:negation", "expected lc:negation to be taught");
  assert(built.list[0].lcMode === "teach" && built.list[0]._autoReveal === true);
});

check("Practice SKIPS fresh solid Lesson Cards, then REVIEWS them from time to time when due", () => {
  const pool = LessonCards.buildPracticePool(lcData.cards);
  const sents = bankData.sentences.filter(s => s.pattern === "negation").slice(0, 8).map(s => ({
    key: s.key, ar: s.ar, en: s.en, tr: s.tr || "", words: s.words || [], src: s.src || "bank", track: "everyday", pattern: s.pattern
  }));
  const now = Date.now();
  // Mark all lesson cards solid & due in 14 days
  const srsFresh = {};
  pool.forEach(lc => {
    srsFresh[lc.key] = { box: 3, s: 14, g: "yes", u: now - 86400000, due: now + 13 * 86400000 };
  });
  const builtFresh = Practice.buildBatch({
    now, batchNum: 1, srs: srsFresh, log: [{ e: "vocab-rate", g: "yes", t: now - 3600000 }],
    words: [], sentences: sents, grammar: [], lessonCards: pool, exclude: new Set()
  });
  assert(builtFresh.counts.lessonCard === 0, "fresh solid lesson cards should not interrupt Practice");

  // Advance clock past lc:negation's due date → should come back in Review Mode!
  const srsDue = Object.assign({}, srsFresh, {
    "lc:negation": { box: 3, s: 7, g: "yes", u: now - 8 * 86400000, due: now - 3600000 }
  });
  const builtDue = Practice.buildBatch({
    now, batchNum: 1, srs: srsDue, log: [{ e: "vocab-rate", g: "yes", t: now - 3600000 }],
    words: [], sentences: sents, grammar: [], lessonCards: pool, exclude: new Set()
  });
  assert(builtDue.counts.lessonCard === 1, "due lesson card must come back for spaced review");
  const picked = builtDue.list.find(x => x.kind === "lesson-card");
  assert(picked && picked.key === "lc:negation" && picked.lcMode === "review" && picked._autoReveal === false);
});

check("sets.html, index.html (Practice), and sentences.html load js/lesson-cards.js and render Earned Mastery Dots", () => {
  const setsHtml = fs.readFileSync(path.join(ROOT, "sets.html"), "utf8");
  const idxHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const sentsHtml = fs.readFileSync(path.join(ROOT, "sentences.html"), "utf8");
  assert(setsHtml.includes("js/lesson-cards.js") && setsHtml.includes("data/lesson-cards.json"));
  assert(idxHtml.includes("js/lesson-cards.js") && idxHtml.includes("data/lesson-cards.json"));
  assert(sentsHtml.includes("js/lesson-cards.js"));
  global.SRS = require(path.join(ROOT, "js", "srs.js"));
  const cardHtml = LessonCards.renderBodyHtml(lcData.cards[0], {});
  assert(cardHtml.includes('data-mkey="lc:' + lcData.cards[0].id + '"'), "Lesson Card header must include Earned Mastery Dot");
  const rootWrapped = LessonCards.enhanceInlineArabic("ع-ق-د");
  assert((rootWrapped.match(/class="ar-inline"/g) || []).length === 1 && rootWrapped.includes('dir="rtl">ع-ق-د<'),
    "Hyphenated Arabic roots must stay in a single RTL ar-inline span");
  const cardWithFoot = LessonCards.renderBodyHtml(lcData.cards[0], {
    numBadge: 1,
    extraBodyHtml: "Quick check preview",
    footerHtml: "<span>Footer controls</span>"
  });
  assert(cardWithFoot.includes('class="lc-foot"') && cardWithFoot.includes("Footer controls") && cardWithFoot.includes('class="lc-extra"') && cardWithFoot.includes('class="lc-num">#1<'),
    "Lesson Card supports docked lc-foot, lc-extra, and numBadge inside .lc-wrap");
  const mosqueCards = (lcData.cards || []).filter(c => c.category === "mosque");
  assert(mosqueCards.some(c => c.id === "khutbah-roadmap") && mosqueCards.some(c => c.id === "duas-and-imam"),
    "Lesson Cards must include khutbah-roadmap & duas-and-imam in category 'mosque'");
});

check("built-in Quick Check renders inside Lesson Cards by default and Review-mode Practice reveals Quick Check inline instead of replacing with ذَهَبْتُ table", () => {
  const vt = lcData.cards.find(c => c.id === "verb-tenses");
  assert(vt);
  const fullHtml = LessonCards.renderBodyHtml(vt, {});
  assert(fullHtml.includes('class="lc-extra lc-qc-box"') && fullHtml.includes("قَرَأْتُ القُرْآنَ ← أَقْرَأُ القُرْآنَ ← سَأَقْرَأُ القُرْآنَ") && (fullHtml.includes('Flip &quot;I read the Qur\'an&quot;') || fullHtml.includes('Flip "I read the Qur\'an"')),
    "LessonCards.renderBodyHtml must render built-in Quick Check with answerAr");
  assert(fullHtml.includes("LessonCards.speakParts(") && fullHtml.includes('class="lc-qc-chip"'),
    "Multi-part Quick Check must render sequential play and per-part audio chips");
  const hiddenQcHtml = LessonCards.renderBodyHtml(vt, { hideQuickCheck: true });
  assert(!hiddenQcHtml.includes("lc-qc-box"), "hideQuickCheck: true must suppress built-in Quick Check box");

  const idxHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert(idxHtml.includes("Check answer →") && idxHtml.includes("📇 Full Lesson Card:"),
    "index.html Review-mode Lesson Cards must show 'Check answer →' and reveal Quick Check inline with collapsed 'Full Lesson Card:' drawer");
});

check("Pen Note #71 Lesson Cards (lc:verb-patterns & lc:arabic-persons) render cleanly with neural audio & Quick Checks", () => {
  const vp = lcData.cards.find(c => c.id === "verb-patterns");
  const ap = lcData.cards.find(c => c.id === "arabic-persons");
  assert(vp && ap, "both lc:verb-patterns and lc:arabic-persons must exist in lesson-cards.json");
  const vpHtml = LessonCards.renderBodyHtml(vp, { setsLink: true });
  assert(vpHtml.includes("تَعَلَّمَ") && vpHtml.includes("أَتَعَلَّمُ") && vpHtml.includes("أَرَادَ") && vpHtml.includes("أُرِيدُ") && vpHtml.includes("ذَهَبَ"));
  const apHtml = LessonCards.renderBodyHtml(ap, { setsLink: true });
  assert(apHtml.includes("أَنْتِ") && apHtml.includes("هُمَا") && apHtml.includes("أَنْتُمَا") && apHtml.includes("هُنَّ"));
  assert(apHtml.includes("reciteOrSpeak('55:13'"), "55:13 dual ayah row must route to Alafasy reciteOrSpeak");
});

check("every Lesson Card triggers.patterns ID exists in data/grammar.json and khutbah/duas audioCues are <= 180 chars with full EN manifest coverage", () => {
  const validPatIds = new Set((gramData.patterns || []).map(p => p.id));
  const normEn = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  for (const c of lcData.cards) {
    const pats = (c.triggers && c.triggers.patterns) || [];
    for (const p of pats) {
      assert(validPatIds.has(p), `Lesson Card ${c.id} has invalid triggers.pattern "${p}"`);
    }
    const hCue = manifest.en[normEn(c.audioCue)];
    assert(hCue && fs.existsSync(path.join(ROOT, "audio", "en", hCue + ".mp3")), `missing EN audioCue MP3 for ${c.id}`);
    if (c.quickCheck && c.quickCheck.prompt) {
      const hPr = manifest.en[normEn(c.quickCheck.prompt)];
      assert(hPr && fs.existsSync(path.join(ROOT, "audio", "en", hPr + ".mp3")), `missing EN quickCheck.prompt MP3 for ${c.id}`);
    }
  }
  const kh = lcData.cards.find(c => c.id === "khutbah-roadmap");
  const du = lcData.cards.find(c => c.id === "duas-and-imam");
  assert(kh && kh.audioCue.length <= 180, `khutbah-roadmap audioCue too long: ${kh && kh.audioCue.length}`);
  assert(du && du.audioCue.length <= 180, `duas-and-imam audioCue too long: ${du && du.audioCue.length}`);
});

check("Practice shares 1 teach + 1 review Lesson Card when both exist, and prioritizes 4 core Qur'an decoding cards ahead of sadr-vs-qalb", () => {
  const pool = LessonCards.buildPracticePool(lcData.cards);
  const now = Date.now();
  const DAY = 86400000;
  const srsDue = { "lc:negation": { box: 2, s: 5, g: "yes", u: now - 7 * DAY, due: now - 3600000 } };
  const built = Practice.buildBatch({
    now, batchNum: 1, activeChapNum: 4, srs: srsDue,
    log: [{ e: "vocab-rate", g: "yes", t: now - 3600000 }],
    words: [], sentences: bankData.sentences.filter(s => s.pattern === "negation").slice(0, 4),
    grammar: [], lessonCards: pool, exclude: new Set()
  });
  assert(built.counts.lessonCard === 2, `expected 1 teach + 1 review Lesson Card (got ${built.counts.lessonCard})`);
  assert(built.list[0].kind === "lesson-card" && built.list[0].lcMode === "teach", "teach LC must lead at #1");
  assert(built.list.some(x => x.key === "lc:negation" && x.lcMode === "review"), "due lc:negation must also be reviewed");

  const srsNonQuranHeld = {};
  pool.filter(c => c.category !== "quran").forEach(c => {
    srsNonQuranHeld[c.key] = { box: 3, s: 14, g: "yes", u: now - DAY, due: now + 10 * DAY };
  });
  const qBuilt = Practice.buildBatch({
    now, batchNum: 1, srs: srsNonQuranHeld,
    log: [{ e: "vocab-rate", g: "yes", t: now - 3600000 }],
    words: [], sentences: [], grammar: [], lessonCards: pool, exclude: new Set()
  });
  const pickedQ = qBuilt.list.find(x => x.kind === "lesson-card");
  assert(pickedQ && pickedQ.key === "lc:quran-glue-chains", `expected lc:quran-glue-chains ahead of sadr-vs-qalb (got ${pickedQ && pickedQ.key})`);
});

check("sets.html lcStatusText aligns 'Held ✓' threshold with SRS.masteryState", () => {
  const vm = require("vm");
  const setsHtml = fs.readFileSync(path.join(ROOT, "sets.html"), "utf8");
  const fnMatch = setsHtml.match(/function lcStatusText\(id\) \{[\s\S]*?\n\}/);
  assert(fnMatch, "lcStatusText not found in sets.html");
  const SRS = require(path.join(ROOT, "js", "srs.js"));
  const now = Date.now();
  const DAY = 86400000;
  let mockSrs = {};
  const ctx = vm.createContext({
    Date: { now: () => now },
    SRS,
    getSrs: () => mockSrs,
    window: { SRS }
  });
  vm.runInContext(fnMatch[0], ctx);
  mockSrs = { "lc:negation": { box: 2, s: 7, g: "yes", u: now - 0.5 * DAY, due: now + 6 * DAY } };
  assert(ctx.lcStatusText("negation") === "Held ✓", "box 2 fresh clean card must say 'Held ✓'");
  mockSrs = { "lc:negation": { box: 3, s: 7, g: "maybe", u: now - 0.5 * DAY, due: now + 6 * DAY } };
  assert(ctx.lcStatusText("negation") !== "Held ✓", "box 3 hesitant (maybe) card must NOT say 'Held ✓'");
  mockSrs = { "lc:negation": { box: 3, s: 2, g: "yes", u: now - 10 * DAY, due: now - 2 * DAY } };
  assert(ctx.lcStatusText("negation") !== "Held ✓", "overdue decayed card (R < 0.85) must NOT say 'Held ✓'");
  mockSrs = { "lc:negation": { box: 3, g: "yes", u: now - 30 * DAY } };
  assert(ctx.lcStatusText("negation") === "Due for review", "legacy decayed box>=2 card without due (R < 0.85) must say 'Due for review'");
  mockSrs = { "lc:negation": { box: 3, s: 5, g: "yes", u: now - 10 * DAY, due: now + 5 * DAY } };
  assert(ctx.lcStatusText("negation") === "Due for review", "decayed box>=2 card with future due (R < 0.85) must say 'Due for review'");
  mockSrs = { "lc:negation": { box: 2, s: 10, g: "maybe", u: now - DAY, due: now + 9 * DAY } };
  assert(ctx.lcStatusText("negation") === "Learning", "fresh hesitant (maybe) card must say 'Learning'");
});

console.log(`\n✓ ${passed} Lesson Card assertions passed.`);
