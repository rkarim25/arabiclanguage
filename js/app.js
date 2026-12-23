/* Shared core: story manifest, storage, SRS scheduler, TTS, Arabic text utils, phonetic input */

const STORY_LIST = [
  { id: "story-01", level: 1, n: 1, titleAr: "يَوْمِي", titleEn: "My Day", desc: "A simple daily routine, morning to night.", words: 35 },
  { id: "story-02", level: 1, n: 2, titleAr: "عَائِلَتِي وَبَيْتُنَا", titleEn: "My Family and Our Home", desc: "Ahmad introduces his family and house.", words: 35 },
  { id: "story-03", level: 1, n: 3, titleAr: "فِي السُّوقِ", titleEn: "At the Market", desc: "Saturday shopping with mother.", words: 39 },
  { id: "story-04", level: 1, n: 4, titleAr: "يَوْمُ الجُمُعَةِ", titleEn: "Friday", desc: "Ghusl, the walk to the masjid, the khutbah, the prayer.", words: 38 },
  { id: "story-05", level: 1, n: 5, titleAr: "فِي المَطْعَمِ", titleEn: "At the Restaurant", desc: "Your first full dialogue — ordering dinner, start to bill.", words: 32 },
  { id: "story-06", level: 1, n: 6, titleAr: "حِصَّةٌ مَعَ المُعَلِّمَةِ", titleEn: "The Teacher Session", desc: "A day built around your Arabic lesson — weaving in your Bayna Yadayk Unit 1 words.", words: 27 },
  { id: "story-07", level: 2, n: 7, titleAr: "سَامِر يَبْحَثُ عَنْ شَقَّةٍ", titleEn: "Samer looks for a flat", desc: "Your 30 Aug class reading — the flat, the days of the week, and asking the owner.", words: 18 },
  { id: "story-08", level: 2, n: 8, titleAr: "يَوْمُ العَمَلِ وَالعُطْلَةِ", titleEn: "A Working Day & The Day Off", desc: "Your 27 Sep class reading — the routine from Fajr to bed, work day against day off.", words: 22 },
  { id: "story-09", level: 2, n: 9, titleAr: "رِحْلَةٌ إِلَى القَرْيَةِ", titleEn: "A Trip to the Village", desc: "Your 11 Oct class reading — breakfast, the shop on the way, lunch under the tree, and a lesson on healthy meals.", words: 16 },
];

/* Root-family manifest (full data in data/families.json) */
const FAMILY_LIST = [
  { id: "qwl", root: "ق و ل", hint: "to say — the Quran's most frequent verb" },
  { id: "qra", root: "ق ر أ", hint: "to read/recite — root of القرآن" },
  { id: "ktb", root: "ك ت ب", hint: "to write/decree — الكتاب" },
  { id: "3lm", root: "ع ل م", hint: "to know — عليم، علّم" },
  { id: "3ml", root: "ع م ل", hint: "to do — deeds" },
  { id: "akl", root: "أ ك ل", hint: "to eat" },
  { id: "shrb", root: "ش ر ب", hint: "to drink" },
  { id: "dhhb", root: "ذ هـ ب", hint: "to go" },
  { id: "slw", root: "ص ل و", hint: "prayer" },
  { id: "hbb", root: "ح ب ب", hint: "to love" },
  { id: "sal", root: "س أ ل", hint: "to ask" },
  { id: "ywm", root: "ي و م", hint: "day — يوم الدين" },
  { id: "hyy", root: "ح ي ي", hint: "life — الحيّ" },
  { id: "klm", root: "ك ل م", hint: "to speak — كلمة" },
  { id: "byt", root: "ب ي ت", hint: "house — البيت" },
  { id: "rhm", root: "ر ح م", hint: "mercy — الرحمن والرحيم come from رَحِم, the womb" },
  { id: "thmn", root: "ث م ن", hint: "price & value — ثَمَن، ثَمِين، ثَمَنًا قَلِيلًا" },
  { id: "ajr", root: "أ ج ر", hint: "fare, wage & reward — أُجْرَة، أُجُور، أَجْر" },
  { id: "s3r", root: "س ع ر", hint: "price & flame — سِعْر، أَسْعَار، سَعِير" },
];

/* Everyday-Arabic clusters (full data in data/everyday.json) */
/* The minimum conversational phrase deck (data/phrases.json) — memorise these
   and a basic exchange holds together. Manifest only; content in the JSON. */
const PHRASE_LIST = [
  { id: "greet", title: "التَّحِيَّات", hint: "greetings & courtesy — how every exchange opens" },
  { id: "intro", title: "مَنْ أَنا", hint: "who I am — the first two minutes with anyone" },
  { id: "ask", title: "أَدَواتُ السُّؤال", hint: "question frames — swap one word, ask anything" },
  { id: "need", title: "أُرِيد وَأَحْتاج", hint: "wants, needs and polite requests" },
  { id: "dir", title: "أَيْنَ؟", hint: "places & directions" },
  { id: "shop", title: "فِي السُّوق", hint: "the market exchange, start to finish" },
  { id: "food", title: "الأَكْل وَالشُّرْب", hint: "ordering and enjoying food" },
  { id: "time", title: "الوَقْت", hint: "time & plans" },
  { id: "talk", title: "كَلِماتُ الرَّدّ", hint: "the glue between sentences" },
  { id: "help", title: "عِنْدَما لا أَفْهَم", hint: "the repair kit — stay IN the conversation" },
  { id: "state", title: "كَيْفَ أَنا", hint: "states & feelings people ask about" },
  { id: "deen", title: "فِي المَسْجِد", hint: "mosque & worship contexts" },
];

const EVERYDAY_LIST = [
  { id: "family", title: "الأُسْرَة", hint: "family — from your teacher (Bayna Yadayk U1)" },
  { id: "home", title: "البَيْت وَالأَشْياء", hint: "home & everyday objects (Bayna Yadayk U1)" },
  { id: "worship", title: "العِبادَة اليَوْمِيَّة", hint: "daily worship words (Bayna Yadayk U1)" },
  { id: "greetings", title: "التَّحِيَّات", hint: "greetings & politeness" },
  { id: "questions", title: "أَدَوَات الاِسْتِفْهَام", hint: "question words" },
  { id: "numbers", title: "الأَرْقَام", hint: "numbers 1–10" },
  { id: "numbers-big", title: "الأَرْقَام ١١–١٠٠٠", hint: "numbers 11–1000" },
  { id: "time", title: "كَلِمَات الوَقْت", hint: "now, today, tomorrow" },
  { id: "lesson-home", title: "شَقَّتُك", hint: "your flat, room by room — class, 30 Aug" },
  { id: "lesson-week", title: "أَيَّام الأُسْبُوع", hint: "the days of the week — class, 30 Aug" },
  { id: "lesson-divine", title: "أَسْمَاء وَبَيْت", hint: "household words that meet the Quran — class, 30 Aug" },
  { id: "lesson-weather", title: "الجَوّ", hint: "weather — the set thalj belongs to" },
  { id: "want-need", title: "أُرِيد وَأَحْتَاج", hint: "want, need, can" },
  { id: "people", title: "النَّاس وَالضَّمَائِر", hint: "people & pronouns" },
  { id: "opposites", title: "الأَضْدَاد", hint: "adjective opposites in pairs" },
  { id: "glue", title: "كَلِمَات الرَّبْط", hint: "yes, no, but, because" },
  { id: "commands", title: "أَوَامِر يَوْمِيَّة", hint: "give me, take, come" },
  { id: "food", title: "الطَّعَام وَالشَّرَاب", hint: "food & drink" },
  { id: "directions", title: "الاِتِّجَاهَات", hint: "Umrah: directions & navigating" },
  { id: "haram", title: "فِي الحَرَم", hint: "Umrah: the rites & places" },
  { id: "shopping", title: "التَّسَوُّق", hint: "Umrah: shopping & bargaining" },
  { id: "medical", title: "الصِّحَّة وَالصَّيْدَلِيَّة", hint: "Umrah: medical & pharmacy" },
  { id: "hotel-taxi", title: "الفُنْدُق وَالمُوَاصَلَات", hint: "Umrah: hotel, taxi, transport" },
  { id: "help", title: "المُسَاعَدَة", hint: "Umrah: asking for help" },
  { id: "masjid", title: "فِي المَسْجِد", hint: "what the imam says — lines, iqama, janazah" },
  { id: "khutba", title: "خُطْبَة الجُمُعَة", hint: "Friday khutbah stock phrases" },
  { id: "duas", title: "الأَدْعِيَة وَالأَذْكَار", hint: "common Qur'ānic & salah du'ās" },
  { id: "lesson-routine", title: "يَوْمُ العَمَلِ وَالعُطْلَةِ", hint: "daily routine, work day & weekend — class, 27 Sep" },
  { id: "lesson-muawwidhatayn", title: "المُعَوِّذَتَانِ", hint: "the protection surahs, concept by concept — class, 27 Sep" },
  { id: "lesson-village", title: "رِحْلَةٌ إِلَى القَرْيَةِ", hint: "the village: food, meals, ordinals & the clock — class, 11 Oct" },
  { id: "lesson-quran-words", title: "كَلِمَاتٌ تَلْتَقِي بِالقُرْآنِ", hint: "where the class met the Qur'an — gender exceptions, triumph, hunger — class, 11 Oct" },
];
const UMRAH_GROUPS = ["directions", "haram", "shopping", "medical", "hotel-taxi", "help"];
const MASJID_GROUPS = ["masjid", "khutba"];

/* Contextual listening: recommended only when your learning has unlocked it —
   e.g. you passed a surah's test, so now hear it recited for real. */
function listenSuggestion() {
  const srs = getSrs();
  const learntCount = prefix => Object.keys(srs).filter(k => k.startsWith(prefix) && isLearnt(k)).length;
  const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  // 1. Most recent surah you've tested: hear it recited — you'll understand it now
  const passed = QURAN_SURAHS.filter(s => stepsDone("q-" + s.id).test);
  if (passed.length) {
    const s = passed[passed.length - 1];
    return { title: `Hear Surah ${s.name} recited — you understand it now`, desc: "Follow a real reciter; catch every word you just learnt", url: yt(`سورة ${s.ar} تلاوة`) };
  }
  // 2. Khutbah phrases learnt → listen to a real khutbah
  if (learntCount("ev-khutba:") >= 5) {
    return { title: "Listen to a Haram khutbah (subtitled)", desc: "You know the stock phrases — catch them live", url: yt("خطبة الجمعة من الحرم المكي مترجمة") };
  }
  // 3. Umrah kit half-learnt → Umrah vlog in Arabic
  const umrahLearnt = UMRAH_GROUPS.reduce((a, g) => a + learntCount(`ev-${g}:`), 0);
  if (umrahLearnt >= 25) {
    return { title: "Watch an Umrah vlog in Arabic", desc: "Your Umrah vocabulary in its real setting", url: yt("العمرة خطوة بخطوة بالعربية") };
  }
  // 4. Opener kit mostly learnt → slow conversation
  const openerLearnt = ["greetings", "questions", "glue"].reduce((a, g) => a + learntCount(`ev-${g}:`), 0);
  if (openerLearnt >= 15) {
    return { title: "Listen: slow MSA conversations", desc: "Your opener kit, spoken at real (slow) speed", url: yt("slow arabic conversation practice MSA") };
  }
  return null; // nothing unlocked yet — no listening homework
}

const STEPS = [
  { key: "listen", ar: "اِسْتَمِعْ", en: "Listen" },
  { key: "read", ar: "اِقْرَأْ", en: "Read" },
  { key: "memorize", ar: "اِحْفَظْ", en: "Memorize" },
  { key: "quiz", ar: "أَجِبْ", en: "Quiz" },
  { key: "speak", ar: "تَكَلَّمْ", en: "Speak" },
  { key: "write", ar: "اُكْتُبْ", en: "Write" },
];

/* ---------- storage ---------- */
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? d : v; } catch (e) { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};

function getProgress() { return store.get("ats-progress", {}); }
function setStepDone(storyId, step) {
  const p = getProgress();
  p[storyId] = p[storyId] || { steps: {} };
  p[storyId].steps[step] = true;
  store.set("ats-progress", p);
}
function stepsDone(storyId) {
  const p = getProgress();
  return (p[storyId] && p[storyId].steps) || {};
}

/* ---------- SRS (Leitner boxes) ---------- */
const BOX_DAYS = [0, 1, 3, 7, 14, 30];
const DAY = 24 * 60 * 60 * 1000;

function getSrs() { return store.get("ats-srs", {}); }
function gradeCard(key, grade) {
  /* 2026-10-09: the scheduler (js/srs.js) owns the interval. again/hard/good/easy
     become ✗ ≈ ✓ ★ and stability sets the date. The Leitner body below stays as
     the fallback when srs.js is not loaded (and as the executable spec the shell
     test runs). */
  if (typeof SRS === "object" && SRS && typeof SRS.legacyGrade === "function") { SRS.legacyGrade(key, grade); return; }
  const srs = getSrs();
  const c = srs[key] || { box: 0, due: 0 };
  // Retired ("never") cards: a correct answer leaves them retired — that's the
  // point of retiring. But an actual MISS he answered and got wrong is proof the
  // burial was a mistake (✗ once meant retire on the bucket bar), so it un-retires
  // the card. Every grade call here is a real user answer; batch checks skip
  // bucketed rows before reaching this function.
  if (c.b === "never" && grade !== "again") return;
  delete c.b; // an actual test result replaces any explicit bucket mark
  if (grade === "again") { c.box = 0; c.due = Date.now() + 10 * 60 * 1000; }
  /* "hard" — he PRODUCED it, but not cleanly.
     His pen note, 2026-08-31, written on the class-words lesson: "when i say i
     said it, i should be able to say how accurate i got it. making it binary
     might not be the best thing." He is right, and the binary was costing more
     than accuracy. A hesitant, second-attempt reading is neither "good" — which
     advances the box and takes the word out of rotation for days — nor "again",
     which throws away knowledge he demonstrably has. So a stumble HOLDS the box
     where it is and brings the card back tomorrow: the one grade here that
     changes when he next sees a word without changing what the site claims he
     knows about it. */
  else if (grade === "hard") { c.due = Date.now() + DAY; }
  else if (grade === "good") { c.box = Math.min(c.box + 1, 5); c.due = Date.now() + BOX_DAYS[c.box] * DAY; }
  else { c.box = Math.min(c.box + 2, 5); c.due = Date.now() + BOX_DAYS[c.box] * DAY; }
  c.u = Date.now(); // write time — sync merge resolves retire/un-retire by latest intent
  srs[key] = c;
  store.set("ats-srs", srs);
}
function dueCards() {
  const srs = getSrs();
  const now = Date.now();
  return Object.keys(srs).filter(k => srs[k].due <= now);
}
function totalCards() { return Object.keys(getSrs()).length; }

/* ---------- explicit buckets: 30d / 7d / 2d / 1d / never ---------- */
const NEVER_DUE = 4102444800000; // year 2100 — "don't repeat"
const BUCKETS = [
  { id: "strong", label: "30d", name: "30 days", days: 30, box: 5 },
  { id: "medium", label: "7d", name: "7 days", days: 7, box: 3 },
  { id: "weak", label: "2d", name: "2 days", days: 2, box: 1 },
  { id: "learning", label: "1d", name: "1 day", days: 0, box: 0 },
  { id: "never", label: "Retire", name: "Retire", days: null, box: 5 },
];
const LEGACY_BUCKETS = {
  know: { id: "strong", label: "30d", name: "30 days", days: 30, box: 5 },
  later: { id: "medium", label: "7d", name: "7 days", days: 7, box: 3 },
  repeat: { id: "learning", label: "1d", name: "1 day", days: 0, box: 0 },
};
function setBucket(key, b) {
  const srs = getSrs();
  const def = BUCKETS.find(x => x.id === b) || LEGACY_BUCKETS[b];
  if (!def) return;
  // 30d/7d/2d/1d were HIS interval guesses; they now read as ★ ✓ ≈ ✗ and the scheduler decides
  if (typeof SRS === "object" && SRS && typeof SRS.rate === "function") { SRS.rate(key, SRS.FROM_LEGACY[b] || b); return; }
  const canonicalId = def.id;
  const due = canonicalId === "never" ? NEVER_DUE : (b === "repeat" ? Date.now() + 10 * 60 * 1000 : Date.now() + def.days * DAY);
  const curItem = srs[key] || {};
  srs[key] = { box: def.box, due, b: canonicalId, reps: (curItem.reps || 0) + 1, u: Date.now() };
  store.set("ats-srs", srs);
}
/* ---------- ⊘ don't repeat ----------
   His ask, 2026-08-30: "give me the option where i can click dont repeat as
   well. there are words like Allah which really i dont need to repeat."
   The retire bucket already existed for the old word-card pages; this is the
   one-tap toggle the sentence lessons and the vocabulary burst use. Retiring
   sets box 5 and a year-2100 due date, so the word still counts as HELD — it is
   him claiming he knows it, not him deleting it. Un-retiring hands it straight
   back to the scheduler as due now, so it reappears in the next lesson. */
function isRetired(key) { return (getSrs()[key] || {}).b === "never"; }
function toggleRetire(key) {
  if (isRetired(key)) {
    const srs = getSrs();
    { const c = Object.assign({}, srs[key]); delete c.b; if (c.g === "retire") delete c.g; c.box = Math.max(1, (c.box || 0) - 1); c.due = Date.now(); c.u = Date.now(); srs[key] = c; }   // history (s, d, n, l) survives an un-retire
    store.set("ats-srs", srs);
    logEvent({ e: "unretire", key });
    return false;
  }
  setBucket(key, "never");
  logEvent({ e: "retire", key });
  return true;
}

/* ---------- Item Upvote / Downvote & Strength of Recall ----------
   Allows Reza to explicitly upvote (strong/mastered recall) or downvote (weak/struggling)
   sentences and vocabulary. Downvoting sets SRS bucket to "weak" (or increments weakness
   priority), while upvoting sets "strong". Persisted in ats-item-votes and synced to KV. */
function getItemVotes() {
  return store.get("ats-item-votes", {});
}

function getItemVote(key) {
  if (!key) return { vote: 0, score: 0 };
  const votes = getItemVotes();
  return votes[key] || { vote: 0, score: 0 };
}

function setItemVote(key, voteType, meta) {
  if (!key) return { vote: 0, score: 0 };
  const votes = getItemVotes();
  const cur = votes[key] || { vote: 0, score: 0 };

  /* Each tap moves a net score one step: 👎 = -1, 👍 = +1. Repeated taps stack
     (-1, -2, -3... = weaker, +1, +2... = more solid) and a tap the other way
     walks it back towards 0 (cleared). The score only orders items; it never
     touches the 1d/2d/7d/30d bucket, which is set by the rating circles alone. */
  if (voteType === "weak" || voteType === "down") {
    cur.score = (cur.score || 0) - 1;
  } else if (voteType === "strong" || voteType === "up") {
    cur.score = (cur.score || 0) + 1;
  } else if (voteType === "clear" || voteType === "reset") {
    cur.score = 0;
  }
  cur.vote = cur.score < 0 ? -1 : cur.score > 0 ? 1 : 0;
  cur.u = Date.now();
  if (meta) cur.meta = meta;
  votes[key] = cur;
  store.set("ats-item-votes", votes);

  logEvent({
    e: "item-vote",
    key,
    vote: cur.vote,
    score: cur.score,
    src: (meta && meta.src) || "vote",
    t: Date.now()
  });

  if (typeof autoSync === "function") autoSync();
  return cur;
}

/* Rating a word 30d/7d/Retire retires a stale "weak" thumb score; rating it 2d/1d retires a stale "solid" one. */
function syncVoteToBucket(key, bucket, meta) {
  const v = getItemVote(key);
  const promoted = bucket === "strong" || bucket === "medium" || bucket === "never";
  if ((promoted && v.vote === -1) || (!promoted && v.vote === 1)) setItemVote(key, "clear", meta);
}

/* categories (not mutually exclusive): every word is Quran and/or MSA */
function catsOf(key) {
  const sid = key.split(":")[0];
  if (sid === "qc" || sid === "qw" || sid === "gt") return ["quran"];
  if (sid.startsWith("fam-")) return ["quran", "msa"]; // Quranic roots used in MSA too
  return ["msa"]; // everyday clusters and story vocabulary
}

function bucketOf(key) {
  const e = getSrs()[key];
  if (!e) return "unmarked";
  if (e.b) return e.b;
  if (e.box >= 4) return "know";
  if (e.box >= 2) return "later";
  return "repeat";
}
/* Levenshtein, capped: returns cap+1 (default cap 1) once the distance exceeds cap. */
function editDist(a, b, cap) {
  cap = cap || 1;
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > cap) return cap + 1;
  const dp = Array.from({ length: m + 1 }, (_, i) => i);
  for (let j = 1; j <= n; j++) {
    let prev = dp[0]; dp[0] = j;
    for (let i = 1; i <= m; i++) { const tmp = dp[i]; dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = tmp; }
  }
  return Math.min(dp[m], cap + 1);
}
/* ---- how forgiving a SUGGESTION is allowed to be ----
     His report, 2026-08-30: "i typed shukka but it didnt get me the shaqqah
     option to chose, can this be improved further and have more of a autocorrect
     and easier typing feature?"

     Two separate faults, and the second one is the worse of the two:

       · شَقَّة ends in ة, which romanization writes as a bare "-a" — so even the
         CORRECT spelling "shaqqa" converted to شَقَّ and never matched شقة. Every
         ta-marbuta word in the lexicon was unreachable this way.
       · the emphatic letters have no English spelling at all. ط ص ض ظ sound like
         t s d dh to an English ear and the help text asks for capitals; ق and ك
         are both "k" to most people (which is exactly the shukka/shaqqa slip).

     So a suggestion — NOT a grade — is matched through an extra fold that treats
     those pairs as the same letter, and the probe is also tried with a ة on the
     end. This makes the chips generous on purpose: a chip is something he taps to
     accept, so a wrong one costs a glance, while a missing one costs the answer.
     writeMatchAr and friends are untouched — the marking stays strict. */
function sugFoldW(w) { return normalizeAr(String(w)).replace(/ة/g, "ه").replace(/[ؤئ]/g, "ء"); }
function sugFoldLoose(w) { return sugFoldW(w)
    .replace(/ط/g, "ت").replace(/ص/g, "س").replace(/ض/g, "د").replace(/ظ/g, "ذ")
    .replace(/ق/g, "ك").replace(/ث/g, "س").replace(/ز/g, "ذ").replace(/غ/g, "ع")
    /* and the long vowels, which romanization doubles ("sariir", "kitaab") and
       nobody actually types that way — سَرِير reached from "sarir", كِتَاب from
       "kitab". Word-initial ones stay: they carry the alif that starts ال. */
    .replace(/(?!^)[اوي]/g, "");
}

function sugScore(wn, probe) {
    if (!probe || probe.length < 2 || wn === probe) return null;
    // A completion is what he is actually doing — he stopped mid-word — so it
    // outranks every edit-distance correction (those start at 1.1). Scoring it
    // by half its remaining length used to bury the right long word: typing
    // الص offered إِلَى before الصَّالِحَاتِ.
    if (wn.startsWith(probe)) return 0.05 * (wn.length - probe.length);
    // ...and so is a word he typed the body of but not its ة: شق → شقه
    if (wn === probe + "ه") return 0.06;
    const wf = sugFoldLoose(wn), pf = sugFoldLoose(probe);
    if (wf === pf) return 0.15;                       // right word, English letters
    if (wf === pf + "ه") return 0.16;
    if (wf.startsWith(pf) && pf.length >= 2) return 0.25 + 0.05 * (wf.length - pf.length);
    // the floor is 2, not 3: Arabic roots are three letters and a stripped
    // probe is routinely two, which is how شق never reached شقة
    if (pf.length >= 2) {
      const d = editDist(wf, pf, 2);
      if (d <= (wf.length >= 5 ? 2 : 1)) return d + 0.1;
    }
    return null;
}

/* ---------- the fold every typed answer is compared through ----------
   Arabic writes things romanized typing simply cannot reach, and the site's own
   transliteration doesn't distinguish them either:
     · a final long ā may be written ى (عَلَى, حَتَّى, مُصَلَّى) where typing "aa" can only
       ever produce ا;
     · a hamza sits on a seat (ء ؤ ئ أ إ) the typist has no way to pick;
     · ة sounds like a plain "-a" (غُرْفَة typed "ghurfa");
     · the masculine plural carries a silent alif (قَالُوا typed "qaaluu").
   Every one of those was being marked WRONG on correctly-typed answers — 18% of
   the lexicon and 31% of Sentence Practice (measured 2026-08-30). So they are
   folded away on BOTH sides before any comparison.

   normalizeAr is deliberately left alone: it builds SRS card keys, and loosening
   it would silently merge cards and orphan his review history. */
const _TANWIN_RE = /[ًٌٍ\u0656\u0657\u065E\u06E2\u08F0-\u08F2]/;
function typedFold(s) {
  const str = String(s)
    .replace(/([^\u0627\u0649])\u0670(?![\u0627\u0649])/g, "$1ا") // Uthmani dagger alif stands for long ā
    .replace(/ى/g, "ا");                                          // final long ā: ى ≡ ا
  return normalizeAr(str)
    .replace(/[ءؤئ]/g, "ا")                          // hamza seats (normalizeAr already did أإآ)
    .replace(/ة/g, "ه")
    .replace(/وا(?= |$)/g, "و");                     // the plural's silent alif
}
/* Arabic answer match — forgiving. typedFold has already taken care of the
   spellings romanization can't reach; on top of that we forgive a written-out
   tanwin, a ة heard as "-a", and a single slip in longer words. Accepts either
   half of a "X / Y" pair. */
function arMatch(typed, target) {
  const t = normalizeAr(typed);
  if (!t) return false;
  const raws = [String(target), ...String(target).split("/")].map(r => r.trim()).filter(r => normalizeAr(r));
  if (raws.some(r => normalizeAr(r) === t)) return true;
  const tf0 = typedFold(typed), raw = String(typed).trim();
  return raws.some(r => {
    const cf = typedFold(r), nr = normalizeAr(r);
    let tf = tf0;
    // ة is the feminine marker he must produce, but romanized "-a" arrives as a
    // trailing fatha — count that as the ة it spells (the fold made ة into ه)
    if (/ة$/.test(nr) && !/ه$/.test(tf) && /[َاةه]$/.test(raw)) tf += "ه";
    if (/ة$/.test(nr) && /تن$/.test(tf) && _TANWIN_RE.test(r)) tf = tf.replace(/تن$/, "ه");
    if (/ة$/.test(nr) && /ت$/.test(tf) && /[َُِ]/.test(r)) tf = tf.replace(/ت$/, "ه");
    if (cf === tf || cf.replace(/ /g, "") === tf.replace(/ /g, "")) return true; // exact, or same but for spacing
    // tanwin target (شُكْرًا, هُدًى, غَالٍ جِدًّا): typed "shukran"/"jiddan" writes the n out
    if (_TANWIN_RE.test(r) && r.split(/\s+/).map(w =>
      _TANWIN_RE.test(w) ? typedFold(w).replace(/[اه]$/, "") + "ن" : typedFold(w)).join(" ") === tf) return true;
    return Math.max(cf.length, tf.length) >= 5 && editDist(cf, tf) <= 1; // one slip in a longer word
  });
}
/* Accept an Arabic answer that may have been typed in English letters. He often
   types romanized ("atakallam alhaqq") straight into the box; convert it and let
   the forgiving arMatch decide. Short vowels/shadda become tashkeel that normalizeAr
   strips anyway, so a doubled consonant (his shadda) collapses to one edit — inside
   arMatch's single-slip tolerance. Returns { ok, rom } so callers can flag rom-typed. */
function answerMatchAr(typed, targetAr) {
  if (!typed || !typed.trim()) return { ok: false, rom: false };
  if (arMatch(typed, targetAr)) return { ok: true, rom: false };
  let rom = false, conv = typed;
  if (/[A-Za-z]/.test(typed)) {
    const c = latinToArabic(typed);
    if (c && c !== typed) { conv = c; rom = true; if (arMatch(conv, targetAr)) return { ok: true, rom: true }; }
  }
  /* Everything here arrives through romanization — the answer boxes convert
     English letters as he types — and casual Latin simply has no ص/س, ط/ت, ظ/ذ,
     ح/ه or ع distinction. The site's own transliterations don't either ("khatib"
     for خَطِيب, "nazif" for نَظِيف). So fall through to the same sound-alike tier the
     drill and Story Write already grade on, flagged phon so callers can show the
     exact spelling rather than pretend it was letter-perfect.
     Only for a phrase or a word of 5+ letters, though: that fold is deliberately
     blunt, and on short words it stops telling words apart (مَعَ would pass for
     مَا, قَالُوا for قَالَ). Short words are graded strictly — they are also the ones
     he can actually be expected to spell. */
  const tgt = typedFold(targetAr);
  if (tgt.includes(" ") || tgt.length >= 5) {
    const w = writeMatchAr(conv, targetAr);
    if (w.ok) return { ok: true, rom, phon: true };
  }
  return { ok: false, rom: false };
}

/* Sentence-level fuzzy match (Sentence Practice). The conjugated verb is the thing
   being tested, and its person/tense lives in the first and last couple of letters
   (أكتب/نكتب, كتبت/كتبنا) — so the verb allows a slip only buried mid-word, never
   at the edges. The rest of the sentence is graded loosely: a spelling slip per
   word, a dropped/added ال, or joined/split words don't fail the sentence.
   Returns { ok, rom, fuzzy } — fuzzy means accepted but not letter-perfect. */
function sentenceMatchAr(typed, targetAr, verbForm) {
  if (!typed || !typed.trim()) return { ok: false, rom: false };
  const conv = /[A-Za-z]/.test(typed) ? latinToArabic(typed) : typed;
  const rom = conv !== typed;
  const fold = typedFold;
  const t = fold(conv), c = fold(targetAr);
  if (!t || !c) return { ok: false, rom };
  if (t === c) return { ok: true, rom };
  if (t.replace(/ /g, "") === c.replace(/ /g, "")) return { ok: true, rom, fuzzy: true };
  // the verb: exact, or one slip strictly inside (first/last 2 letters must stand)
  const innerSlip = (a, b) => {
    if (a === b) return true;
    if (Math.max(a.length, b.length) < 5 || editDist(a, b) !== 1) return false;
    const k = Math.min(a.length, b.length);
    let head = 0; while (head < k && a[head] === b[head]) head++;
    let tail = 0; while (tail < k && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail++;
    return head >= 2 && tail >= 2;
  };
  // a long vowel he didn't type is romanization, not the wrong conjugation
  // ("aqulu" for أَقُولُ). The edges still have to stand — person and tense live there.
  const longVowelSlip = (a, b) => {
    const [sh, lo] = a.length <= b.length ? [a, b] : [b, a];
    if (lo.length - sh.length !== 1) return false;
    for (let i = 1; i < lo.length - 1; i++) {
      if (/[اوي]/.test(lo[i]) && lo.slice(0, i) + lo.slice(i + 1) === sh) return true;
    }
    return false;
  };
  const tWords = t.split(" "), cWords = c.split(" ");
  const cVerb = fold(verbForm || cWords[0]);
  if (!innerSlip(tWords[0], cVerb) && !longVowelSlip(tWords[0], cVerb)) return { ok: false, rom };
  // the rest: loose per-word; if word counts differ, compare joined with scaled slack
  // strip a leading ال to forgive a missing/extra article — but never down to a
  // stub, so function words that just start ا-ل (إلى → الي) keep their body
  const stripAl = w => { const s = w.replace(/^ال/, ""); return s.length >= 2 ? s : w; };
  const LONGV = /[اويى]$/;
  const wordOk = (a, b) => {
    if (a === b) return true;
    const as = stripAl(a), bs = stripAl(b);
    if (as === bs) return true;
    // a single dropped/added trailing long vowel — case ending or إلى-vs-الي, not a different word
    const [sh, lo] = a.length < b.length ? [a, b] : [b, a];
    if (lo.length - sh.length === 1 && lo.startsWith(sh) && LONGV.test(lo)) return true;
    // two slips at 5+ letters: an untyped long vowel plus a ة is normal romanization, not ignorance
    const len = Math.max(as.length, bs.length);
    return len >= 4 && editDist(as, bs, 2) <= (len >= 5 ? 2 : 1);
  };
  const restT = tWords.slice(1), restC = cWords.slice(1);
  let ok;
  if (!restC.length) ok = !restT.length;
  else if (restT.length === restC.length) ok = restC.every((w, i) => wordOk(restT[i], w));
  else {
    const a = stripAl(restT.join("")), b = stripAl(restC.join(""));
    const slack = Math.max(1, Math.floor(b.length / 5));
    ok = restT.length > 0 && editDist(a, b, slack) <= slack;
  }
  return ok ? { ok: true, rom, fuzzy: true } : { ok: false, rom };
}

/* Story Write (dictation & translation): whole-sentence check with per-word
   feedback. Romanized typing can't distinguish the emphatic letters, so pairs
   that share one casual Latin letter are folded for grading (ص/س, ط/ت, ظ/ذ/ز,
   ض/د, ح/ه, ع/ا) — but a fold-only match is reported as "phon", not perfect,
   so the exact spelling can be shown and stays honest. Returns
   { ok, phon, hits, words, right, total }: hits[i] ∈ 'hit'|'phon'|'miss' per
   TARGET word (words[i]), ok = every word placed and none extra. */
function writeMatchAr(typed, targetAr) {
  const words = String(targetAr).split(/\s+/).filter(w => normalizeAr(w));
  const empty = { ok: false, phon: false, hits: words.map(() => "miss"), words, right: 0, total: words.length };
  if (!typed || !typed.trim()) return empty;
  const conv = /[A-Za-z]/.test(typed) ? latinToArabic(typed) : typed;
  const strict = s => normalizeAr(String(s));
  const fold = s => typedFold(s)
    .replace(/ح/g, "ه")
    .replace(/ص/g, "س").replace(/ط/g, "ت")
    .replace(/[ظذ]/g, "ز").replace(/ض/g, "د")
    .replace(/ع/g, "ا");
  const stripAl = w => { const s = w.replace(/^ال/, ""); return s.length >= 2 ? s : w; };
  // 2 = letter-perfect, 1 = right by sound (fold / dropped long vowel), 0 = miss
  const tier = (typedW, targetW) => {
    const st = strict(typedW), sc = strict(targetW);
    if (st === sc) return 2;
    // ة is the feminine marker he must actually produce — والد≠والدة, ابن≠ابنة.
    // Checked on the raw typed word: romanized "-a" arrives as a trailing fatha,
    // which counts (he said the a) and is graded as the ة it spells; a bare
    // consonant ending does not count.
    if (/ة$/.test(sc)) {
      const tanwinTun = /[ًٌٍ]/.test(String(targetW)) && /[تط][َُِ]?ن$/.test(String(typedW));
      if (!tanwinTun && !/[ةهَاۃ]$/.test(String(typedW))) return 0;
      if (tanwinTun) typedW = String(typedW).replace(/[تط][َُِ]?ن$/, "ة");
      else if (!/[ةه]$/.test(st)) typedW = String(typedW) + "ة";
    }
    const a = fold(typedW), b = fold(targetW);
    if (!a || !b) return 0;
    // a tanwin typed the way it sounds, with the n written out: "shukran" → شكرن
    if (/[ًٌٍ]/.test(String(targetW)) && b.replace(/[اه]$/, "") + "ن" === a) return 1;
    const as = stripAl(a), bs = stripAl(b);
    for (const [x, y] of [[a, b], [as, bs], [a, bs], [as, b]]) {
      if (x === y) return 1;
      // an untyped trailing long vowel ("fi" → ف vs في) is romanization, not a different word
      const [sh, lo] = x.length < y.length ? [x, y] : [y, x];
      if (lo.length - sh.length === 1 && lo.startsWith(sh) && /[اويى]$/.test(lo)) return 1;
      const len = Math.max(x.length, y.length);
      // a long vowel he didn't type ("halak" for حالك) is romanization, not a
      // different word — allowed at any length, because it explains itself
      if (Math.abs(x.length - y.length) === 1) {
        const [sv, lv] = x.length < y.length ? [x, y] : [y, x];
        for (let k = 0; k < lv.length; k++)
          if (/[اوي]/.test(lv[k]) && lv.slice(0, k) + lv.slice(k + 1) === sv) return 1;
      }
      // a plain slip needs 5+, not 4+: at four letters one substitution on top of
      // the sound-alike fold lands on a different word — عَلَيْهِ was grading as اللَّه.
      if (len >= 5 && editDist(x, y, 2) <= (len >= 6 ? 2 : 1)) return 1;
    }
    return 0;
  };
  const T = conv.split(/\s+/).filter(w => strict(w));
  const n = T.length, m = words.length;
  // order-preserving alignment maximizing match quality (sentences are short)
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    const tr = tier(T[i], words[j]);
    dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1], tr ? tr + dp[i + 1][j + 1] : 0);
  }
  const hits = new Array(m).fill("miss");
  let i = 0, j = 0;
  while (i < n && j < m) {
    const tr = tier(T[i], words[j]);
    if (tr && dp[i][j] === tr + dp[i + 1][j + 1]) { hits[j] = tr === 2 ? "hit" : "phon"; i++; j++; }
    else if (dp[i][j] === dp[i + 1][j]) i++;
    else j++;
  }
  let right = hits.filter(h => h !== "miss").length;
  let phon = hits.some(h => h === "phon");
  let ok = right === m && n === m;

  /* ---- THE WHOLE UTTERANCE, RUN TOGETHER ----
     His report, 2026-08-30, typing "bedroom": «غُرفَتُل نَوَم» for غُرْفَةُ نَوْمٍ —
     "dont you think i got it mostly right? … given that my writing isnt as much
     of my priority it probably needs to be easier for me to type and autocorrect."

     He did have it right. What defeated the word-by-word alignment is where the
     definite article LANDS: Arabic says ghurfatu n-nawm, so an English ear writes
     the ل onto the end of the previous word and every word after it is out of
     step. Marking that wrong is marking his ear correct and his spacing wrong,
     which is not the skill being tested — the site exists for understanding and
     speech, and he has said writing is not his priority.

     So when the word-by-word pass fails, the two sides are compared again as ONE
     run-together stream with the spaces and the article taken out. It is scored
     as "right by sound", never letter-perfect, and the exact spelling is still
     shown back to him. The budget scales with length (one slip per six letters)
     and the lengths must be close, so it forgives a boundary, not a guess. */
  if (!ok && m) {
    const stream = x => fold(normalizeAr(String(x))).replace(/\s+/g, "")
      .replace(/ال/g, "")                  // the article, wherever he attached it
      .replace(/(.)/g, "$1")            // a shadda he typed as a double letter
      .replace(/(?!^)[اوي]/g, "");         // long vowels romanization drops or adds
    const a = stream(conv), b = stream(targetAr);
    const len = Math.max(a.length, b.length);
    const cap = 1 + Math.floor(len / 6);
    if (a && b && Math.abs(a.length - b.length) <= cap && editDist(a, b, cap) <= cap) {
      hits.fill("phon"); right = m; phon = true; ok = true;
    }
  }
  return { ok, phon, hits, words, right, total: m };
}

/* ---------- marking an ENGLISH answer ----------
   His ask, 2026-08-30, looking at a meaning question: "in the test, why not give
   me the option to type in english word? here you have to take my word for it,
   not a proper test."

   Right — a self-graded recall question proves nothing, because the answer is on
   screen before he commits. So meaning questions take a typed English answer and
   mark it. The marking has to be generous about ENGLISH, though, because English
   is not what is being tested: a gloss in the data may read "flat, apartment" or
   "he searches / to look" or "sofa (armchair)", and any one of those is a right
   answer. So the target is split on its alternatives, both sides are stripped of
   articles, brackets, punctuation and plural -s, and a one-letter typo in a long
   answer is forgiven. What is NOT forgiven is a different word: "kitchen" for
   مَطْبَخ passes, "bedroom" does not. */
function enMatch(typed, target) {
  const stop = /\b(the|a|an|to|of|for|is|are|am|be|it|its|i|my|you|your|he|his|she|her|we|our|they|their|some|any)\b/g;
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(stop, " ")
    .replace(/\b(\w+?)s\b/g, "$1")          // plural -s, both sides
    .replace(/\s+/g, " ").trim();
  const t = norm(typed);
  if (!t) return false;
  const alts = String(target).split(/[\/;,·]|\bor\b/).map(norm).filter(Boolean);
  if (!alts.length) return false;
  return alts.some(a => {
    if (a === t) return true;
    // his answer inside the gloss, or the gloss inside his answer, on WORD
    // boundaries — "look" must not pass for "book"
    const aw = a.split(" "), tw = t.split(" ");
    // half the gloss's content words, all of them his own: "think" answers
    // "I think so", but "look" never answers "book"
    if (aw.length > 1 && tw.every(w => aw.includes(w)) && tw.length >= Math.ceil(aw.length / 2)) return true;
    if (tw.length > 1 && aw.every(w => tw.includes(w))) return true;
    return a.length >= 5 && editDist(a, t, 1) <= 1;   // one typo in a long answer
  });
}

/* ---------- MARKING WHAT HE SAID ----------
   2026-08-30, once the microphone was finally on the right device: "is there
   something you can do to improve the audio pickup? i say it but it doesnt quite
   get the right word."

   The pickup is as good as it is going to get — Chrome's ar-SA model is a cloud
   service and nothing on this page can retrain it. What CAN change is what
   counts as a match, and that had been wrong: spoken answers were being graded
   with writeMatchAr, which was built for TYPED input. The two fail in completely
   different ways.

     · typing goes wrong by ORTHOGRAPHY — a hamza seat, a ة, a long vowel he did
       not double. The letters are nearly right.
     · recognition goes wrong by WORD. It returns a real, correctly-spelled
       Arabic word that simply is not the one he said: a homophone, a near-rhyme,
       or the same root in another form. سَرِير comes back as سرر or سرار.

   So spoken answers get their own grader. It compares on the phonetic skeleton
   only — short vowels gone, the emphatics folded to their plain partners, long
   vowels dropped, ة/ت/ه as one letter — because that skeleton is what he
   actually produced with his mouth, and everything the recogniser adds on top is
   the recogniser's guess, not his pronunciation.

   For a SENTENCE it asks how much of it came through rather than demanding all
   of it: recognition drops small words constantly, and a sentence whose content
   words are all there was said correctly. The bar is 70%.

   Being generous here is the right trade and not a loose one: this only ever runs
   against ONE known target, never as a search, and when it says no he is asked
   rather than marked wrong. A false accept costs a card scheduled slightly early;
   a false reject costs him the belief that speaking works at all. */
function spokenFold(s) {
  return sugFoldLoose(String(s))
    .replace(/[ًٌٍَُِّْ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
function heardMatch(heard, target) {
  const H = spokenFold(heard), T = spokenFold(target);
  if (!H || !T) return false;
  if (H === T) return true;
  /* The definite article comes and goes in recognition — it hears السرير for
     سرير about as often as not, and neither is him saying the wrong word. */
  const bare = w => { const b = w.replace(/^ال/, ""); return b.length >= 2 ? b : w; };
  const hw = H.split(" ").filter(Boolean).map(bare);
  const tw = T.split(" ").filter(Boolean).map(bare);
  // does one spoken token stand for one target word?
  const hit = t => hw.some(h => h === t
    || (t.length >= 3 && h.length >= 3 && editDist(h, t, 1) <= 1)
    || (t.length >= 4 && (h.indexOf(t) >= 0 || t.indexOf(h) >= 0)));
  if (tw.length === 1) return hit(tw[0]);
  // a phrase: how much of it came through?
  const got = tw.filter(hit).length;
  return got / tw.length >= 0.7;
}

/* Render a writeMatchAr result word-by-word: green = letter-perfect, amber =
   right by sound (exact spelling shown so it stays honest), faded = missed.
   maskMisses hides the words he still has to produce (dictation), otherwise
   they are shown faded for comparison. Shared by story Write and the drill. */
function wordsHtml(m, maskMisses) {
  return m.words.map((w, i) =>
    m.hits[i] === "miss"
      ? (maskMisses ? '<span style="opacity:.45">···</span>' : `<span style="opacity:.55">${w}</span>`)
      : `<span style="color:${m.hits[i] === "hit" ? "var(--good,#16a34a)" : "var(--warn,#d97706)"}">${w}</span>`
  ).join(" ");
}

/* ears mode: he typed the SOUND of the word (its transliteration) instead of its meaning.
   Casual typing allowed: "qal" ~ qāla, "illa" ~ illā, "3ala" ~ ʿalā. */
function trMatch(typed, tr, ar) {
  if (!tr) return false;
  const norm = s => String(s).toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[ʿʾ'’`\-]/g, "")
    .replace(/7/g, "h").replace(/5/g, "kh").replace(/9/g, "q").replace(/6/g, "t").replace(/[23]/g, "")
    .replace(/[^a-z]/g, "")
    .replace(/(.)\1+/g, "$1");
  const vowel = ch => /[aiueo]/.test(ch);
  // the ONE differing char in an editDist<=1 pair must be a vowel (never mid-word: walid≠wahid; never trailing: rule below owns that)
  const vowelSlip = (a, b) => {
    if (a.length === b.length) {
      const d = []; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i);
      return d.length === 1 && vowel(a[d[0]]) && vowel(b[d[0]]);
    }
    const [s, l] = a.length < b.length ? [a, b] : [b, a];
    if (l.length - s.length !== 1) return false;
    for (let i = 0; i < s.length; i++) if (s[i] !== l[i]) return s.slice(i) === l.slice(i + 1) && vowel(l[i]);
    return false; // trailing-char case is handled (with the ة guard) below
  };
  const t = norm(typed);
  if (t.length < 2) return false;
  // ة is the feminine marker he must actually HEAR — walid≠walida, ibn≠ibna, jadd≠jadda
  const taMarbuta = /ة\s*$/.test(String(ar || ""));
  return String(tr).split("/").some(c => {
    c = norm(c);
    if (!c) return false;
    if (c === t) return true;
    // he may skip trailing short vowels ("qal" for qāla) — unless they ARE the word (ta marbuta)
    if (!taMarbuta && c.length > t.length && c.startsWith(t) && /^[aiueo]+$/.test(c.slice(t.length))) return true;
    // one vowel slip in longer words ("yaqol" ~ yaqūl)
    return Math.max(c.length, t.length) >= 5 && vowelSlip(c, t);
  });
}
/* accept a spoken transcript if it contains the target (or either half of a pair) */
/* ============================================================================
   SPEAKING INTO THE SITE — one shared dictation pipeline.

   Lifted out of speaking.html on 2026-08-30 so that lessons, tests and the
   vocabulary burst can all take a spoken answer: "is it possible to use audio
   input from me to repeat the words rather than writing it?" — which is a better
   fit for his goals than typing ever was, since he has said writing is not a
   priority and the whole point is the Qur'an by ear and speech in a mosque.

   The history in the comments below is real and hard-won; the three fixes marked
   FIX 1/2/3 are what "it wasnt working before, it needs to work" turned out to
   mean.
   ============================================================================ */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------- one shared dictation pipeline ----------
   His 2026-08-07 notes: rows stuck on "listening…", no retry, and "should i be
   able to hear back what i said". Root cause: every 🎤 spun up its own
   SpeechRecognition — the browser allows ONE, so competing rows hung forever.
   Now: one live recognition (starting a new one resets the old row), a 9s
   watchdog so nothing hangs, every 🎤 stays tappable for retries, and a
   best-effort MediaRecorder captures the take for "▶ hear yourself" (dropped
   automatically if this device's recognition can't share the mic). */
let _live = null;      // { rec, mediaRec, stream, watchdog, reset }
let _noHeard = 0;      // consecutive takes where nothing was heard at all
let _recFails = 0;     // consecutive empty takes while also recording

/* ---- WHY THE MICROPHONE KEPT NOT WORKING (2026-08-30) ----
   "it wasnt working before, it needs to work."

   The pipeline was recording his voice with MediaRecorder AT THE SAME TIME as
   SpeechRecognition was listening, so it could offer "▶ hear yourself".
   SpeechRecognition opens its own capture, and on Windows Chrome and Edge two
   simultaneous holds on the same microphone routinely make the recogniser fire
   `aborted` or hear silence. The code already knew this — it flipped recording
   off after two failures — but that is two wasted takes EVERY PAGE LOAD, which
   is exactly what "it doesn't work" feels like from the outside.

   So recording is now OFF unless he turns it on, and the choice is remembered.
   Recognition gets the microphone to itself, which is the job that matters. */
const OWN_VOICE_KEY = "ats-hear-yourself";
let _recOwnVoice = (() => { try { return !!store.get(OWN_VOICE_KEY, false); } catch (e) { return false; } })();
function setHearYourself(on) { _recOwnVoice = !!on; try { store.set(OWN_VOICE_KEY, !!on); } catch (e) {} }
function hearYourselfOn() { return _recOwnVoice; }
function stopDictation() {
  const L = _live;
  if (!L) return;
  _live = null;
  if (L.whisper) { L.finish("superseded"); return; }   // a Whisper take releases itself
  clearTimeout(L.watchdog);
  try { L.rec.onresult = L.rec.onerror = L.rec.onend = null; L.rec.abort(); } catch (e) {}
  try { if (L.mediaRec && L.mediaRec.state !== "inactive") { L.mediaRec.onstop = null; L.mediaRec.stop(); } } catch (e) {}
  try { if (L.stream) L.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
  if (L.reset) L.reset();
}
/* ---------- WHISPER (2026-09-04) ----------
   "can you improve arabic audio recognition?" — yes, by not asking the browser.
   Chrome's ar-SA recogniser produced 27 takes in two months, most of them
   "heard silence", and phones are worse. A take is now RECORDED (MediaRecorder,
   which never fought the recogniser for the mic because there is no recogniser
   running), ends itself after ~1.2 s of quiet once he has spoken (or on a second
   tap, or at 12 s), and goes to the worker's /transcribe, where Whisper on
   Workers AI transcribes it. The callback contract is unchanged, so every 🎤 on
   the site gets the better ear for free — and "▶ hear yourself" is free too,
   since the recording is the take. If there is no session or no signal, or the
   worker fails, the browser recogniser takes the next minute of takes. */
const WHISPER_KEY = "ats-whisper";           // "off" opts out; the browser recogniser is then used as before
let _whisperDownUntil = 0;
let _lastTake = "";                          // "whisper" | "browser" — which ear produced the last heard text
function lastTakeModel() { return _lastTake; }
function whisperOn() { try { return store.get(WHISPER_KEY, "on") !== "off"; } catch (e) { return true; } }
function whisperReady() {
  return whisperOn() && navigator.onLine && Date.now() >= _whisperDownUntil
    && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)
    && typeof getSession === "function" && !!getSession() && typeof wReq === "function";
}
function dictateWhisper(btn, idleLabel, cb, opts) {
  stopDictation(); stopSpeak();
  // a word is done after ~1.2 s of quiet; a sentence he is reading needs room to breathe (his 20:22 take came back as one word)
  const PAUSE = Math.max(800, Math.min(4000, (opts && opts.pause) || 1200));
  const LANG = (opts && opts.lang) === "en" ? "en" : "ar";   // an English answer ("what does it mean?") is transcribed as English
  const L = { whisper: true, btn, spoke: false, reset: () => { btn.textContent = idleLabel; } };
  _live = L;
  btn.textContent = "… getting the mic";
  const chunks = [];
  let finished = false, actx = null;
  L.finish = async why => {
    if (finished) return; finished = true;
    if (_live === L) _live = null;
    clearTimeout(L.watchdog); clearInterval(L.meter);
    try { if (L.mediaRec && L.mediaRec.state !== "inactive") await new Promise(r => { L.mediaRec.onstop = r; L.mediaRec.stop(); setTimeout(r, 800); }); } catch (e) {}
    try { if (L.stream) L.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    try { if (actx) actx.close(); } catch (e) {}
    if (why === "superseded") return;
    if (why === "denied") { L.reset(); cb(null, null, "mic blocked — allow it in the address bar", []); return; }
    if (!L.spoke || !chunks.length) {
      L.reset(); _noHeard++;
      if (typeof micTrouble === "function") setTimeout(micTrouble, 0);
      cb(null, null, "heard silence — tap 🎤 and speak straight away", []);
      return;
    }
    const blob = new Blob(chunks, { type: (L.mediaRec && L.mediaRec.mimeType) || "audio/webm" });
    let url = null; try { url = URL.createObjectURL(blob); } catch (e) {}
    btn.textContent = "… listening back";
    let j = null;
    try {
      const r = await wReq("/transcribe?lang=" + LANG, { method: "POST", headers: { "Content-Type": blob.type || "application/octet-stream" }, body: blob });
      if (r.status === 401 && typeof setSession === "function") setSession(null);
      j = r.ok ? await r.json() : null;
      if (!r.ok) throw new Error("http " + r.status);
    } catch (e) {
      _whisperDownUntil = Date.now() + 60000;   // the worker is unreachable — the browser recogniser gets the next minute
      L.reset();
      cb(null, url, "the good recogniser is out of reach — tap 🎤 again to use the phone's own", []);
      return;
    }
    L.reset();
    const text = j && j.text ? String(j.text).trim() : "";
    if (text) { _noHeard = 0; _recFails = 0; _lastTake = "whisper"; logEvent({ e: "whisper", ms: j.ms, bytes: j.bytes, model: j.model, lang: LANG, n: text.split(/\s+/).length }); cb(text, url, null, [text]); return; }
    _noHeard++;
    cb(null, url, "heard you but caught no words — tap 🎤 and say it once more", []);
  };
  const AC = window.AudioContext || window.webkitAudioContext;
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    if (_live !== L) { stream.getTracks().forEach(t => t.stop()); return; }
    L.stream = stream;
    try {
      L.mediaRec = new MediaRecorder(stream);
      L.mediaRec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      L.mediaRec.start(250);
    } catch (e) { L.finish("denied"); return; }
    btn.textContent = "🔴 speak now · tap to stop";
    const t0 = Date.now(); let lastVoice = 0;
    // end the take on quiet: ~1.2 s of silence after speech; 6 s of nothing at all; 12 s hard cap
    try {
      if (AC) {
        actx = new AC();
        const src = actx.createMediaStreamSource(stream), an = actx.createAnalyser();
        an.fftSize = 1024; src.connect(an);
        const buf = new Uint8Array(an.fftSize);
        L.meter = setInterval(() => {
          an.getByteTimeDomainData(buf);
          let peak = 0; for (let i = 0; i < buf.length; i++) { const v = Math.abs(buf[i] - 128) / 128; if (v > peak) peak = v; }
          const now = Date.now();
          if (peak > 0.05) { if (!L.spoke) btn.textContent = "🔴 got it — keep going, or tap to stop"; L.spoke = true; lastVoice = now; }
          if (L.spoke && now - lastVoice > PAUSE) L.finish("silence");
          else if (!L.spoke && now - t0 > 6000) L.finish("nothing");
        }, 100);
      } else { L.spoke = true; }   // no meter (old WebKit): the take is whatever he says before tapping or the cap
    } catch (e) { L.spoke = true; }
    L.watchdog = setTimeout(() => L.finish("cap"), 12000);
  }).catch(() => L.finish("denied"));
}
function dictate(btn, idleLabel, cb, opts) {
  // cb(heard|null, playbackUrl|null, errMsg|null, alts) — heard=null means no usable take
  // a second tap on a live Whisper take ends it and sends it
  if (_live && _live.whisper && _live.btn === btn) { _live.finish(_live.spoke ? "tap" : "nothing"); return; }
  if (whisperReady()) return dictateWhisper(btn, idleLabel, cb, opts);
  _lastTake = "browser";
  stopDictation(); stopSpeak();
  const rec = new SR();
  // interimResults ON (his 08-13 note: "i am saying it but doesnt get recorded
  // and keeps saying didnt get it"). Two reasons: he SEES the words appear as he
  // speaks, and — the actual bug — some engines emit interim text but never a
  // final result for ar-SA, so the take used to be thrown away as silence. The
  // last interim is now kept and used if no final arrives.
  /* FIX 2: ask for ALTERNATIVES. Arabic recognition is not confident, and its
     top guess is frequently a homophone of the right word while guess three is
     the word itself. Grading against only the first was throwing away correct
     answers. Every alternative is passed back and the grader may accept any. */
  rec.lang = (opts && opts.lang) === "en" ? "en-GB" : "ar-SA"; rec.interimResults = true; rec.maxAlternatives = 8;
  const L = { rec, interim: "", reset: () => { btn.textContent = idleLabel; } };
  _live = L;
  /* The recogniser does not start the instant the button is tapped — there is a
     short handshake first, and anything said during it is simply not heard. A
     short word spoken into that gap comes back as `no-speech`, i.e. "heard
     silence", which is what he reported. So the button says when it is actually
     ready, and only then. */
  btn.textContent = "… getting the mic";
  const chunks = [];
  let alts = [];
  const finish = (heard, errMsg) => {
    if (!heard && L.interim) { heard = L.interim; errMsg = null; }   // partial beats nothing
    if (_live !== L) return;                 // superseded by a newer dictation
    _live = null;
    clearTimeout(L.watchdog);
    // If recording rode along and the recognizer still heard nothing twice in a
    // row, this device won't share the mic — drop self-recording so dictation
    // gets it alone (his 08-11 note: "I press microphone but nothing records").
    if (heard) { _recFails = 0; _noHeard = 0; }
    else {
      _noHeard++;
      if (typeof micTrouble === "function") setTimeout(micTrouble, 0);
      if (L.mediaRec && ++_recFails >= 2 && _recOwnVoice) {
        _recOwnVoice = false;
        errMsg = "didn't catch that — tap 🎤 once more (▶ hear-yourself is now off so the mic can listen properly)";
      }
    }
    L.reset();
    try { rec.onend = null; rec.stop(); } catch (e) {}
    const done = url => cb(heard, url, errMsg, alts);
    try {
      if (L.mediaRec && L.mediaRec.state !== "inactive") {
        L.mediaRec.onstop = () => {
          let url = null;
          try { if (heard && chunks.length) url = URL.createObjectURL(new Blob(chunks, { type: L.mediaRec.mimeType || "audio/webm" })); } catch (e) {}
          try { L.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
          done(url);
        };
        L.mediaRec.stop();
        return;
      }
    } catch (e) {}
    try { if (L.stream) L.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    done(null);
  };
  rec.onresult = ev => {
    let final = "", interim = "";
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const r = ev.results[i];
      if (r.isFinal) {
        final += r[0].transcript;
        for (let a = 0; a < r.length; a++) if (r[a] && r[a].transcript) alts.push(r[a].transcript.trim());
      } else interim += r[0].transcript;
    }
    if (interim.trim()) { L.interim = interim.trim(); btn.textContent = "🔴 " + L.interim.slice(-22); }
    if (final.trim()) finish(final.trim(), null);
  };
  rec.onerror = ev => {
    if (ev.error === "aborted" && L.mediaRec) _recOwnVoice = false; // recording likely stole the mic here
    finish(null, ev.error === "not-allowed" ? "mic blocked — allow it in the address bar"
      : ev.error === "audio-capture" ? "no microphone found"
      : ev.error === "no-speech" ? "heard silence — wait for “speak now” before you start, or run the check below"
      : "didn't catch that — tap 🎤 to try again");
  };
  rec.onstart = () => { if (_live === L) btn.textContent = "🔴 speak now"; };
  rec.onend = () => finish(null, "didn't catch that — tap 🎤 to try again");
  // The watchdog must resolve the take itself: rec.stop() on a recognizer that
  // never started throws (swallowed) and leaves the row on "listening…" forever.
  /* FIX 3: 9 seconds cut him off part-way through anything longer than a few
     words, and a truncated take reads as "it didn't work". */
  L.watchdog = setTimeout(() => finish(null, "didn't catch that — tap 🎤 to try again"), 15000);
  const start = () => { try { rec.start(); } catch (e) { finish(null, "mic is busy — tap 🎤 to try again"); } };
  if (_recOwnVoice && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      if (_live !== L) { stream.getTracks().forEach(t => t.stop()); return; }
      try {
        L.stream = stream;
        L.mediaRec = new MediaRecorder(stream);
        L.mediaRec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        L.mediaRec.start();
      } catch (e) { L.mediaRec = null; }
      start();
    }).catch(() => { if (_live === L) start(); });
  } else start();
}

/* ---------- WHY IS THE MICROPHONE NOT WORKING ----------
   Round two, 2026-08-30. He still gets "heard silence", AND he has just recorded
   himself successfully with the Windows Voice Recorder — so the hardware, the
   driver and the Windows default input all work. That eliminates every
   device-level explanation and leaves the ones inside the browser.

   The decisive test is therefore not "is the microphone working" — he has already
   answered that — but "can this browser recognise ARABIC specifically". So phase
   3 repeats the listening test in ENGLISH. If English comes back and Arabic does
   not, the microphone is irrelevant: it is the ar-SA model, and the fixes are
   completely different (use Chrome, or switch on Windows' online speech
   recognition) from anything to do with input devices.

     phase 1  level meter, 4s, then everything released
     phase 2  recognition in Arabic, alone, 6s
     phase 3  recognition in English, alone, 5s — only if Arabic heard nothing

   The phases never overlap. The old test ran the meter and the recogniser at the
   same time, which is the conflict that broke dictation in the first place. */
function micBrowser() {
  const ua = navigator.userAgent;
  if (/Edg\//.test(ua)) return "edge";
  if (/OPR\//.test(ua)) return "opera";
  if (/Chrome\//.test(ua) && !/Edg\//.test(ua)) return "chrome";
  if (/Firefox\//.test(ua)) return "firefox";
  if (/Safari\//.test(ua)) return "safari";
  return "other";
}
/* one listening pass, with nothing else holding the microphone */
function micListen(lang, ms, onText, ctl) {
  return new Promise(resolve => {
    if (!SR) return resolve({ heard: "", err: "no-sr" });
    let rec = null, done = false, heard = "", err = "";
    const fin = () => {
      if (done) return; done = true;
      try { if (rec) { rec.onresult = rec.onerror = rec.onend = null; rec.abort(); } } catch (e) {}
      resolve({ heard: heard.trim(), err });
    };
    if (ctl) ctl.stop = fin;   // optional: the caller may end the take early (he finished speaking)
    try {
      rec = new SR();
      rec.lang = lang; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 3;
      rec.onresult = ev => {
        let txt = "";
        for (let i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
        heard = txt;
        if (onText) onText(txt.trim());
      };
      rec.onerror = ev => { err = ev.error; if (ev.error !== "no-speech") fin(); };
      rec.start();
    } catch (e) { err = "start-failed"; return fin(); }
    setTimeout(fin, ms);
  });
}

/* ---------- WHICH OF HIS SIX MICROPHONES IS HE ACTUALLY TALKING INTO ----------
   2026-08-30, verdict B on Chrome: the browser opened a microphone and peaked at
   1%, while Windows Voice Recorder records him perfectly. His machine offers six
   inputs — an HP dock headset, the Intel array, a Jabra Evolve2, a Logitech
   BRIO, plus the Default and Communications aliases, and Windows' default is the
   Jabra.

   The trap is that CHROME KEEPS ITS OWN microphone choice, per site, entirely
   separate from the Windows default. So Chrome can sit on a dock headset that is
   unplugged, or a headset whose boom arm is up (the Evolve2 mutes itself that
   way), and hear nothing at all while every Windows app is happily using
   something else. No amount of changing the Windows default fixes that.

   Guessing between six devices is hopeless, so this opens each one in turn and
   measures it. Two and a half seconds each, one at a time, never overlapping.
   Whatever lights up is the device he is talking into — and then he sets that
   one in Chrome's own dropdown, which is the only thing that will actually move
   speech recognition, because SpeechRecognition offers no way to pick a device
   from code. This test cannot fix it for him; it can tell him exactly what to
   pick, which is the next best thing and much better than a list of guesses. */
async function micSweep(host) {
  if (!host) return;
  const bar = (pct, on) => `<span style="display:inline-block;width:120px;height:9px;background:var(--border);border-radius:99px;overflow:hidden;vertical-align:middle">
      <i style="display:block;height:100%;width:${Math.min(100, pct)}%;background:${on ? "var(--accent)" : "var(--muted)"}"></i></span>`;

  let devices = [];
  try {
    await navigator.mediaDevices.getUserMedia({ audio: true }).then(s => s.getTracks().forEach(t => t.stop()));
    devices = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === "audioinput");
  } catch (e) {
    host.innerHTML = `<p style="font-size:14px">The browser would not open a microphone at all — allow it from the 🎤 icon in the address bar first.</p>`;
    return;
  }
  if (!devices.length) { host.innerHTML = `<p style="font-size:14px">No inputs found.</p>`; return; }

  const rows = devices.map(d => ({ id: d.deviceId, name: d.label || "(unnamed input)", peak: 0, done: false }));
  const paint = (i) => {
    host.innerHTML = `<p style="margin:0 0 8px;font-size:14px"><b>Keep talking, out loud, until this finishes.</b>
      Testing each input for two and a half seconds — ${i + 1} of ${rows.length}.</p>` +
      rows.map((r, k) => `<div style="display:flex;gap:10px;align-items:center;padding:3px 0;font-size:13px">
        ${bar(Math.round(r.peak * 220), r.peak >= 0.05)}
        <span style="flex:1${k === i ? ";font-weight:700" : ""}">${r.name}</span>
        <span style="color:var(--muted);min-width:44px;text-align:right">${r.done ? Math.round(r.peak * 100) + "%" : (k === i ? "…" : "")}</span>
      </div>`).join("");
  };
  paint(0);

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    let stream = null, ctx = null, raf = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: { exact: r.id } } });
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser(); an.fftSize = 512;
      src.connect(an);
      const buf = new Uint8Array(an.fftSize);
      const tick = () => {
        an.getByteTimeDomainData(buf);
        let peak = 0;
        for (let j = 0; j < buf.length; j++) peak = Math.max(peak, Math.abs(buf[j] - 128) / 128);
        r.peak = Math.max(r.peak, peak);
        paint(i);
        raf = requestAnimationFrame(tick);
      };
      tick();
      await new Promise(res => setTimeout(res, 2500));
    } catch (e) { /* a device that refuses to open just scores zero */ }
    if (raf) cancelAnimationFrame(raf);
    try { if (stream) stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    try { if (ctx) await ctx.close(); } catch (e) {}
    r.done = true;
    paint(Math.min(i + 1, rows.length - 1));
    await new Promise(res => setTimeout(res, 200));
  }

  const live = rows.filter(r => r.peak >= 0.05).sort((x, y) => y.peak - x.peak);
  const dead = rows.filter(r => r.peak < 0.05);
  const best = live[0];
  const chrome = /Chrome\//.test(navigator.userAgent) && !/Edg\//.test(navigator.userAgent);
  let verdict;
  if (!live.length) {
    verdict = `<b style="color:var(--red)">None of them heard you.</b> Every input the browser can open is silent, while
      Windows records fine — so something is muting the microphone for the BROWSER only. On a Jabra Evolve2 the boom arm
      being up is a hardware mute; check that first. Then Windows Settings → Privacy &amp; security → Microphone →
      <i>Let apps access your microphone</i> and <i>Let desktop apps access your microphone</i>, both on.`;
  } else {
    verdict = `<b style="color:var(--accent)">Your voice is on: ${best.name}</b> (peak ${Math.round(best.peak * 100)}%).
      ${dead.length ? `Silent: ${dead.map(d => d.name).join(", ")}.` : ""}
      <br><br><b>Now point ${chrome ? "Chrome" : "the browser"} at it.</b> Chrome keeps its OWN microphone choice, separate
      from the Windows default — which is why Windows can be perfectly happy while this page hears 1%.
      <br>Click the <b>🎤 or 🔒 icon at the left of the address bar</b> → <b>Microphone</b> → choose
      <b>${best.name}</b> → then reload this page.
      <br>If it is not offered there: paste <code>chrome://settings/content/microphone</code> into a new tab and set it
      at the top.`;
  }
  host.innerHTML = `<div style="font-size:14px;line-height:1.7">${verdict}</div>
    <div style="margin-top:8px">${rows.map(r => `<div style="display:flex;gap:10px;align-items:center;padding:2px 0;font-size:13px">
        ${bar(Math.round(r.peak * 220), r.peak >= 0.05)}
        <span style="flex:1">${r.name}</span>
        <span style="color:var(--muted);min-width:44px;text-align:right">${Math.round(r.peak * 100)}%</span></div>`).join("")}</div>
    <div class="row" style="justify-content:flex-start;margin-top:10px">
      <button class="small" id="msAgain">test them again</button></div>`;
  const again = document.getElementById("msAgain");
  if (again) again.onclick = () => micSweep(host);
  logEvent({ e: "micsweep", n: rows.length, live: live.length,
             best: best ? best.name.slice(0, 60) : "", peak: best ? Math.round(best.peak * 100) : 0 });
  try { if (typeof autoSync === "function") autoSync(); } catch (e) {}
}

async function micDiagnose(host) {
  if (!host) return;
  const say = html => { host.innerHTML = html; };
  const res = { peak: 0, err: "", ar: "", en: "", devices: [], browser: micBrowser() };

  /* ---- phase 1: is any audio reaching the browser at all? ---- */
  say(`<p style="margin:0 0 6px;font-size:14px"><b>1 of 3 — say anything at all, for four seconds.</b></p>
       <div style="height:10px;background:var(--border);border-radius:99px;overflow:hidden">
         <i id="mdBar" style="display:block;height:100%;width:0;background:var(--accent)"></i></div>`);
  let stream = null, ctx = null, raf = null;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      res.devices = list.filter(d => d.kind === "audioinput").map(d => d.label || "(unnamed)");
    } catch (e) {}
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser(); an.fftSize = 512;
    src.connect(an);
    const buf = new Uint8Array(an.fftSize);
    const bar = document.getElementById("mdBar");
    const tick = () => {
      an.getByteTimeDomainData(buf);
      let peak = 0;
      for (let i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i] - 128) / 128);
      res.peak = Math.max(res.peak, peak);
      if (bar) bar.style.width = Math.min(100, Math.round(peak * 220)) + "%";
      raf = requestAnimationFrame(tick);
    };
    tick();
    await new Promise(r => setTimeout(r, 4000));
  } catch (e) { res.err = (e && e.name) || "mic-denied"; }
  if (raf) cancelAnimationFrame(raf);
  try { if (stream) stream.getTracks().forEach(t => t.stop()); } catch (e) {}
  try { if (ctx) await ctx.close(); } catch (e) {}
  await new Promise(r => setTimeout(r, 400));
  const micOk = res.peak >= 0.05;

  /* ---- phase 2: Arabic, alone ---- */
  if (SR && !res.err) {
    say(`<p style="margin:0 0 6px;font-size:14px"><b>2 of 3 — now say one Arabic word.</b>
         Wait for this line to change, then speak.</p>
         <div id="mdHeard" class="arabic" dir="rtl" style="font-size:20px;min-height:28px;color:var(--accent)">listening…</div>`);
    const r2 = await micListen("ar-SA", 6000, t => {
      const h = document.getElementById("mdHeard"); if (h) h.textContent = t;
    });
    res.ar = r2.heard; if (r2.err && r2.err !== "no-speech") res.err = r2.err;
  }

  /* ---- phase 3: English, alone — the discriminator ---- */
  if (SR && !res.err && !res.ar) {
    say(`<p style="margin:0 0 6px;font-size:14px"><b>3 of 3 — now say something in ENGLISH.</b>
         "hello hello hello" is fine. This separates your microphone from Arabic recognition.</p>
         <div id="mdHeard2" style="font-size:18px;min-height:26px;color:var(--accent)">listening…</div>`);
    const r3 = await micListen("en-US", 5000, t => {
      const h = document.getElementById("mdHeard2"); if (h) h.textContent = t;
    });
    res.en = r3.heard;
  }

  /* ---- the verdict ---- */
  const devList = res.devices.length
    ? `<p style="font-size:12.5px;color:var(--muted);margin:8px 0 0">Inputs seen: ${res.devices.map(d => `<code>${d}</code>`).join(", ")}</p>` : "";
  const winSpeech = `<b>Windows:</b> Settings → Privacy &amp; security → <b>Speech</b> → turn <b>Online speech recognition ON</b>.
    Browser speech needs it, and Voice Recorder does not — which is exactly why recording can work while this does not.`;
  let msg;
  if (res.err === "NotAllowedError" || res.err === "not-allowed" || res.err === "SecurityError") {
    msg = `<b style="color:var(--red)">A — the browser is blocking the microphone.</b>
      Click the 🔒 or 🎤 icon at the left of the address bar → Microphone → Allow, then reload.`;
  } else if (res.err === "NotFoundError" || res.err === "audio-capture") {
    msg = `<b style="color:var(--red)">A — no microphone found by the browser</b>, even though Windows has one.
      Close anything else using the mic (Teams, Zoom) and reload.`;
  } else if (res.err === "network") {
    msg = `<b style="color:var(--red)">The speech service could not be reached.</b> Browser speech recognition is a
      CLOUD service — it needs the internet, and a work VPN or firewall can block it while everything else works.`;
  } else if (!micOk) {
    /* This is where he landed. Listing six devices and telling him to guess is
       not an answer — the sweep opens each one and measures it. */
    msg = `<b style="color:var(--red)">B — the browser opened a microphone but heard almost nothing</b>
      (peak ${Math.round(res.peak * 100)}%), even though Windows records fine. The browser is on a different input from
      the one Windows uses — and ${res.browser === "chrome" ? "Chrome keeps its own microphone choice, per site, separate from the Windows default"
      : "the browser keeps its own microphone choice, separate from the Windows default"}, so changing Windows will not fix it.
      <br><br><b>Find out which one your voice is actually on:</b>`;
    setTimeout(() => {
      const slot = document.getElementById("mdSweep");
      if (slot) document.getElementById("mdSweepBtn").onclick = () => micSweep(slot);
    }, 0);
  } else if (res.ar) {
    msg = `<b style="color:var(--accent)">✓ Working.</b> Mic peaked at ${Math.round(res.peak * 100)}% and Arabic came
      back as <span class="arabic" dir="rtl">${res.ar}</span>. If a drill still misses, wait for "🔴 speak now"
      before you start.`;
  } else if (res.en) {
    msg = `<b style="color:var(--amber,#d97706)">C — your microphone is fine and English recognition works,
      but this browser returned nothing for Arabic.</b> It heard you say "${res.en}". So this is not your mic and
      not your setup — it is the <b>ar-SA</b> model in ${res.browser === "edge" ? "Edge" : "this browser"}.
      ${res.browser === "edge" ? `<br><br><b>Edge is the likely culprit</b> — its Arabic recognition is far less
      reliable than Chrome's. Open the site in <b>Google Chrome</b> and try again; that is usually the whole fix.`
      : `<br><br>Try <b>Google Chrome</b>, which has the most complete Arabic support.`}
      <br><br>${winSpeech}`;
  } else {
    msg = `<b style="color:var(--amber,#d97706)">C — audio is reaching the browser</b> (peak ${Math.round(res.peak * 100)}%)
      <b style="color:var(--amber,#d97706)">but no speech came back in either language.</b> Your hardware is fine —
      Voice Recorder proved that — so the recognition service itself is not running. Two causes, in order of likelihood:
      <br><br>${winSpeech}
      <br><br><b>Then the browser:</b> ${res.browser === "edge" ? "Edge's speech recognition is the weaker one. Try <b>Google Chrome</b>." : "try <b>Google Chrome</b>, which has the most complete Arabic support."}`;
  }
  const note = `<p style="font-size:13px;color:var(--muted);margin:12px 0 0">
    Either way, <b>you are not blocked</b>: tap 🎤 and choose <b>“I said it — mark it myself”</b>. Saying it out loud is
    the skill; the recogniser was only ever the thing that could check it for you.</p>`;
  const sweepUi = !micOk && !res.err
    ? `<div class="row" style="justify-content:flex-start;margin-top:8px">
         <button class="small" id="mdSweepBtn">🎚 test each microphone</button></div><div id="mdSweep"></div>` : "";
  say(`<div style="font-size:14px;line-height:1.7">${msg}</div>${sweepUi}${note}${devList}
       <div class="row" style="justify-content:flex-start;margin-top:10px">
         <button class="small" id="mdAgain">run it again</button></div>`);
  const again = document.getElementById("mdAgain");
  if (again) again.onclick = () => micDiagnose(host);
  logEvent({ e: "mictest", peak: Math.round(res.peak * 100) / 100, ar: res.ar ? 1 : 0, en: res.en ? 1 : 0,
             err: res.err || "", browser: res.browser, ua: navigator.userAgent.slice(0, 120) });
  try { if (typeof autoSync === "function") autoSync(); } catch (e) {}
}

function speakMatch(heard, target) {
  const h = normalizeAr(heard);
  if (!h) return false;
  if (arMatch(heard, target)) return true;
  const hw = new Set(h.split(" "));
  return target.split("/").some(p => {
    const tw = normalizeAr(p).split(" ").filter(Boolean);
    return tw.length && tw.every(w => hw.has(w));
  });
}

function seedCards(keys) {
  // add new words to the deck at box 1 (due tomorrow) without per-card grading
  const srs = getSrs();
  let added = 0;
  keys.forEach(k => {
    if (!srs[k]) { srs[k] = { box: 1, due: Date.now() + DAY, u: Date.now() }; added++; }   // stamped: a real verdict elsewhere beats this seed on merge
  });
  store.set("ats-srs", srs);
  return added;
}

/* ---------- milestones ----------
   A word is "learnt" when you marked it know / don't-repeat, or it has
   climbed to box 2+ by being answered correctly over time. */
function isLearnt(key) {
  const e = getSrs()[key];
  return !!e && (e.b === "know" || e.b === "never" || e.box >= 2);
}

const QURAN_TOKENS = 77430; // total words in the Quran

async function computeMilestones() {
  const [core, everyday, prompts, phraseGroups] = await Promise.all([
    fetch("data/quran-core.json").then(r => r.json()).then(d => d.words),
    fetch("data/everyday.json").then(r => r.json()).then(d => d.groups),
    fetch("data/prompts.json").then(r => r.json()).then(d => d.prompts),
    fetch("data/phrases.json").then(r => r.json()).then(d => d.groups).catch(() => []),
  ]);

  const coreLearnt = core.map((w, i) => isLearnt(`qc:${i}`));
  const coreLearntN = coreLearnt.filter(Boolean).length;
  const coverage = Math.round(core.reduce((a, w, i) => a + (coreLearnt[i] ? w.n : 0), 0) / QURAN_TOKENS * 100);
  const covTop = n => Math.round(core.slice(0, n).reduce((a, w) => a + w.n, 0) / QURAN_TOKENS * 100);
  const famFilled = FAMILY_LIST.filter(f => stepsDone("fam-" + f.id).fill).length;
  const surahTested = id => stepsDone("q-" + id).test ? 1 : 0;
  const protTested = surahTested("ikhlas") + surahTested("falaq") + surahTested("nas");
  const allSurahsTested = QURAN_SURAHS.filter(s => stepsDone("q-" + s.id).test).length;
  const coldListened = QURAN_SURAHS.filter(s => stepsDone("q-" + s.id).listen).length;

  const quran = [
    { title: "Al-Fatiha, word by word", why: "You understand every word of every rak'ah you pray — 17+ times a day.",
      have: surahTested("fatiha"), need: 1, unit: "test", link: "quran.html?s=fatiha" },
    { title: "Top 20 Quran words learnt", why: `You'll recognize ≈${covTop(20)}% of all Quranic words — familiar faces everywhere (recognition first; the surah tests measure real understanding).`,
      have: Math.min(coreLearntN, 20), need: 20, unit: "words", link: "vocab.html?sheet=1", test: "top20" },
    { title: "The protection surahs", why: "Al-Ikhlas, Al-Falaq, An-Nas — understood as recited, morning and evening.",
      have: protTested, need: 3, unit: "tests", link: "quran.html" },
    { title: "Top 40 Quran words learnt", why: `≈${covTop(40)}% of all Quranic text recognizable on hearing.`,
      have: Math.min(coreLearntN, 40), need: 40, unit: "words", link: "vocab.html?sheet=1", test: "top40" },
    { title: "3 surahs certified by ear", why: "The cold-listen test: real recitation, no text, you pick each verse's meaning — the goal itself, measured honestly.",
      have: Math.min(coldListened, 3), need: 3, unit: "tests", link: "quran.html" },
    { title: `All ${QURAN_SURAHS.length} surahs tested`, why: "Everything you commonly hear recited — understood word by word.",
      have: allSurahsTested, need: QURAN_SURAHS.length, unit: "tests", link: "quran.html" },
    { title: "Full core + all root families", why: `All 60 core words (≈${covTop(60)}% of the Quran) plus 15 roots and their derived forms.`,
      have: coreLearntN + famFilled, need: 60 + FAMILY_LIST.length, unit: "words", link: "vocab.html", test: "core60" },
  ];

  const evLearnt = g => everyday.find(x => x.id === g).members.filter((m, i) => isLearnt(`ev-${g}:${i}`)).length;
  const evTotalLearnt = everyday.reduce((a, g) => a + g.members.filter((m, i) => isLearnt(`ev-${g.id}:${i}`)).length, 0);
  const evTotal = everyday.reduce((a, g) => a + g.members.length, 0);
  const openerHave = evLearnt("greetings") + evLearnt("questions") + evLearnt("glue");
  const umrahHave = UMRAH_GROUPS.reduce((a, g) => a + evLearnt(g), 0);
  const umrahTotal = UMRAH_GROUPS.reduce((a, g) => a + everyday.find(x => x.id === g).members.length, 0);
  const s1Steps = STEPS.filter(st => stepsDone("story-01")[st.key]).length;
  const s1Words = Array.from({ length: 35 }, (x, i) => isLearnt(`story-01:${i}`)).filter(Boolean).length;
  const storiesComplete = STORY_LIST.filter(s => !s.locked && STEPS.every(st => stepsDone(s.id)[st.key])).length;
  const storyLearnt = STORY_LIST.filter(s => !s.locked).reduce((a, s) =>
    a + Object.keys(getSrs()).filter(k => k.startsWith(s.id + ":") && isLearnt(k)).length, 0);
  const msaLearnt = evTotalLearnt + storyLearnt;
  const storyTotal = STORY_LIST.filter(s => !s.locked).reduce((a, s) => a + (s.words || 0), 0);
  // conversational coverage: share of the site's conversation core (everyday + story vocab) learnt
  const convPct = Math.round(msaLearnt / (evTotal + storyTotal) * 100);
  const promptsReady = prompts.filter(p => p.keys.every(k => isLearnt(k))).length;

  const phTotal = phraseGroups.reduce((a, g) => a + g.members.length, 0);
  const phLearnt = phraseGroups.reduce((a, g) => a + g.members.filter((m, i) => isLearnt(`ph-${g.id}:${i}`)).length, 0);
  const msa = [
    { title: `The conversation deck — ${phTotal} phrases`, why: "The minimum set of whole sentences that, memorised, carries a basic conversation: every question with its answer pattern, plus the repair phrases that keep you IN the exchange.",
      have: phLearnt, need: phTotal, unit: "phrases", link: "vocab.html?view=phrases", test: "phrases" },
    { title: "Conversation opener kit", why: "Greetings, question words and glue words — you can start, ask, and connect.",
      have: openerHave, need: 27, unit: "words", link: "vocab.html?ev=greetings", test: "opener" },
    { title: "Umrah-ready kit", why: `Directions, the Haram, shopping, medical, taxi, asking for help — ${umrahTotal} words to live your whole trip in Arabic.`,
      have: umrahHave, need: umrahTotal, unit: "words", link: "vocab.html?view=everyday", test: "umrah" },
    { title: "Masjid ears", why: "The imam's instructions and khutbah stock phrases — understand what's said around you in the masjid every week.",
      have: MASJID_GROUPS.reduce((a, g) => a + evLearnt(g), 0), need: MASJID_GROUPS.reduce((a, g) => a + everyday.find(x => x.id === g).members.length, 0),
      unit: "words", link: "vocab.html?ev=masjid", test: "masjid" },
    { title: "First story mastered", why: "My Day: all six skills done and its vocabulary learnt — you can retell a full narrative.",
      have: s1Steps + s1Words, need: 6 + 35, unit: "steps+words", link: "story.html?id=story-01" },
    { title: "20 speaking prompts ready", why: "Twenty real sentences — including the Umrah scenarios — you can produce on demand.",
      have: promptsReady, need: 20, unit: "prompts", link: "speaking.html" },
    { title: "Survival vocabulary complete", why: `All ${evTotal} everyday words across the ${everyday.length} clusters — shops, food, time, people, the whole journey.`,
      have: evTotalLearnt, need: evTotal, unit: "words", link: "vocab.html", test: "survival" },
    { title: `All ${STORY_LIST.filter(s => !s.locked).length} stories + 150 MSA words`, why: "Comfortable with connected everyday narrative and dialogue — ready for level 2.",
      have: storiesComplete + Math.min(msaLearnt, 150), need: STORY_LIST.filter(s => !s.locked).length + 150, unit: "stories+words", link: "stories.html" },
  ];

  const totalLearnt = Object.keys(getSrs()).filter(isLearnt).length;

  /* ---- the long view: HONEST staged goals ----
     Recognizing X% of words is a leading indicator, not comprehension; surah
     tests measure real understanding. 300 words = transactional exchanges,
     NOT free conversation (that's ~2,000+ words plus real listening/speaking
     hours — Arabic is one of the hardest languages for English speakers, and
     these stages say so instead of pretending otherwise). */
  const famLearnt = Object.keys(getSrs()).filter(k => k.startsWith("fam-") && isLearnt(k)).length;
  const quranLemmas = coreLearntN + famLearnt;
  const grammarDone = ["inna", "alladhina", "idafa", "pronouns", "tenses", "negation", "connectors", "prep-pron", "verbears"]
    .filter(g => stepsDone("gr-" + g).test).length;
  const log = store.get("ats-log", []);
  const spokenAttempts = log.filter(x => ["speak", "speak-self", "qspeak", "vspeak", "vspeak-self", "prompt"].includes(x.e)).length;
  const listenClicks = log.filter(x => x.e === "listen-click").length;

  const goalStages = {
    quran: [
      { title: "Your salah, fully understood", detail: "the 7 salah surahs tested + top 60 core words — every word you recite daily (a fixed bar: new lessons never move it)",
        have: SALAH_SURAH_IDS.filter(id => stepsDone("q-" + id).test).length * 10 + coreLearntN, need: SALAH_SURAH_IDS.length * 10 + 60 },
      { title: "Follow familiar passages", detail: "≈300 lemmas ≈ 7 of every 10 words in a typical surah recognized — you can follow recitation of passages you've studied",
        have: quranLemmas, need: 300 },
      { title: "Follow most recitation", detail: "≈800 lemmas + the grammar patterns ≈ 9 of 10 words — unfamiliar surahs become followable (plus regular recitation listening)",
        have: quranLemmas + grammarDone * 5, need: 800 + 40 },
    ],
    conv: [
      { title: "Umrah-transactional Arabic", detail: "the full everyday core (incl. Umrah & masjid clusters) + 20 spoken prompts — you handle set scenarios: taxi, shop, pharmacy, asking help",
        have: evTotalLearnt + promptsReady, need: evTotal + 20 },
      { title: "Basic conversation (≈A2)", detail: "≈1,000 words + steady speaking practice — simple exchanges on familiar topics beyond scripts",
        have: msaLearnt, need: 1000 },
      { title: "Free conversation (B1+)", detail: "≈2,500 words + ~150 hours of real listening & speaking — understanding conversation happening around you; the honest long game",
        have: msaLearnt, need: 2500 },
    ],
    spokenAttempts, listenClicks,
  };

  /* ---- verified achievements: history of what the tests have PROVEN ---- */
  const TEST_TITLES = {
    top20: "Top 20 Quran words", top40: "Top 40 Quran words", core60: "Full Quran core (60)",
    opener: "Conversation opener kit", umrah: "Umrah-ready kit", masjid: "Masjid ears", survival: "Survival vocabulary",
  };
  const groupName = id => {
    const clean = (id || "").replace(/^(fam-|ev-)/, "");
    return (FAMILY_LIST.find(f => f.id === clean) || EVERYDAY_LIST.find(g => g.id === clean) || { root: clean, title: clean }).root
      || (EVERYDAY_LIST.find(g => g.id === clean) || {}).title || clean;
  };
  const surahName = id => (QURAN_SURAHS.find(s => s.id === id) || { name: id }).name;
  const history = [];
  log.forEach(x => {
    if (x.e === "mstest" && x.pass) history.push({ t: x.t, label: `${x.mode === "official" ? "🏅 Certified" : "📝 Mock passed"}: ${TEST_TITLES[x.ms] || x.ms} — ${x.score}/${x.total}` });
    if (x.e === "qtest-done") history.push({ t: x.t, label: `📖 Surah ${surahName(x.surah)} word-meanings test — ${x.score}/${x.total}` });
    if (x.e === "qlisten-test" && x.score !== undefined) history.push({ t: x.t, label: `${x.pass ? "🎧 Certified by ear" : "🎧 Cold listen attempt"}: Surah ${surahName(x.surah)} — ${x.score}/${x.total}` });
    if (x.e === "drill-done") history.push({ t: x.t, label: `⚡ Drilled ${groupName(x.fam)} — ${x.score}/${x.total} in ${x.secs}s` });
    if (x.e === "gtest-done" && x.score === x.total) history.push({ t: x.t, label: `🧩 Grammar pattern "${x.g}" — ${x.score}/${x.total}` });
  });
  history.sort((a, b) => b.t - a.t);

  /* sentences PROVEN, not self-reported: mic scored it or a check marked it right */
  const provenPromptEns = new Map();
  log.forEach(x => {
    if (x.e === "prompt" && x.score >= 0.5 && !provenPromptEns.has(x.en)) provenPromptEns.set(x.en, x.t);
  });
  const provenPrompts = [...provenPromptEns.entries()].map(([en, t]) => {
    const p = prompts.find(p => p.en === en);
    return { en, ar: p ? p.ar : "", t };
  }).sort((a, b) => b.t - a.t);
  const provenSpoken = new Set(log.filter(x => (x.e === "speak" || x.e === "qspeak") && x.score >= 0.6).map(x => (x.story || x.surah) + ":" + x.s)).size;
  const provenTrans = new Set(log.filter(x => x.e === "trans" && x.ok).map(x => x.story + ":" + x.i)).size;
  const provenDict = new Set(log.filter(x => x.e === "dict" && x.ok).map(x => x.story + ":" + x.i)).size;

  const learntKeys = Object.keys(getSrs()).filter(isLearnt);
  const learntSplit = {
    quran: learntKeys.filter(k => catsOf(k).includes("quran")).length,
    msa: learntKeys.filter(k => catsOf(k).includes("msa")).length,
  };

  return {
    quran, msa, coverage, convPct, totalLearnt, goalStages,
    history, provenPrompts, provenSpoken, provenTrans, provenDict, learntSplit,
  };
}

/* study rhythm measured from the log: words/min and min/day */
function studyRhythm() {
  const log = store.get("ats-log", []);
  const days = new Set(log.filter(x => x.e !== "time").map(x => new Date(x.t).toDateString())).size;
  const mins = typeof activeMinutes === "function" ? activeMinutes() : 0;
  const learnt = Object.keys(getSrs()).filter(isLearnt).length;
  const early = mins < 15 || learnt < 10 || days < 2;
  return {
    wordsPerMin: early ? 1.0 : Math.max(0.2, learnt / mins),
    minPerDay: days ? Math.max(5, Math.round(mins / days)) : 10,
    early,
  };
}
function weeksTo(remainingWords) {
  const r = studyRhythm();
  const days = remainingWords / (r.wordsPerMin * r.minPerDay);
  return { weeks: Math.max(1, Math.round(days / 7)), rhythm: r };
}

/* pace: words learnt per active minute, from real data */
function paceEta(remaining, unit) {
  const mins = typeof activeMinutes === "function" ? activeMinutes() : 0;
  const learnt = Object.keys(getSrs()).filter(isLearnt).length;
  const early = mins < 8 || learnt < 5;
  const wordsPerMin = early ? 1.0 : Math.max(0.2, learnt / mins);
  const perUnitMin = unit === "test" || unit === "tests" ? 8 : (1 / wordsPerMin);
  return { min: Math.max(1, Math.ceil(remaining * perUnitMin)), early };
}

/* ---------- "What now?" suggestions ---------- */
/* Ordered memorized-first: mapping meaning onto surahs already known by heart
   is the cheapest acquisition there is. Keep in sync with data/verses.json. */
const QURAN_SURAHS = [
  { id: "fatiha", name: "Al-Fatiha", ar: "الفاتحة", n: 1 },
  { id: "ikhlas", name: "Al-Ikhlas", ar: "الإخلاص", n: 112 },
  { id: "falaq", name: "Al-Falaq", ar: "الفلق", n: 113 },
  { id: "nas", name: "An-Nas", ar: "الناس", n: 114 },
  { id: "kawthar", name: "Al-Kawthar", ar: "الكوثر", n: 108 },
  { id: "asr", name: "Al-Asr", ar: "العصر", n: 103 },
  { id: "nasr", name: "An-Nasr", ar: "النصر", n: 110 },
  { id: "qadr", name: "Al-Qadr", ar: "القدر", n: 97 },
  { id: "kafirun", name: "Al-Kafirun", ar: "الكافرون", n: 109 },
  { id: "masad", name: "Al-Masad", ar: "المسد", n: 111 },
  { id: "quraysh", name: "Quraysh", ar: "قريش", n: 106 },
  { id: "fil", name: "Al-Fil", ar: "الفيل", n: 105 },
  { id: "kursi", name: "Ayat al-Kursi", ar: "آية الكرسي", n: 2 },
];
/* The salah bar is FIXED — adding new lessons must never move this goalpost. */
const SALAH_SURAH_IDS = ["fatiha", "ikhlas", "falaq", "nas", "kawthar", "asr", "qadr"];

/* Miss-buried rescue. A word he ANSWERED and got wrong, then retired within
   minutes, was almost certainly a victim of the old bucket-bar ✗ (it read as
   "got it wrong" but meant "never show again"). Deliberate retires — browse
   taps with no miss just before — are respected and never flagged. The LAST
   never-event per key decides, so re-retiring a rescued word sticks. */
function missBuriedKeys() {
  const srs = getSrs();
  const lastMiss = {}, buriedByMiss = {};
  store.get("ats-log", []).forEach(x => {
    if (!x.key) return;
    if (x.ok === false || x.g === "again") lastMiss[x.key] = x.t;
    if (x.e === "bucket" && x.b === "never")
      buriedByMiss[x.key] = !!(lastMiss[x.key] && x.t - lastMiss[x.key] < 10 * 60 * 1000);
  });
  return Object.keys(buriedByMiss).filter(k =>
    buriedByMiss[k] && srs[k] && srs[k].b === "never");
}

function suggestNext() {
  const out = [];
  const due = dueCards().length;
  // 0a-pre. Rescue accidentally buried words — a 10-second repair, so it goes first
  //         and disappears the moment it's done.
  const buried = missBuriedKeys();
  if (buried.length) out.push({
    icon: "🩹", title: `Rescue ${buried.length} buried word${buried.length > 1 ? "s" : ""}`,
    desc: "You missed these, and the old ✗ button retired them by mistake. One tap brings them back into your reviews.",
    href: "#", rescue: buried,
  });
  // 0. The one-button day: zero decisions, just start
  out.push({
    icon: "▶", title: "Start my 5 minutes" + (due ? ` (${due} due)` : ""),
    desc: "One tap: due reviews → a few new words → an ears round. It stops by itself.",
    href: "vocab.html?today=1",
  });
  // 0b. By-ear on-ramp — his #1 goal is understanding the Qur'an AS RECITED, and by-ear
  //     is the honest gap. Real recitation (not TTS) of Al-Fatiha — known by heart from
  //     salah — needs no prerequisites and no reading. Shown until he's listened even once.
  const earLog = store.get("ats-log", []);
  const byEarDone = earLog.filter(x => x.e === "rlisten" || x.e === "qlisten" || x.e === "qlisten-test").length;
  if (!byEarDone) out.push({
    icon: "🎧", title: "Just listen — 60 seconds",
    desc: "Al-Fatiha recited for real. You know it by heart — let the meanings you've learnt surface. No reading.",
    href: "quran.html?listen=1",
  });
  // 0c. Hands-free Audio Coach — active recall by ear for tired evenings and the commute,
  //     no typing/tapping. Straight at his #1 goal (understand as recited) with the lowest friction.
  out.push({
    icon: "🎧", title: "Audio Coach — hands-free",
    desc: "Listen, recall the meaning in the gap, hear the answer. Your weak words + whole sentences. Perfect on the move.",
    href: "audio.html",
  });
  // 1. Vocab Learn — pick your own lane when you want more control
  out.push({
    icon: "📝", title: "Vocab Learn",
    desc: "Auto-picked, frequency-first — fill a column, check, continue or stop",
    href: "vocab.html?sheet=1",
  });
  // 2. Next surah not yet tested
  const nextSurah = QURAN_SURAHS.find(s => !stepsDone("q-" + s.id).test);
  if (nextSurah) out.push({
    icon: "📖", title: `Surah ${nextSurah.name}`,
    desc: "Word-by-word — understand it as it's recited",
    href: `quran.html?s=${nextSurah.id}`,
  });
  // 2b. Next phrase set — the direct route to the "converse in Arabic" goal:
  //     whole sentences, memorised, that carry a basic exchange
  const nextPh = PHRASE_LIST.find(g => !stepsDone("ph-" + g.id).fill);
  if (nextPh) out.push({
    icon: "💬", title: `Phrases: ${nextPh.title}`,
    desc: `${nextPh.hint} — whole sentences you'll actually say`,
    href: `vocab.html?ph=${nextPh.id}`,
  });
  // 3. Contextual listening — only when your learning has unlocked something worth hearing
  const lp = listenSuggestion();
  if (lp) out.push({ icon: "🎧", title: lp.title, desc: lp.desc, href: lp.url });
  // next incomplete story/step
  for (const s of STORY_LIST) {
    if (s.locked) continue;
    const done = stepsDone(s.id);
    const next = STEPS.find(st => !done[st.key]);
    if (next) {
      const started = STEPS.some(st => done[st.key]);
      out.push({
        icon: started ? "▶" : "✨",
        title: `${started ? "Continue" : "Start"} “${s.titleEn}” — ${next.en}`,
        desc: `Story ${s.n}: ${next.ar} ${next.en.toLowerCase()} step`,
        href: `story.html?id=${s.id}&step=${next.key}`,
      });
      break;
    }
  }
  // next grammar pattern not yet tested
  const GRAMMAR_LIST = [
    ["inna", "إِنَّ — the certainty opener"],
    ["who-acts", "نَحْنُ vs هُمْ — who's doing it?"],
    ["alladhina", "الَّذِينَ — 'those who'"],
    ["idafa", "الإضافة — possession by pairing"],
    ["pronouns", "attached pronouns — my/your/his"],
    ["tenses", "past vs present verb shapes"],
    ["negation", "لا / ما / لم / لن — saying 'not'"],
    ["connectors", "وَ / فَـ / ثُمَّ — and, so, then"],
    ["prep-pron", "لَهُ / فِيهِ — fused prepositions"],
    ["lam-li", "لِـ / لِلْ — for, to, belongs to"],
    ["verbears", "🎧 who's acting? — verb endings by ear"],
    ["past-tu", "ـتُ — ‘I did it’: the past for yourself"],
    ["ordinals", "first, second, third — and the clock"],
    ["gender", "masculine & feminine — the ة rule and its exceptions"],
  ];
  const nextG = GRAMMAR_LIST.find(([g]) => !stepsDone("gr-" + g).test);
  if (nextG) out.push({
    icon: "🧩", title: "Grammar: " + nextG[1],
    desc: "One practical pattern, three verses, 1-minute test",
    href: `grammar.html?g=${nextG[0]}`,
  });
  // next unfinished root family (Quranic vocab in connected sets)
  const nextFam = FAMILY_LIST.find(f => !stepsDone("fam-" + f.id).fill);
  if (nextFam) out.push({
    icon: "🌿", title: `Word family: ${nextFam.root}`,
    desc: `${nextFam.hint} — study the family, then fill the sheet`,
    href: `vocab.html?fam=${nextFam.id}`,
  });
  // next everyday cluster (speaking side)
  const nextEv = EVERYDAY_LIST.find(g => !stepsDone("ev-" + g.id).fill);
  if (nextEv) out.push({
    icon: "🗣", title: `Everyday: ${nextEv.title}`,
    desc: `${nextEv.hint} — linked words for real conversation`,
    href: `vocab.html?ev=${nextEv.id}`,
  });
  // reinforce: story with most trouble signals in the log; else re-shadow last completed
  const log = store.get("ats-log", []);
  const trouble = {};
  log.forEach(x => {
    const sid = x.story || (x.card && x.card.split(":")[0]);
    if (!sid) return;
    if (x.e === "replay" || (x.e === "review" && x.g === "again") || (x.e === "speak" && x.score < 0.6) ||
        ((x.e === "dict" || x.e === "trans" || x.e === "quiz") && x.ok === false)) {
      trouble[sid] = (trouble[sid] || 0) + 1;
    }
  });
  const worst = Object.entries(trouble).sort((a, b) => b[1] - a[1])[0];
  const completedStories = STORY_LIST.filter(s => !s.locked && STEPS.every(st => stepsDone(s.id)[st.key]));
  if (worst && STORY_LIST.some(s => s.id === worst[0])) {
    const s = STORY_LIST.find(s => s.id === worst[0]);
    out.push({
      icon: "🎤", title: `Strengthen “${s.titleEn}”`,
      desc: "Shadow it out loud — this story has your most trouble spots",
      href: `story.html?id=${s.id}&step=speak`,
    });
  } else if (completedStories.length) {
    const s = completedStories[completedStories.length - 1];
    out.push({
      icon: "👁", title: `Re-read “${s.titleEn}” without vowels`,
      desc: "Reading bare text is the real-world skill",
      href: `story.html?id=${s.id}&step=read`,
    });
  }
  // Listen queue LAST (2026-07-19, his call): he recites the short surahs daily
  // in salah, so replaying them is low-value — study minutes go to words,
  // sentences and new material first. Only surfaces when little else remains.
  const studiedSurahs = QURAN_SURAHS.filter(s => { const d = stepsDone("q-" + s.id); return d.study || d.test; });
  if (studiedSurahs.length) out.push({
    icon: "🔁", title: `Listen queue — ${studiedSurahs.length} surah${studiedSurahs.length > 1 ? "s" : ""} you've studied`,
    desc: "Real recitation of text you already understand — background listening, zero study minutes",
    href: "quran.html?listen=1",
  });
  return out.slice(0, 5);
}

/* ---------- Arabic text utils ---------- */
function stripTashkeel(s) {
  // includes the Quranic annotation range (U+06D6-U+06ED: waqf signs, small
  // sukun, small madda...) so Uthmani mushaf text normalizes like plain text
  return s.replace(/[ً-ٰـۖ-ۭ]/g, "");
}
function normalizeAr(s) {
  return stripTashkeel(s)
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    // punctuation is never part of an answer — a target "وَأَنْتَ؟" must accept "wa anta"
    .replace(/[؟،؛]/g, "")
    .replace(/[^؀-ۿ\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
function vocKey(s) {
  return String(s || "")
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
}

/* ---------- transliteration for fully-vocalized text ----------
   Rule-based, for machine-generated forms that carry ALL their harakat (the
   conjugation tables). Matches the site's tr style: macrons, ʾ hamza, ʿ ayn.
   The data writes consonant + haraka + shadda, so shadda doubles the last
   consonant BEFORE any short vowel already emitted. Verified against 25
   hand-checked conjugations + all 1312 forms in conjugations.json (2026-08-09).
   Not for un-vowelled or ال-prefixed dictionary words — those need a human. */
const _TL_CONS = {
  'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh',
  'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ',
  'ع': 'ʿ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n',
  'ه': 'h', 'و': 'w', 'ي': 'y', 'ء': 'ʾ', 'ؤ': 'ʾ', 'ئ': 'ʾ', 'ٱ': '',
};
const _TL_HARAKA = { 'َ': 'a', 'ُ': 'u', 'ِ': 'i' };
const _TL_TANWEEN = { 'ً': 'an', 'ٌ': 'un', 'ٍ': 'in' };
function translitAr(word) {
  const SUKUN = 'ْ', SHADDA = 'ّ';
  const s = String(word || '').replace(/[ـ\s]+/g, '');
  let out = '';
  const isHaraka = c => _TL_HARAKA[c] || _TL_TANWEEN[c] || c === SUKUN || c === SHADDA;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], first = out === '', next = s[i + 1];
    if (c === 'آ') { out += first ? 'ā' : 'ʾā'; continue; }
    if (c === 'ا') {
      if (first) {
        const h = _TL_HARAKA[next];
        if (h) { out += h; i++; }
        else out += ([s[i + 2], s[i + 3]].some(x => x === SUKUN || x === SHADDA) ? 'i' : 'a');
        continue;
      }
      if (out.slice(-1) === 'a') out = out.slice(0, -1) + 'ā';   // long ā; else silent (كَتَبُوا)
      continue;
    }
    if (c === 'ى') { out = (out.slice(-1) === 'a' ? out.slice(0, -1) : out) + 'ā'; continue; }
    if (c === 'ٰ') { if (out.slice(-1) !== 'ā') out = (out.slice(-1) === 'a' ? out.slice(0, -1) : out) + 'ā'; continue; }
    if (c === 'أ' || c === 'إ') {
      const h = _TL_HARAKA[next] || (c === 'إ' ? 'i' : '');
      if (first) { out += h || 'a'; if (_TL_HARAKA[next]) i++; continue; }
      out += 'ʾ'; continue;
    }
    if (c === 'ة') { if (out.slice(-1) !== 'a') out += 'a'; continue; }
    if (_TL_HARAKA[c]) { out += _TL_HARAKA[c]; continue; }
    if (_TL_TANWEEN[c]) { out += _TL_TANWEEN[c]; continue; }
    if (c === SUKUN) continue;
    if (c === SHADDA) {
      const m = out.match(/^([\s\S]*?)(sh|th|kh|dh|gh|ḥ|ṣ|ḍ|ṭ|ẓ|ʿ|ʾ|[bcdfghjklmnpqrstwyz])([aui]{0,2})$/);
      if (m) out = m[1] + m[2] + m[2] + m[3];
      continue;
    }
    if (c === 'و' || c === 'ي') {
      const shortV = c === 'و' ? 'u' : 'i', long = c === 'و' ? 'ū' : 'ī';
      if ((!isHaraka(next) || next === SUKUN) && out.slice(-1) === shortV) {
        out = out.slice(0, -1) + long;
        if (next === SUKUN) i++;
        continue;
      }
      out += _TL_CONS[c]; continue;
    }
    if (_TL_CONS[c] !== undefined) out += _TL_CONS[c];
  }
  return out;
}

/* ---------- TTS ----------
   Voice quality varies wildly by platform. Rank what's installed and take the
   best, instead of the browser default (on Windows that default is the old
   robotic SAPI voice): Edge/iOS neural voices > Google's hosted voices > rest. */
let _arVoice = null, _enVoice = null;
function _voiceScore(v) {
  const n = (v.name || "").toLowerCase();
  const l = (v.lang || "").toLowerCase();
  let s = 0;

  // Disqualify / heavily penalize female voices for English
  if (l.startsWith("en") || !l.startsWith("ar")) {
    if (n.includes("female") || n.includes("woman") || n.includes("girl") ||
        n.includes("sonia") || n.includes("libby") || n.includes("martha") ||
        n.includes("serena") || n.includes("jenny") || n.includes("aria") ||
        n.includes("samantha") || n.includes("victoria") || n.includes("zira") ||
        n.includes("hazel") || n.includes("stephanie") || n.includes("mia") ||
        n.includes("susan") || n.includes("karen") || n.includes("catherine") ||
        n.includes("linda")) {
      return -5000;
    }
  }

  // Heavily penalize legacy robotic desktop synthesizers (SAPI5, etc.)
  if (n.includes("desktop") || n.includes("david") || n.includes("zira") || n.includes("mark") || n.includes("hazel") || n.includes("espeak") || n.includes("pico")) s -= 25;

  // Gold standard: British Ryan Neural / Natural (same voice across both sites)
  if (n.includes("ryan")) s += 1000;

  // Google UK English Male on Chrome / Android
  if (n.includes("google") && (l.startsWith("en-gb") || n.includes("uk english") || n.includes("british"))) {
    if (n.includes("male") && !n.includes("female")) s += 800;
    else s += 20;
  }

  // British male natural voices
  if (l.startsWith("en-gb") || l.startsWith("en_gb")) {
    s += 200;
    if (n.includes("male")) s += 400;
    if (n.includes("oliver") || n.includes("daniel") || n.includes("george") || n.includes("arthur") || n.includes("guy") || n.includes("brian") || n.includes("william")) {
      s += 600;
    }
  }

  // Google AI cloud neural voices for Arabic
  if (n.includes("google") && (l.startsWith("ar") || n.includes("arabic") || n.includes("عربي"))) s += 22;

  // Modern Neural / Natural online voices (Edge, Windows, Azure)
  if (n.includes("natural") || n.includes("neural")) s += 50;
  if (n.includes("online")) s += 20;
  if (n.includes("premium") || n.includes("enhanced")) s += 40;

  // Top named human-sounding neural Arabic voices
  if (n.includes("hamed") || n.includes("shakir") || n.includes("maged") || n.includes("tarik")) s += 30;

  // Dialect / Locale preference
  if (l === "ar-sa" || l === "ar_sa" || l === "ar-xa") s += 15;
  if (v.localService === false) s += 10; // cloud neural engine
  return s;
}
function _bestVoice(vs, langPrefix) {
  let best = null, bestScore = -999;
  vs.forEach(v => {
    if (!v.lang || !v.lang.toLowerCase().startsWith(langPrefix)) return;
    const s = _voiceScore(v);
    if (s > bestScore) { best = v; bestScore = s; }
  });
  return best;
}
function _loadVoices() {
  const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  _arVoice = _bestVoice(vs, "ar");
  _enVoice = _bestVoice(vs, "en");
}
if (window.speechSynthesis) {
  speechSynthesis.onvoiceschanged = _loadVoices;
  _loadVoices();
}
function hasArabicVoice() { _loadVoices(); return !!_arVoice; }
function bestEnglishVoice() { _loadVoices(); return _enVoice; }

/* Pre-generated neural audio (audio/ar|en/<hash>.mp3, built by scripts/gen-audio.py)
   beats any browser voice. speak() plays the recording when one exists for the
   text and quietly falls back to speechSynthesis when not (or offline+uncached). */
let _audioMan = null, _audioManLoading = null;
/* REAL RECITATION, where a real recording exists.
   His ask, 2026-08-30: "for all sentences include audio and also get real live
   audio wherever possible as well." Every sentence has a synthesised clip; the
   592 ayat also have Alafasy's actual recitation (scripts/gen-ayah-audio.js),
   and for the Qur'an that is not a nicety — his goal is to understand it AS IT
   IS RECITED, and a TTS voice has no tajwīd, no madd and none of the rhythm his
   ear has to learn. Practising against the synthetic voice would train the wrong
   signal. It is remote, so it needs the network; when it fails, speak() falls
   through to the local clip and the commute still works. */
let _ayahAud = null;
function loadAudioManifest() {
  if (_audioMan || _audioManLoading) return;
  _audioManLoading = fetch("data/audio-manifest.json").then(r => r.json())
    .then(d => (_audioMan = d)).catch(() => (_audioMan = { ar: {}, en: {} }));
  fetch("data/ayah-audio.json").then(r => r.json()).then(d => (_ayahAud = d)).catch(() => {});
}
loadAudioManifest();
function _audioFileFor(text) {
  const isAr = /[؀-ۿ]/.test(text);
  const rawKey = String(text).trim().toLowerCase().replace(/\s+/g, " ");
  const key = isAr ? normalizeAr(text) : rawKey;
  if (isAr && _ayahAud && _ayahAud.map[key]) return { src: _ayahAud.base + _ayahAud.map[key] + ".mp3", real: true };
  if (!_audioMan) return null;
  const map = _audioMan[isAr ? "ar" : "en"] || {};
  let name = map[key];
  if (!name && !isAr) {
    // English punctuation-stripped fallback (e.g. "i read the book." -> "i read the book")
    const cleanKey = rawKey.replace(/[.,!?;:'"()«»—–-]/g, "").replace(/\s+/g, " ").trim();
    name = map[cleanKey];
    if (!name) {
      for (const k in map) {
        if (k.replace(/[.,!?;:'"()«»—–-]/g, "").replace(/\s+/g, " ").trim() === cleanKey) {
          name = map[k];
          break;
        }
      }
    }
  }
  return name ? { src: `audio/${isAr ? "ar" : "en"}/${name}.mp3`, real: false } : null;
}
/* ONE shared element, reused for every clip. Mobile autoplay policy blesses a
   media element the user has started once — a fresh `new Audio()` per clip is
   blocked as soon as the call chain isn't a tap (exactly the Audio Coach loop).
   primeSpeak() must be called synchronously inside a click handler (Start,
   Resume); direct 🔊 taps are their own gesture and need nothing. */
let _speakEl = null, _speakPrimed = false;
function _getSpeakEl() { if (!_speakEl) _speakEl = new Audio(); return _speakEl; }
function primeSpeak() {
  if (_speakPrimed || typeof Audio === "undefined") return;
  const a = _getSpeakEl();
  try {
    a.muted = true;
    // a beat of silence: the gesture-initiated play() is what unlocks the element
    a.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    const p = a.play();
    // only pause the SILENCE — a test's first word can start before this resolves, and pausing that is a clipped word
    if (p && p.then) p.then(() => { if (/^data:/.test(a.src)) a.pause(); a.muted = false; }).catch(() => { a.muted = false; });
    else a.muted = false;
    _speakPrimed = true;
  } catch (e) { a.muted = false; }
}
/* ---------- TWO SPEEDS, EVERYWHERE HE LISTENS ----------
   His pen note, 2026-08-31: "maybe i can do do 2 speeds of listening to all
   audios." Every 🔊 on the site plays at whatever rate its own page happened to
   hard-code, and there was no way to ask for it slower — story.html has a speed
   slider and nothing else does, which is precisely backwards: the story is the
   page where he already knows the words.

   So rather than a second button beside every one of the dozens of 🔊s, it is ONE
   switch that every call to speak() obeys and the site remembers. "normal" is a
   multiplier of exactly 1, so nothing about today's audio changes until he asks
   for slow; slow is 0.75, which separates the words without distorting the
   vowels. Slow applies to real recitation too — the standing rule against
   retiming a reciter is about the site doing it silently, not about him asking. */
const SPEAK_SLOW = 0.75;
function speakSpeed() { return store.get("ats-speak-speed", "normal") === "slow" ? "slow" : "normal"; }
function setSpeakSpeed(s) { store.set("ats-speak-speed", s === "slow" ? "slow" : "normal"); }
function _speedMul() { return speakSpeed() === "slow" ? SPEAK_SLOW : 1; }
function _speedBtns() {
  const slow = speakSpeed() === "slow";
  const on = "font-weight:700;border-color:var(--accent);color:var(--accent)";
  return `<button type="button" class="small" data-sp="normal" style="${slow ? "" : on}">🔊 normal</button>` +
         `<button type="button" class="small" data-sp="slow" style="${slow ? on : ""}">🐢 slow</button>`;
}
/* drop this anywhere audio is played; it needs no wiring — the listener below is
   delegated, so it survives every re-render of the card it sits in */
function speedToggleHtml() {
  return `<span class="speed-sw" style="display:inline-flex;gap:4px;vertical-align:middle">${_speedBtns()}</span>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-sp]");
  if (!b) return;
  e.preventDefault();
  setSpeakSpeed(b.dataset.sp);
  try { logEvent({ e: "speak-speed", to: speakSpeed() }); } catch (err) {}
  document.querySelectorAll(".speed-sw").forEach(el => { el.innerHTML = _speedBtns(); });
});

/* THE FIRST WORD OF A TEST (his note 2026-09-04 19:59: "it sounds like thallaj.
   it should be thallaja. is the sound cutting out?"). If the clip manifest has
   not arrived yet, _audioFileFor knows no clip and the browser voice answers —
   and that voice clips the last syllable of Arabic words. So the first speak()
   waits for the manifest, up to 1.5 s, before deciding. After that it is never
   a question again. */
let _speakWait = 0;
function speak(text, rate, onend) {
  if (typeof text === "string" && text.includes("%")) {
    try { text = decodeURIComponent(text); } catch (e) {}
  }
  if (!_audioMan && _audioManLoading) {
    stopSpeak();
    const id = ++_speakWait;
    let fired = false;
    const go = () => { if (fired || id !== _speakWait) return; fired = true; _speakNow(text, rate, onend); };
    _audioManLoading.then(go, go);
    setTimeout(go, 1500);
    return;
  }
  _speakNow(text, rate, onend);
}
function _speakNow(text, rate, onend) {
  stopSpeak();
  const file = _audioFileFor(text);
  if (file) {
    const a = _getSpeakEl();
    // A generated clip is already slightly slow, so don't slow it twice. A REAL
    // recitation is played as recorded — retiming a reciter is exactly the thing
    // the by-ear goal cannot afford.
    const pr = (file.real ? 1 : Math.min(1.15, Math.max(0.8, (rate || 0.85) + 0.2))) * _speedMul();
    let done = false;
    // if the recitation cannot be reached (no signal), the local clip answers,
    // and only if THAT fails does the browser voice
    const fin = ok => {
      if (done) return; done = true; a.onended = null; a.onerror = null;
      if (ok) { if (onend) onend(); return; }
      const local = file.real && _audioMan && (_audioMan.ar || {})[normalizeAr(text)];
      if (local) _playFile({ src: `audio/ar/${local}.mp3`, real: false }, text, rate, onend);
      else _speakGoogleTts(text, rate, onend);
    };
    a.onended = () => fin(true);
    a.onerror = () => fin(false);
    a.src = file.src;
    a.playbackRate = pr;
    const p = a.play();
    if (p && p.then) p.then(() => { a.playbackRate = pr; if (onend) setTimeout(() => fin(true), 30000); }).catch(() => fin(false));
    return;
  }
  _speakGoogleTts(text, rate, onend);
}
/* the fallback leg of speak() — a local clip after a remote one failed */
function _playFile(file, text, rate, onend) {
  const a = _getSpeakEl();
  let done = false;
  const fin = ok => { if (done) return; done = true; a.onended = null; a.onerror = null; if (!ok) _speakGoogleTts(text, rate, onend); else if (onend) onend(); };
  a.onended = () => fin(true);
  a.onerror = () => fin(false);
  a.src = file.src;
  a.playbackRate = Math.min(1.15, Math.max(0.8, (rate || 0.85) + 0.2)) * _speedMul();
  const p = a.play();
  if (p && p.then) p.then(() => { if (onend) setTimeout(() => fin(true), 20000); }).catch(() => fin(false));
}
/* Natural Google AI streaming voice fallback (Translate WaveNet/Neural TTS for Arabic only) */
function _speakGoogleTts(text, rate, onend) {
  const isAr = /[؀-ۿ]/.test(text);
  const clean = String(text || "").trim();
  // CRITICAL: English translation must NEVER call Google Translate's female TTS service.
  // Strictly route English to the deep, dignified British male voice (Ryan / Google UK Male / Daniel).
  if (!isAr || !navigator.onLine || !clean || clean.length > 200) {
    _speakTts(clean, rate, onend);
    return;
  }
  const lang = "ar";
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(clean)}&tl=${lang}&client=tw-ob`;
  const a = _getSpeakEl();
  let done = false;
  const fallback = () => {
    if (done) return;
    done = true;
    a.onended = null;
    a.onerror = null;
    _speakTts(clean, rate, onend);
  };
  const timer = setTimeout(fallback, 3500);

  a.onended = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    a.onended = null;
    a.onerror = null;
    if (onend) onend();
  };
  a.onerror = fallback;

  const pr = 0.9 * _speedMul();
  a.src = url;
  a.playbackRate = pr;
  const p = a.play();
  if (p && p.then) {
    p.then(() => { a.playbackRate = pr; }).catch(fallback);
  }
}
function _speakTts(text, rate, onend) {
  if (!window.speechSynthesis) { if (onend) onend(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  _loadVoices();
  const isAr = /[؀-ۿ]/.test(text);
  u.lang = isAr ? "ar-SA" : "en-GB";
  const v = isAr ? _arVoice : _enVoice;
  if (v) { u.voice = v; if (!isAr) u.lang = v.lang; }
  // Calm, unhurried rate (0.94) and dignified slightly deeper pitch (0.95)
  u.rate = (rate || (isAr ? 0.85 : 0.94)) * _speedMul();
  u.pitch = isAr ? 1.0 : 0.95;
  if (onend) {
    let fired = false;
    const fin = () => { if (!fired) { fired = true; onend(); } };
    u.onend = fin;
    u.onerror = fin;
    const timeoutMs = Math.max(2500, Math.ceil(((text || "").length * 120) / (rate || 0.85)) + 1500);
    setTimeout(fin, timeoutMs);
  }
  speechSynthesis.speak(u);
}
function stopSpeak() {
  _speakWait++;   // a speak() still waiting for the manifest is cancelled too
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (_speakEl) { try { _speakEl.onended = null; _speakEl.onerror = null; _speakEl.pause(); } catch (e) {} }
}
/* true while the shared clip element or TTS is still producing (or fetching)
   sound — callers that bound their waits with a timer must not cut this off */
function speakBusy() {
  if (_speakEl && _speakEl.src && !_speakEl.paused && !_speakEl.ended) return true;
  return !!(window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending));
}

/* ================= GLOBAL MEDIA SESSION (LOCK SCREEN CONTROLS) ================= */
function setAppMediaSession(opts) {
  if (!("mediaSession" in navigator)) return;
  try {
    if (opts.metadata) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: opts.metadata.title || "Arabic",
        artist: opts.metadata.artist || "Arabic Coach",
        album: opts.metadata.album || "Arabic Learning",
        artwork: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" }
        ]
      });
    }
    const safeSet = (act, fn) => {
      try { navigator.mediaSession.setActionHandler(act, fn || null); } catch (e) {}
    };
    if (opts.onPlay !== undefined) safeSet("play", opts.onPlay);
    if (opts.onPause !== undefined) safeSet("pause", opts.onPause);
    if (opts.onNext !== undefined) {
      safeSet("nexttrack", opts.onNext);
      safeSet("seekforward", opts.onNext);
    }
    if (opts.onPrev !== undefined) {
      safeSet("previoustrack", opts.onPrev);
      safeSet("seekbackward", opts.onPrev);
    }
    if (opts.onStop !== undefined) safeSet("stop", opts.onStop);
    navigator.mediaSession.playbackState = opts.state || "playing";
  } catch (e) {
    console.warn("mediaSession:", e);
  }
}
function clearAppMediaSession() {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.playbackState = "none";
    const actions = ["play", "pause", "stop", "nexttrack", "previoustrack", "seekforward", "seekbackward"];
    actions.forEach(act => {
      try { navigator.mediaSession.setActionHandler(act, null); } catch (e) {}
    });
  } catch (e) {}
}

/* Plays a silent gap clip through the shared primed audio element.
   With mobile devices locked in a pocket, timers (setTimeout) get throttled or suspended.
   Playing real audio keeps the audio session alive, preventing iOS / Android
   from killing the background playback and lock-screen controls. */
function playAudioGap(sec, onend) {
  const rounded = (sec >= 4 ? 5 : (sec >= 2.5 ? 3 : (sec >= 1.5 ? 2 : 1)));
  const a = _getSpeakEl();
  stopSpeak();
  let done = false;
  const fin = () => {
    if (done) return;
    done = true;
    a.onended = null;
    a.onerror = null;
    if (onend) onend();
  };
  a.onended = fin;
  a.onerror = () => {
    setTimeout(fin, (sec || 1) * 1000);
  };
  a.src = `audio/ui/gap${rounded}.wav`;
  a.playbackRate = 1.0 * _speedMul();
  const p = a.play();
  if (p && p.catch) {
    p.catch(() => {
      setTimeout(fin, (sec || 1) * 1000);
    });
  }
  // Safety timeout in case audio stalls
  setTimeout(fin, (sec || 1) * 1000 + 4000);
}

/* ---------- real recitation audio (everyayah.com, Alafasy) ----------
   TTS is for study words; recitation is the real thing — the goal is to
   understand the Quran AS RECITED, so listening practice uses a real qari. */
const RECITER_BASE = "https://everyayah.com/data/Alafasy_64kbps/";
function recitationUrl(surahN, ayah) {
  const p = x => String(x).padStart(3, "0");
  return RECITER_BASE + p(surahN) + p(ayah) + ".mp3";
}
let _recAudio = null;
function _getRecAudio() {
  if (!_recAudio) {
    _recAudio = new Audio();
    _recAudio.crossOrigin = "anonymous";
  }
  return _recAudio;
}

let _quranDockEl = null;
function _getQuranDockEl() {
  if (typeof document === "undefined") return null;
  if (!_quranDockEl) {
    _quranDockEl = document.getElementById("quranAudioDock");
    if (!_quranDockEl) {
      _quranDockEl = document.createElement("div");
      _quranDockEl.id = "quranAudioDock";
      _quranDockEl.className = "quran-audio-dock";
      document.body.appendChild(_quranDockEl);
    }
  }
  return _quranDockEl;
}

function _updateQuranDock(opts) {
  const dock = _getQuranDockEl();
  if (!dock) return;
  if (!opts || opts.hide) {
    dock.style.display = "none";
    return;
  }
  dock.style.display = "flex";
  const speedLabel = (store.get("ats-speed") === "slow") ? "0.75x" : "1.0x";
  dock.innerHTML = `
    <div class="qdock-left">
      <span class="qdock-badge">Ayah ${opts.ayah}${opts.total > 1 ? ` <span class="qdock-sub">(${opts.index + 1}/${opts.total})</span>` : ""}</span>
      <span class="qdock-qari">· Alafasy</span>
    </div>
    <div class="qdock-center">
      ${opts.total > 1 ? `<button type="button" class="qdock-btn" id="qdockPrev" title="Previous Ayah" aria-label="Previous">⏮</button>` : ""}
      <button type="button" class="qdock-btn qdock-playpause" id="qdockPlayPause" title="${opts.isPaused ? 'Resume' : 'Pause'}" aria-label="Play/Pause">${opts.isPaused ? '▶' : '⏸'}</button>
      ${opts.total > 1 ? `<button type="button" class="qdock-btn" id="qdockNext" title="Next Ayah" aria-label="Next">⏭</button>` : ""}
      <button type="button" class="qdock-btn qdock-stop" id="qdockStop" title="Stop Recitation" aria-label="Stop">⏹</button>
    </div>
    <div class="qdock-right">
      <button type="button" class="qdock-speed" id="qdockSpeed" title="Recitation speed">⚡ ${speedLabel}</button>
    </div>
  `;

  const btnPrev = document.getElementById("qdockPrev");
  if (btnPrev && opts.onPrev) btnPrev.onclick = opts.onPrev;

  const btnPlayPause = document.getElementById("qdockPlayPause");
  if (btnPlayPause && opts.onTogglePause) btnPlayPause.onclick = opts.onTogglePause;

  const btnNext = document.getElementById("qdockNext");
  if (btnNext && opts.onNext) btnNext.onclick = opts.onNext;

  const btnStop = document.getElementById("qdockStop");
  if (btnStop && opts.onStop) btnStop.onclick = opts.onStop;

  const btnSpeed = document.getElementById("qdockSpeed");
  if (btnSpeed) {
    btnSpeed.onclick = () => {
      const cur = store.get("ats-speed") || "normal";
      const nxt = cur === "slow" ? "normal" : "slow";
      store.set("ats-speed", nxt);
      if (_recAudio) _recAudio.playbackRate = _speedMul();
      btnSpeed.textContent = `⚡ ${nxt === "slow" ? "0.75x" : "1.0x"}`;
    };
  }
}

function stopRecitation() {
  if (_recAudio) {
    try {
      _recAudio.onended = null;
      _recAudio.onerror = null;
      _recAudio.pause();
    } catch (e) {}
  }
  _updateQuranDock({ hide: true });
  clearAppMediaSession();
}
/* items: [{n, ayah, ...}]; onEach(item, i) fires as each ayah starts; onDone(err?) at the end */
function playRecitation(items, onEach, onDone) {
  stopRecitation(); stopSpeak();
  if (!items || !items.length) { if (onDone) onDone(); return; }
  let i = 0;
  let recToken = 0;
  let isRecPaused = false;

  const updateDock = () => {
    const it = items[i];
    if (!it) return;
    _updateQuranDock({
      surahN: it.n,
      ayah: it.ayah,
      index: i,
      total: items.length,
      isPaused: isRecPaused,
      onPrev: () => { playIndex(Math.max(0, i - 1)); },
      onNext: () => {
        if (i + 1 < items.length) playIndex(i + 1);
        else stopRecitation();
      },
      onTogglePause: () => {
        if (isRecPaused) {
          isRecPaused = false;
          setAppMediaSession({ state: "playing" });
          if (_recAudio) _recAudio.play().catch(() => {});
        } else {
          isRecPaused = true;
          setAppMediaSession({ state: "paused" });
          if (_recAudio) _recAudio.pause();
        }
        updateDock();
      },
      onStop: () => {
        stopRecitation();
        if (onDone) onDone();
      }
    });
  };

  const playIndex = (idx) => {
    if (idx < 0 || idx >= items.length) {
      stopRecitation();
      if (onDone) onDone();
      return;
    }
    i = idx;
    const it = items[i];
    const myTok = ++recToken;
    if (onEach) onEach(it, i);
    updateDock();

    setAppMediaSession({
      metadata: {
        title: `Ayah ${it.ayah} (Surah ${it.n})`,
        artist: "Mishary Rashid Alafasy",
        album: `Qur'an Recitation · Ayah ${i + 1} of ${items.length}`
      },
      onPlay: () => {
        if (isRecPaused) {
          isRecPaused = false;
          setAppMediaSession({ state: "playing" });
          if (_recAudio) _recAudio.play().catch(() => {});
          updateDock();
        }
      },
      onPause: () => {
        isRecPaused = true;
        setAppMediaSession({ state: "paused" });
        if (_recAudio) _recAudio.pause();
        updateDock();
      },
      onNext: () => {
        if (i + 1 < items.length) playIndex(i + 1);
        else stopRecitation();
      },
      onPrev: () => {
        playIndex(Math.max(0, i - 1));
      },
      onStop: () => {
        stopRecitation();
      },
      state: isRecPaused ? "paused" : "playing"
    });

    const a = _getRecAudio();
    a.src = recitationUrl(it.n, it.ayah);
    a.playbackRate = _speedMul();
    a.onended = () => {
      if (myTok !== recToken) return;
      playIndex(i + 1);
    };
    a.onerror = () => {
      if (myTok !== recToken) return;
      stopRecitation();
      if (onDone) onDone("audio-failed");
    };
    const p = a.play();
    if (p && p.catch) {
      p.catch(() => {
        if (myTok !== recToken) return;
        stopRecitation();
        if (onDone) onDone("blocked");
      });
    }
  };

  playIndex(0);
}

/* Real qari voice for single Quran words (his 2026-08-17 pen note). The clips
   are quran.com's human word-by-word recordings; data/quran-word-audio.json
   maps OUR word tokens to them (built by scripts/gen-quran-word-audio.js —
   token boundaries differ from the canonical text, so the mapping is aligned
   at build time, never guessed here). Merged tokens play their clips in
   sequence; unmapped tokens and any load failure fall back to speak() (TTS). */
let _qwbw = null, _qwbwLoading = null;
function loadQuranWordAudio() {
  if (_qwbw || _qwbwLoading) return;
  _qwbwLoading = fetch("data/quran-word-audio.json").then(r => r.json())
    .then(d => (_qwbw = d)).catch(() => (_qwbw = { base: "", map: {} }));
}
function speakQuranWord(surahId, vi, wi, text, rate) {
  const urls = _qwbw && ((_qwbw.map[surahId] || [])[vi] || [])[wi];
  if (!urls || !urls.length) { speak(text, rate); return; }
  stopSpeak(); stopRecitation();
  const a = _getSpeakEl();
  let i = 0, done = false;
  const fail = () => { if (done) return; done = true; a.onended = null; a.onerror = null; speak(text, rate); };
  const next = () => {
    if (done) return;
    if (i >= urls.length) { done = true; a.onended = null; a.onerror = null; return; }
    a.src = _qwbw.base + urls[i++];
    a.playbackRate = _speedMul();
    const p = a.play();
    if (p && p.catch) p.catch(fail);
  };
  a.onended = next;
  a.onerror = fail;
  next();
}
/* One ayah in the real qari's voice (verse 🔊 taps); TTS if the stream fails. */
function reciteVerse(surahN, ayah, fallbackText, rate) {
  playRecitation([{ n: surahN, ayah }], null, err => { if (err) speak(fallbackText, rate); });
}

/* ---------- data files carry the build stamp ----------
   js and css are stamped in the markup by scripts/bump-version.js; data/*.json
   are fetched from code and were not, so a deploy could pair a NEW
   curriculum.json with a CACHED everyday.json. On 2026-08-30 that rendered him a
   lesson whose own four words could not resolve, leaving only its review items —
   the lesson looked like unrelated nonsense. Stamping the data URLs makes the
   pairing impossible: a new build asks for a URL the old cache does not hold.
   The service worker still answers offline via its ignoreSearch fallback. */
const DATA_V = "my0g7oru";
if (typeof window !== "undefined" && window.fetch) {
  const _f = window.fetch.bind(window);
  window.fetch = (u, o) => (typeof u === "string" && /^data\/[^?]+\.json$/.test(u))
    ? _f(u + "?v=" + DATA_V, o) : _f(u, o);
}

/* ---------- Phonetic Latin -> Arabic (from the rkarim25 keyboard) ---------- */
const LATIN_TO_AR = {
  A: "ا", aa: "ا", b: "ب", t: "ت", T: "ط", th: "ث",
  j: "ج", H: "ح", h: "ه", kh: "خ", d: "د", D: "ض",
  dh: "ذ", r: "ر", z: "ز", Z: "ظ", s: "س", S: "ص",
  sh: "ش", gh: "غ", f: "ف", q: "ق", k: "ك", l: "ل",
  m: "م", n: "ن", w: "و", y: "ي", Y: "ى", "3": "ع",
  "'": "ء", "t:": "ة", "h:": "ة",
  "A'": "أ", "a'": "إ", "w'": "ؤ", "y'": "ئ",
  "(la)": "لا", laa: "لا", "la'": "لإ", "lA'": "لأ",
  a: "َ", i: "ِ", u: "ُ", "^": "ْ", "*": "ّ",
  "a~": "ً", "i~": "ٍ", "u~": "ٌ",
  ".": ".", ",": "،", ";": "؛", "?": "؟", "-": "ـ",
  // forgiving extras: Arabizi chat numerals + intuitive long vowels + e/o vowels
  "2": "ء", "5": "خ", "6": "ط", "7": "ح", "9": "ق",
  ee: "ي", ii: "ي", oo: "و", uu: "و", ou: "و",
  e: "ِ", o: "ُ",
};
/* The definite article ال, however he romanizes it. In Arabic ال is ALWAYS
   written (alif+lam), even when the lam assimilates in speech to a following
   "sun letter" (as-sayyāra, ash-shams) and even when it fuses onto a preposition
   (bi-, wa-, li-…) where the alif elides in speech. Learners type all of these:
   al-, as-, bi al-, bial-, bis-, bissayyara, wal-…  This pre-pass rewrites every
   such form to a canonical "Al" (explicit alif+lam) so the converter always
   produces the written ال. Hyphens are treated as silent article joiners, never
   as a tatweel. */
const _SUN = "sh|th|dh|[tdrzsSDTZnl]";          // sun-letter romanizations (l included → covers plain al-)
const _PRE = "bi|li|ka|wa|fa|la|ta|sa";         // prepositions the article fuses onto
function expandArticles(raw) {
  return String(raw)
    // collapse 3+ identical vowels from maddah transliterations (yashaaa -> yashaa)
    .replace(/a{3,}/g, "aa").replace(/u{3,}/g, "uu").replace(/i{3,}/g, "ii")
    // C'C (consonant + apostrophe + consonant) is a sukun separator in Quranic tr, never a hamza
    .replace(/([bcdfghjklmnpqrstvwxyz37HSTDZ])'(?=[bcdfghjklmnpqrstvwxyz37HSTDZ])/gi, "$1")
    // hyphen form (optional preposition/space, optional elided 'a'): al- as- bial- bis- wal- "bi as-"
    .replace(new RegExp(`(^|\\s|${_PRE})a?(?:${_SUN})-`, "g"), "$1Al")
    // standalone plain article typed with a space: "al kitaab" / "al misbaahu" -> "Alkitaab" / "Almisbaahu"
    .replace(/(^|\s)[aA]l\s+(?=[a-zA-Z235679'])/g, "$1Al")
    // fused, no hyphen, plain article after a preposition: bialkitab walkitab
    .replace(new RegExp(`(${_PRE})al`, "g"), "$1Al")
    // fused, no hyphen, assimilated sun article after a preposition — the article's
    // 'a' MUST be written (biassayyara), else "sallama"/"kallama" (Form II verbs,
    // same preposition+doubled-sun shape) would be mis-read as articles
    .replace(new RegExp(`(${_PRE})a(${_SUN})\\2`, "g"), "$1Al$2")
    // standalone assimilated sun article: assayyara ashshams annas
    .replace(new RegExp(`(^|\\s)a(${_SUN})\\2`, "g"), "$1Al$2")
    // ال before a word that starts with a vowel: the alif of that word is still
    // written (al-ujra → الأجرة, al-insan → الإنسان), but romanization only carries
    // the vowel, so put the carrier back — otherwise the article eats it
    .replace(/Al(?=[aiueo])/g, "AlA")
    // hyphen before a vowel marks a syllable-initial hamza/alif carrier (wa-innahu, bi-anna, quri-a)
    .replace(/-(?=(?:aa|uu|ii|oo|ee|ou))/g, "A")
    .replace(/-[aiueo]/g, "A")
    // any leftover hyphen is a silent joiner in romanized Arabic, not a kashida
    .replace(/-/g, "");
}
/* Doubled consonant = shadda: "sayyara" → سيّارة, "rabb" → ربّ — the way he'd
   naturally romanize it. Only a token whose output is one Arabic consonant
   triggers it; long-vowel digraphs (aa/ee/oo…) match as their own tokens first
   and ا is excluded, so vowels never double. '*' still works as explicit shadda.
   A word-initial a/i/u/e/o becomes ا — no Arabic word starts with a bare vowel
   mark, and it makes "al..." produce the definite article ال as he'd expect. */
/* ---------- words whose spelling no phonetic rule can reach ----------
   A short list of very frequent words is written with an alif maqṣūra or a
   dagger alif where the sound is a plain long ā (عَلَى, إِلَى, حَتَّى, هَٰذَا), or hides a
   spelling nothing in the sound announces (الله). Typing them the obvious way
   produced عَلا / الا / هاذا — visibly wrong Arabic in the box, however forgiving
   the grader downstream was. إِلَى alone is the object of a third of Sentence
   Practice. Substituted whole-word, before anything else runs. */
const _ORTHO = {
  allah: "الله", allaah: "الله", allahu: "اللهُ", allaahu: "اللهُ",
  // the site's own transliteration elides the alif after a vowel: "rasūlu llāh"
  llah: "الله", llaah: "الله", llahu: "اللهُ", llaahu: "اللهُ",
  // the shadda makes this word round-trip short ("allha"), and people type it that way
  allha: "الله", allaha: "الله", allhu: "اللهُ",
  ana: "أنا", anaa: "أنا",
  ila: "إلى", ilaa: "إلى", ilay: "إلى",
  ala: "على", alaa: "على", "3ala": "على", "3alaa": "على",
  hatta: "حتى", hattaa: "حتى", Hatta: "حتى", Hattaa: "حتى",
  mata: "متى", mataa: "متى",
  hadha: "هذا", hadhaa: "هذا", haadha: "هذا", haadhaa: "هذا",
  hadhihi: "هذه", haadhihi: "هذه",
  dhalika: "ذلك", dhaalika: "ذلك",
  lakin: "لكن", laakin: "لكن", lakinna: "لكنّ", laakinna: "لكنّ",
  "ulaika": "أولئك", "ulaaika": "أولئك", "ula'ika": "أولئك", "ulaa'ika": "أولئك",
  "shay": "شيء", "shay'": "شيء", "shai": "شيء",
};
/* The article is written separately from the word it defines, so "al-hadha"
   style forms still resolve. Anything not in the table falls through to the
   ordinary letter-by-letter conversion. */
function _orthoWord(w) {
  if (!w) return null;
  const lw = w.toLowerCase();
  if (_ORTHO[w] || _ORTHO[lw]) return _ORTHO[w] || _ORTHO[lw];
  const m = /^(?:al-|Al-|l-|al|Al)(.+)$/.exec(w);
  if (m) {
    const k = m[1], lk = k.toLowerCase();
    if (_ORTHO[k] || _ORTHO[lk]) return "ال" + (_ORTHO[k] || _ORTHO[lk]);
  }
  return null;
}
function latinToArabic(text) {
  text = String(text).split(/(\s+)/).map(t => _orthoWord(t) || t).join("");
  text = expandArticles(text);
  const consonant = ch => ch.length === 1 && /[ء-ي]/.test(ch) && ch !== "ا";
  let out = "", i = 0, atStart = true;
  while (i < text.length) {
    let matched = false;
    for (let len = 4; len > 0; len--) {
      const part = text.slice(i, i + len);
      if (LATIN_TO_AR[part]) {
        const ch = LATIN_TO_AR[part];
        i += len;
        // a word may START with a long vowel (أُومِنُ "uuminu", أُوحِي "uuHii"): the
        // carrier alif is still written, so emit it before the long letter too
        if (atStart && /^(aa|uu|ii|oo|ee|ou)$/.test(part)) out += (ch === "ا" ? "ا" : "ا" + ch);
        else if (atStart && /^[aiueo]$/.test(part)) out += "ا";
        else if (consonant(ch) && text.slice(i, i + len) === part) { out += ch + "ّ"; i += len; }
        else out += ch;
        matched = true; atStart = false; break;
      }
    }
    if (!matched) { atStart = /\s/.test(text[i]); out += text[i]; i++; }
  }
  return out;
}
const KB_LAYOUT = [
  ["A", "b", "t", "T", "th", "j", "H", "h", "kh", "d"],
  ["D", "dh", "r", "z", "Z", "s", "S", "sh", "gh", "f"],
  ["q", "k", "l", "m", "n", "w", "y", "Y", "3", "'"],
  ["t:", "A'", "a'", "w'", "y'", "a", "i", "u", "^", "*"],
];

/* ---------- shared nav ---------- */
/* ============================================================================
   THE WEEK — browser glue for js/curriculum.js. Contract: CURRICULUM.md.

   curriculum.js is kept pure (no localStorage, no fetch) so scripts/test-curriculum.js
   can exercise it in node. Everything that touches the device lives here.
   ============================================================================ */
let _curCtxP = null;
function curLoad() {
  if (!_curCtxP) {
    _curCtxP = Promise.all([
      fetch("data/curriculum.json").then(r => r.json()),
      fetch("data/verses.json").then(r => r.json()),
      // the sentence bank is what he actually studies (CURRICULUM.md §5); a page
      // that loads before it exists still works, it just has no sentences to pick
      fetch("data/sentence-bank.json").then(r => r.json()).catch(() => ({ sentences: [] })),
      // measured probability of use — what the interleaved bursts are ranked by
      fetch("data/frequency.json").then(r => r.json()).catch(() => ({ words: {}, cells: [] })),
      // the curated gloss for any word — a vocabulary burst must not show the
      // contextual Qur'anic gloss a bank sentence happens to carry
      fetch("data/lexicon.json").then(r => r.json()).catch(() => ({})),
    ]).then(([curriculum, verses, bank, freq, lexicon]) => ({ curriculum, verses, bank, freq, lexicon }))
      .catch(() => null);
  }
  return _curCtxP;
}
/* The engine groups keys but deliberately doesn't know content NAMES — that
   lives here, where the manifests already are. Used to title objectives and to
   describe exam results in words ("you held Al-Fatiha"). */
function curNameFor(group) {
  let m;
  if ((m = group.match(/^surah:(.+)$/))) {
    const s = QURAN_SURAHS.find(x => x.id === m[1]);
    return s ? `Surah ${s.name}` : "a surah";
  }
  if (group === "qc") return "the Qur'an's most frequent words";
  if (group === "tw") return "words you tapped to learn";
  if ((m = group.match(/^story-(\d+)$/))) {
    const s = STORY_LIST.find(x => x.id === group);
    return s ? s.titleEn : "a story";
  }
  if ((m = group.match(/^ph-(.+)$/))) return (window._PH_NAMES && window._PH_NAMES[m[1]]) || "a set of phrases";
  if ((m = group.match(/^ev-(.+)$/))) return (window._EV_NAMES && window._EV_NAMES[m[1]]) || "an everyday set";
  if ((m = group.match(/^fam-(.+)$/))) {
    const f = FAMILY_LIST.find(x => x.id === m[1]);
    return f ? `the ${f.root} family` : "a root family";
  }
  return "some words";
}

/* Phrase/cluster titles come from data, so they stay right when content changes. */
async function curLoadNames() {
  if (window._PH_NAMES) return;
  window._PH_NAMES = {}; window._EV_NAMES = {};
  try {
    const [ph, ev] = await Promise.all([
      fetch("data/phrases.json").then(r => r.json()),
      fetch("data/everyday.json").then(r => r.json()),
    ]);
    // `title` is the ARABIC heading; `theme` carries the English, often as
    // "Greetings & courtesy — how every exchange opens and closes". An objective
    // wants the short English name, so take the part before the dash.
    const label = g => {
      const th = String(g.theme || "").split(/\s+[—–-]\s+/)[0].replace(/\s*\([^)]*\)\s*$/, "").trim();
      return th || g.title || g.id;
    };
    (ph.groups || []).forEach(g => { window._PH_NAMES[g.id] = label(g); });
    (ev.groups || []).forEach(g => { window._EV_NAMES[g.id] = label(g); });
  } catch (e) { /* names are a nicety; the week still works without them */ }
}

async function curCtx() {
  const base = await curLoad();
  if (!base) return null;
  await curLoadNames();
  return Object.assign({}, base, {
    log: store.get("ats-log", []), srs: getSrs(), progress: getProgress(), now: Date.now(),
    nameFor: curNameFor,
  });
}

/* THE NAV IS HIS, 2026-08-30: "sentences, words, others, progress" — plus
   "there should be a tab of lessons (from preply, which just maintains the
   database of the lessons, what was taught etc)."

   This deliberately breaks the no-new-destination rule that has held since the
   eleven-tab sprawl, because the sprawl was pages nobody asked for; these five
   are the five things he says he works on. Anything else stays behind ⋯ More.

   2026-11-02, his pen note from Say your day: "I want to learn days of the week,
   numbers, directions … create a tab for that where the logical way of organising
   things are grouped together so that I can revise and learn from there … make
   grammar a sub page there." So the Grammar slot became 🗂 Sets (sets.html), and
   Grammar is its first section. */
function renderNav(active) {
  const el = document.createElement("nav");
  el.innerHTML = `
    <a class="brand" href="index.html"><span class="ar">العربية</span><span>Arabic</span></a>
    <a class="link" id="navSync" href="more.html#syncCard" title="Cloud sync">☁</a>
    <span class="spacer"></span>
    <a class="link ${active === "home" || active === "practice" ? "active" : ""}" href="index.html">⚡ Practice</a>
    <a class="link ${active === "chapters" || active === "learn" ? "active" : ""}" href="chapters.html">📖 Chapters</a>
    <a class="link ${active === "sentences" ? "active" : ""}" href="sentences.html">💬 Sentences</a>
    <a class="link ${active === "words" || active === "vocab" ? "active" : ""}" href="words.html">📇 Words</a>
    <a class="link ${active === "quran" ? "active" : ""}" href="quran.html">🕌 Qur'ān</a>
    <a class="link ${active === "sets" || active === "grammar" ? "active" : ""}" href="sets.html">🗂 Sets</a>
    <a class="link ${active === "classes" || active === "teacher" ? "active" : ""}" href="class.html">🧑‍🏫 Teacher</a>
    <a class="link nav-print" id="navPrintWeek" href="weekly.html" title="Browse and print all weekly PDF editions &amp; 10-week book chapters">🖨️ Weekly PDFs</a>
  `;
  if (active === "weekly") {
    const pw = el.querySelector("#navPrintWeek");
    if (pw) pw.classList.add("active");
  }
  document.body.prepend(el);
  wireNavSync(el.querySelector("#navSync"));
  mountNotePen();
  initWordTap();
}

/* ☁ SYNC, BESIDE HOME (his ask, 2026-09-04: "there is lots of circular pages in
   more. make the sync button prominent at the start and next to Home tab.").
   Signed in: the pill reads "☁ Sync" and a tap syncs on the spot, then says so.
   Not signed in: it reads "☁ Sign in", in the accent colour, and takes him to
   the sync card — which now sits at the TOP of More. tracker.js (syncMethod,
   syncNow) loads after app.js, so everything is looked up at tap time. */
function wireNavSync(a) {
  if (!a) return;
  const signedIn = () => typeof syncMethod === "function" && !!syncMethod();
  const paint = () => {
    if (signedIn()) { a.textContent = "☁ Sync"; a.style.color = ""; a.style.fontWeight = ""; a.title = "Sync now"; }
    else { a.textContent = "☁ Sign in"; a.style.color = "var(--accent)"; a.style.fontWeight = "600"; a.title = "Sign in so your progress syncs and the 🎤 hears you"; }
  };
  setTimeout(paint, 0);   // after tracker.js has loaded
  a.onclick = () => {
    // signed in: sync on the way — and STILL open the hub (12 Oct: more / map / learn were unreachable while signed in)
    if (signedIn() && typeof autoSync === "function") { try { autoSync(true); } catch (e) {} }
  };
}

/* ---------- mini phonetic keyboard component ----------
   Attaches under an Arabic answer input: a Latin phonetic box that live-converts,
   plus tap-buttons for direct letter insertion. */
function attachPhoneticInput(container, answerInput) {
  const wrap = document.createElement("div");
  wrap.className = "mini-kb";
  wrap.innerHTML = `
    <input class="phonetic-box" placeholder="type in English letters → عربي (e.g. Alsuwq qaryb)" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
    <div class="ex-row" style="margin-top:6px">
      <button type="button" class="small kb-toggle">⌨ keys</button>
      <span style="font-size:12px;color:var(--muted)">H=ح · kh=خ · th=ث · dh=ذ · sh=ش · gh=غ · 3=ع · S=ص · T=ط · t:/h:=ة · A=ا · aa=ا</span>
    </div>
    <div class="kb-rows" style="display:none"></div>
  `;
  container.appendChild(wrap);
  const toggle = wrap.querySelector(".kb-toggle");
  const phon = wrap.querySelector(".phonetic-box");
  const rows = wrap.querySelector(".kb-rows");

  KB_LAYOUT.forEach(r => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "kb-row";
    r.forEach(k => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = `<span class="k-ar">${LATIN_TO_AR[k]}</span><span class="k-lat">${k}</span>`;
      b.onclick = () => { answerInput.value += LATIN_TO_AR[k]; answerInput.dispatchEvent(new Event("input")); };
      rowDiv.appendChild(b);
    });
    rows.appendChild(rowDiv);
  });
  const space = document.createElement("div");
  space.className = "kb-row";
  const sb = document.createElement("button");
  sb.type = "button";
  sb.style.minWidth = "160px";
  sb.innerHTML = `<span class="k-lat">space</span>`;
  sb.onclick = () => { answerInput.value += " "; };
  const del = document.createElement("button");
  del.type = "button";
  del.innerHTML = `<span class="k-lat">⌫</span>`;
  del.onclick = () => { answerInput.value = answerInput.value.slice(0, -1); };
  space.appendChild(sb); space.appendChild(del);
  rows.appendChild(space);

  toggle.onclick = () => {
    rows.style.display = rows.style.display === "none" ? "block" : "none";
  };
  phon.addEventListener("input", () => {
    answerInput.value = latinToArabic(phon.value);
    answerInput.dispatchEvent(new Event("input"));
  });
}

/* ---------- shared transliteration dock ----------
   A visible Latin box that live-converts (mobile-safe `input` event + the
   digraph-aware latinToArabic) into the currently focused Arabic answer field.
   Only fills Arabic fields (class fill-input or dir=rtl) so English-answer
   fields are never overwritten. Used by every writing surface. */
let _tlDock = null, _tlTarget = null;
function mountTranslitDock(getTarget, forceOpen) {
  const dock = document.getElementById("kbDock");
  if (!dock) return;
  _tlTarget = getTarget;
  if (_tlDock) {
    _tlDock.style.display = forceOpen ? "block" : (_tlDock.style.display === "none" ? "block" : "none");
    if (_tlDock.style.display !== "none") _tlDock.querySelector(".tl-in").focus();
    return;
  }
  const wrap = document.createElement("div");
  wrap.className = "card";
  wrap.style.padding = "10px";
  wrap.innerHTML = `
    <div style="font-size:12.5px;color:var(--muted);margin-bottom:6px">Type in <b>English letters</b> — the Arabic appears as you type. <span style="white-space:nowrap">H=ح · kh=خ · th=ث · dh=ذ · sh=ش · gh=غ · 3=ع · S=ص · T=ط · t:/h:=ة · A=ا · aa=ا</span></div>
    <div class="ex-row">
      <input class="tl-in" placeholder="e.g. Alsuwq qaryb → السوق قريب" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="flex:1;min-width:170px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;font-size:16px">
      <button type="button" class="small tl-clear">clear</button>
      <button type="button" class="small tl-keys">⌨ keys</button>
    </div>
    <div class="tl-preview" dir="rtl" style="font-family:var(--font-ar);font-size:22px;color:var(--accent);min-height:30px;margin-top:6px;text-align:right">…</div>
    <div class="kb-rows tl-rows" style="display:none;margin-top:6px"></div>
  `;
  dock.appendChild(wrap);
  _tlDock = wrap;
  const box = wrap.querySelector(".tl-in");
  const preview = wrap.querySelector(".tl-preview");
  const rows = wrap.querySelector(".tl-rows");
  const fill = () => {
    const ar = latinToArabic(box.value);
    preview.textContent = ar || "…";
    const t = _tlTarget && _tlTarget();
    if (t && (t.classList.contains("fill-input") || t.getAttribute("dir") === "rtl")) {
      t.value = ar; t.dispatchEvent(new Event("input"));
    }
  };
  box.addEventListener("input", fill);
  wrap.querySelector(".tl-clear").onclick = () => { box.value = ""; fill(); box.focus(); };
  wrap.querySelector(".tl-keys").onclick = () => { rows.style.display = rows.style.display === "none" ? "block" : "none"; };
  KB_LAYOUT.forEach(r => {
    const rd = document.createElement("div"); rd.className = "kb-row";
    r.forEach(k => { const b = document.createElement("button"); b.type = "button"; b.innerHTML = `<span class="k-ar">${LATIN_TO_AR[k]}</span><span class="k-lat">${k}</span>`; b.onmousedown = e => e.preventDefault(); b.onclick = () => { box.value += k; fill(); box.focus(); }; rd.appendChild(b); });
    rows.appendChild(rd);
  });
  const extra = document.createElement("div"); extra.className = "kb-row";
  const sp = document.createElement("button"); sp.type = "button"; sp.style.minWidth = "140px"; sp.innerHTML = `<span class="k-lat">space</span>`; sp.onmousedown = e => e.preventDefault(); sp.onclick = () => { box.value += " "; fill(); box.focus(); };
  const del = document.createElement("button"); del.type = "button"; del.innerHTML = `<span class="k-lat">⌫</span>`; del.onmousedown = e => e.preventDefault(); del.onclick = () => { box.value = box.value.slice(0, -1); fill(); box.focus(); };
  extra.appendChild(sp); extra.appendChild(del); rows.appendChild(extra);
  // focusing a different answer field starts a fresh Latin buffer
  document.addEventListener("focusin", e => {
    if (_tlDock && e.target !== box && e.target.classList && (e.target.classList.contains("fill-input") || e.target.getAttribute("dir") === "rtl")) { box.value = ""; preview.textContent = "…"; }
  });
  box.focus();
}

/* ---------- inline live transliteration ----------
   Makes an answer field convert English letters to Arabic AS he types, in the field
   itself — no separate box. A raw-Latin buffer on the element lets digraphs work
   ("k"+"h" → خ) and backspace peel one Latin char at a time. If the browser lacks
   beforeinput the field just stays plain text and the romanized-tolerant grader
   still accepts it, so nothing breaks. Idempotent per element.
   opts.lexicon (Arabic words): light autocorrect — while he types, close or
   completable lexicon words appear as tap-to-fix chips under the field. Never
   auto-replaces, and callers keep answer words (the verb) OUT of the lexicon
   so suggestions can't hand over the graded part. */
function attachInlineTranslit(el, opts) {
  if (!el || el.dataset.tlInline) return;
  el.dataset.tlInline = "1";
  el.setAttribute("dir", "rtl");
  el.setAttribute("autocomplete", "off");
  el.setAttribute("autocorrect", "off");
  el.setAttribute("autocapitalize", "off");
  el.setAttribute("spellcheck", "false");
  // committed = Arabic accepted from a suggestion; raw = Latin still being typed
  let raw = "", committed = "";
  const lex = [...new Set(((opts && opts.lexicon) || []).filter(Boolean))];
  let bar = null;
  const foldW = sugFoldW;
  const suggest = () => {
    if (!lex.length) return;
    if (!bar) {
      bar = document.createElement("div");
      bar.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px;direction:rtl;min-height:0";
      el.insertAdjacentElement("afterend", bar);
    }
    const parts = el.value.split(" ");
    const last = foldW(parts[parts.length - 1]);
    const prev = parts.length >= 2 ? foldW(parts[parts.length - 2]) : "";
    const joined = prev ? prev + last : "";   // "ال مشجد" typed with a space → المشجد
    // lower score = closer match; null = no match
    const scoreAgainst = sugScore;
    let cands = [];
    if (last.length >= 2 || joined.length >= 3) {
      cands = lex.map(w => {
        const wn = foldW(w);
        if (!wn) return null;
        const bare = wn.replace(/^ال/, "");   // مشجد should still find المسجد
        let best = null, span = 1;
        // an exact two-token join ("ال"+"مشجد"→المشجد) is the best possible fix, cost 0
        const sJoin = !joined ? null : (wn === joined ? 0 : scoreAgainst(wn, joined));
        [[scoreAgainst(wn, last), 0, 1],
         [bare !== wn ? scoreAgainst(bare, last) : null, 0.2, 1],
         [sJoin, 0, 2]].forEach(([s, pen, sp]) => {
          if (s !== null && (best === null || s + pen < best)) { best = s + pen; span = sp; }
        });
        // a COMPLETION (he stopped mid-word) and a CORRECTION (he finished the
        // word and got a letter wrong) are different offers, and the ranking
        // below deliberately keeps them apart
        const comp = wn.startsWith(last) || (bare !== wn && bare.startsWith(last));
        return best === null ? null : { w, best, span, comp };
      }).filter(Boolean)
        .sort((a, b) => a.best - b.best || Math.abs(a.w.length - last.length) - Math.abs(b.w.length - last.length))
        .slice(0, 8);
      /* ONE SLOT IS ALWAYS KEPT FOR A CORRECTION. Completions score better than
         corrections by design (a word he is halfway through is usually the word
         he means), but that rule made شَقَّة unreachable: typing "shukka" offered
         شكر, شكرا, شكرًا — three completions of شك — and the word he wanted never
         appeared. So take the top three, and if they are all completions, add the
         best correction behind them. That is the case he reported. */
      const top = cands.slice(0, 3);
      if (cands.length && top.every(c => c.comp)) {
        const fix = cands.find(c => !c.comp);
        if (fix) top.push(fix);
      }
      /* IN A TEST there are no chips at all. The answer's own word is held out
         of the pool on purpose — a chip must never hand him the thing being
         marked — which means every chip that CAN appear is, by construction, a
         different word from the answer. Typing "sarir" for سَرِير offered صبر,
         سعر, صرط; tightening the threshold only changed which wrong words it
         offered (سرر, صورة, صغير), because the folds that make suggestions
         generous also make near-misses look certain. A distractor presented as
         the site's best guess is worse than silence, so in a test it says what
         is actually true instead: roughly right is accepted. */
      cands = opts && opts.strict ? [] : top;
    }
    bar.innerHTML = "";
    // Some callers hold a word back on purpose (Sentence Practice keeps the verb
    // out — it is the thing being proved). Silence there reads as "the
    // suggestions are broken", which is exactly how he reported it, so say so.
    if (!cands.length && opts && opts.heldBackNote && last.length >= 2) {
      const n = document.createElement("span");
      n.style.cssText = "font-size:12.5px;color:var(--muted);direction:ltr";
      n.textContent = opts.heldBackNote;
      bar.appendChild(n);
      return;
    }
    cands.forEach(c => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = c.w;
      b.style.cssText = "font-family:var(--font-ar);font-size:19px;border:1px solid var(--border);background:var(--card);color:var(--accent);border-radius:999px;padding:2px 14px;cursor:pointer";
      b.onmousedown = e => e.preventDefault();
      b.onclick = () => {
        parts.splice(parts.length - c.span, c.span, c.w);
        committed = parts.join(" ");
        raw = "";
        el.value = committed;
        bar.innerHTML = "";
        el.focus();
      };
      bar.appendChild(b);
    });
  };
  const render = () => { el.value = committed + latinToArabic(raw); suggest(); };
  el.addEventListener("beforeinput", e => {
    const expected = committed + latinToArabic(raw);
    if (el.value !== expected) { committed = el.value; raw = ""; }
    const allSelected = el.value.length > 0 && el.selectionStart === 0 && el.selectionEnd === el.value.length;
    if (e.inputType === "insertText" && e.data != null) {
      e.preventDefault();
      if (allSelected) { raw = ""; committed = ""; }
      raw += e.data; render();
    } else if (e.inputType === "deleteContentBackward" || (allSelected && e.inputType === "deleteContentForward")) {
      e.preventDefault();
      if (allSelected) { raw = ""; committed = ""; }
      else if (raw) raw = raw.slice(0, -1);
      else committed = committed.slice(0, -1);
      render();
    } else if (e.inputType === "insertFromPaste" && e.data != null) {
      e.preventDefault();
      if (allSelected) { raw = ""; committed = ""; }
      raw += e.data; render();
    }
    // other input types (line breaks, composition) fall through untouched
  });
  // keep the buffer in sync if code clears the field (e.g. on a new question)
  el.addEventListener("tl-reset", () => { raw = ""; committed = ""; if (bar) bar.innerHTML = ""; });
}

async function loadStory(id) {
  const res = await fetch(`data/${id}.json`);
  if (!res.ok) throw new Error("Story not found: " + id);
  return res.json();
}

/* ---------- fuzzy English answer matching ----------
   Accepts an answer if it shares a meaningful word (or synonym) with the gloss. */
const _EN_STOP = new Set(["he", "she", "it", "they", "we", "you", "i", "the", "a", "an", "of", "is", "are", "was", "were", "to", "in", "and", "for", "with", "his", "her", "their", "its", "who", "that", "this", "one", "be", "been", "do", "did", "does", "will", "shall"]);
const _SYN_GROUPS = [
  ["indeed", "truly", "certainly", "surely", "verily"],
  ["from", "of"],
  ["said", "say", "says", "saying", "tell", "speak"],
  ["upon", "on", "over"],
  ["no", "not", "none", "never", "dont", "doesnt", "didnt", "isnt"],
  ["what", "which"],
  ["every", "all", "each"],
  ["lord", "master", "sustainer", "carer", "cherisher", "nurturer", "caretaker"],
  ["allah", "god"],
  ["people", "mankind", "humanity", "humankind", "nation", "folk", "men"],
  ["book", "scripture"],
  ["path", "way", "road"],
  ["was", "were", "been", "existed"],
  ["except", "but", "unless", "besides", "only"],
  ["to", "towards", "toward"],
  ["punishment", "torment", "penalty"],
  ["earth", "land", "ground"],
  ["sky", "heaven", "heavens"],
  ["great", "tremendous", "mighty", "greatest", "big", "grand", "immense"],
  ["merciful", "mercy", "compassionate", "gracious", "kind"],
  ["forgiving", "forgiver", "forgiveness", "forgive", "forgives", "forgave", "pardon"],
  ["knowing", "knower", "knows", "knew", "knowledge", "aware"],
  ["wise", "wisdom"],
  ["created", "creates", "create", "creation", "creator", "made"],
  ["came", "come", "comes", "arrived"],
  ["gave", "give", "gives", "given"],
  ["believed", "believe", "believers", "believing", "faith", "faithful"],
  ["disbelieved", "disbelieve", "disbelievers", "rejected", "denied"],
  ["soul", "self", "selves", "souls"],
  ["thing", "something"],
  ["truth", "true", "right", "real"],
  ["messenger", "apostle"],
  ["signs", "sign", "verses", "verse"],
  ["fire", "hellfire", "hell"],
  ["garden", "paradise", "gardens"],
  ["guidance", "guide", "guides", "guided"],
  ["prayer", "pray", "prays", "prayers", "salah", "salat"],
  ["life", "living", "alive", "live", "lives"],
  ["death", "dying", "die", "dies", "dead"],
  ["deeds", "deed", "works", "work", "actions", "acts", "done"],
  ["good", "better", "goodness"],
  ["servants", "servant", "slaves", "slave", "worshippers"],
  ["command", "order", "matter", "affair"],
  ["between", "among", "amid"],
  ["after", "afterwards"],
  ["then", "thereafter", "afterwards"],
  ["when", "if", "whenever"],
  ["day", "days"],
  ["worldly", "world", "dunya"],
  ["hereafter", "afterlife"],
  ["wrath", "anger", "angered", "angry", "displeasure", "fury", "wrathed", "rage"],
  ["astray", "lost", "stray", "straying", "strayed", "misguided", "erring", "wandering"],
  ["favor", "favour", "favored", "favoured", "blessed", "blessing", "blessings", "grace", "bounty", "bestowed", "graced"],
  ["straight", "upright", "direct"],
  ["praise", "thanks", "gratitude", "glory", "commendation"],
  ["owner", "sovereign", "king", "possessor", "ruler"],
  ["judgment", "judgement", "recompense", "reckoning", "account", "retribution", "religion"],
  ["worship", "serve", "adore", "devote"],
  ["help", "aid", "assistance", "support", "succor", "succour"],
  ["seek", "ask", "beg", "implore", "request"],
  ["refuge", "protection", "shelter", "sanctuary"],
  ["dawn", "daybreak", "daylight", "morning"],
  ["evil", "harm", "mischief", "wickedness", "bad"],
  ["darkness", "night", "nightfall", "gloom"],
  ["settles", "settled", "falls", "fell", "spreads", "intensifies", "penetrates", "overspreads"],
  ["blowers", "blow", "blowing", "witches", "sorceresses"],
  ["knots", "knot", "ties", "cords"],
  ["envier", "envious", "envies", "envy", "jealous", "jealousy"],
  ["whisperer", "whispers", "whisper", "whispering", "tempter", "promptings"],
  ["retreats", "withdraws", "slinks", "slinker", "hides", "recedes", "sneaking"],
  ["chest", "chests", "breast", "breasts", "bosom", "bosoms"],
  ["eternal", "absolute", "independent", "sufficient"],
  ["beget", "begets", "begat", "begotten", "born", "birth", "fathered", "child", "offspring"],
  ["equal", "comparable", "equivalent", "like", "match", "peer"],
  ["abundance", "abundant", "plenty", "kawthar"],
  ["sacrifice", "slaughter", "immolate"],
  ["hater", "enemy", "foe", "detester"],
  ["severed", "abtar", "disconnected", "bereft"],
  ["time", "age", "era", "epoch", "afternoon"],
  ["loss", "ruin", "losing", "loser", "losers", "perdition"],
  ["patience", "patient", "perseverance", "steadfastness", "endurance"],
  ["urge", "exhort", "encourage", "advise", "counsel", "enjoin", "recommend"],
  ["victory", "triumph", "conquest"],
  ["crowds", "multitudes", "troops", "throngs", "groups", "masses"],
  ["glorify", "exalt", "hallow", "celebrate"],
  ["repentance", "accepting", "relenting"],
  ["perish", "ruined", "doomed", "destroyed"],
  ["wealth", "money", "riches", "property"],
  ["earned", "gained", "acquired"],
  ["blazing", "flaming", "flames", "flame", "fiery"],
  ["wife", "woman", "spouse"],
  ["carrier", "carrying", "bearer", "bearing"],
  ["firewood", "wood", "fuel", "kindling"],
  ["neck", "throat"],
  ["rope", "cord", "twine"],
  ["fiber", "fibre", "masad", "twisted"],
  ["decree", "power", "majesty", "destiny", "grandeur", "qadr"],
  ["months", "month"],
  ["peace", "safety", "security"],
  ["slumber", "drowsiness", "dozing"],
  ["throne", "footstool", "seat", "chair", "kursi"],
  ["tires", "fatigues", "wearies", "burdens", "exhausts"],
  ["preserving", "guarding", "maintaining", "protecting"],
  ["exalted", "supreme", "highest", "lofty"],
];
const _SYN = {};
_SYN_GROUPS.forEach((grp, gi) => grp.forEach(w => {
  if (!_SYN[w]) _SYN[w] = [];
  if (!_SYN[w].includes(gi)) _SYN[w].push(gi);
}));
function _synMatch(a, b) {
  if (a === b) return true;
  const ga = _SYN[a], gb = _SYN[b];
  return !!(ga && gb && ga.some(id => gb.includes(id)));
}

function fuzzyEn(typed, gloss) {
  if (!typed.trim()) return false;
  // parentheticals in a gloss are explainer notes ("(carries the object) You",
  // "we worship (present tense)"), never the meaning itself — don't match against them
  gloss = String(gloss || "").replace(/\([^)]*\)/g, " ");
  // he may offer alternatives himself ("It was/ he was" for كان): every part
  // he offers must be right — a wrong hedge ("day/people") still fails
  const alts = typed.split(/[;,\/]|\bor\b/).map(s => s.trim()).filter(Boolean);
  if (alts.length > 1) return alts.every(a => fuzzyEn(a, gloss));
  const raw = s => s.toLowerCase().replace(/[!.?'’]/g, "").trim();
  const norm = s => s.toLowerCase().replace(/[^a-z\s-]/g, " ").split(/[\s-]+/).filter(w => w && !_EN_STOP.has(w));
  const t = norm(typed), g = norm(gloss);
  // exact match against any gloss part always wins ("he was" for "he was; it was")
  const parts = gloss.toLowerCase().split(/[;,\/]/).map(x => raw(x));
  if (parts.includes(raw(typed))) return true;
  if (!t.length) {
    // answer was all function-words ("was", "in"): accept if it appears inside the gloss
    const r = raw(typed);
    return r.length > 0 && gloss.toLowerCase().includes(r);
  }
  if (!g.length) return false; // handled by the exact-part check above
  if (t.some(w => g.some(gw => _synMatch(w, gw)))) return true; // shares a meaningful word (or synonym)
  // near-miss on a content word: a one-letter typo, or a shared stem (prefix)
  const tw = t, gw = g;
  return tw.some(w => w.length >= 4 && gw.some(x => x.length >= 4 && (editDist(w, x) <= 1 || x.startsWith(w) || w.startsWith(x))));
}

/* ---------- universal SRS card content resolver ----------
   Keys: "story-01:5", "fam-qwl:3", "qc:12", "qw:fatiha:2:1" */
async function resolveCards(keys) {
  const needStories = new Set();
  let needFams = false, needCore = false, needVerses = false, needEv = false, needGrammar = false, needPhrases = false, needChapters = false;
  keys.forEach(k => {
    const sid = k.split(":")[0];
    if (sid === "qc") needCore = true;
    else if (sid === "qw") needVerses = true;
    else if (sid === "gt") needGrammar = true;
    else if (sid === "tw") { /* tapped-word cards resolve from local store */ }
    /* `s:` is the sentence bank and `w:` is form-based — neither is a WORD card,
       and neither is a story. Without this they fell through to the story branch
       and the page fetched data/s.json and data/w.json on every load, 404ing
       twice and silently dropping those keys. Caught in the network trace on
       2026-08-30 while checking the week briefing. */
    else if (sid === "s" || sid === "w" || sid === "qs" || sid === "md" || sid === "lc" || sid === "cls") { /* sentence/card keys: not story cards — prevents 404s on data/md.json, data/lc.json, data/cls.json */ }
    else if (sid === "chap") needChapters = true;
    else if (sid.startsWith("fam-")) needFams = true;
    else if (sid.startsWith("ev-")) needEv = true;
    else if (sid.startsWith("ph-")) needPhrases = true;
    else if (/^story-\d+$/.test(sid)) needStories.add(sid);
  });
  const stories = {};
  const [fams, core, verses, everyday, grammar, phrases, chapters] = await Promise.all([
    needFams ? fetch("data/families.json").then(r => r.json()).then(d => d.families) : null,
    needCore ? fetch("data/quran-core.json").then(r => r.json()).then(d => d.words) : null,
    needVerses ? fetch("data/verses.json").then(r => r.json()).then(d => d.surahs) : null,
    needEv ? fetch("data/everyday.json").then(r => r.json()).then(d => d.groups) : null,
    needGrammar ? fetch("data/grammar.json").then(r => r.json()).then(d => d.patterns) : null,
    needPhrases ? fetch("data/phrases.json").then(r => r.json()).then(d => d.groups) : null,
    needChapters ? fetch("data/chapters.json").then(r => r.json()).then(d => d.chapters).catch(() => null) : null,
    Promise.all([...needStories].map(async id => {
      try { stories[id] = await loadStory(id); } catch (e) { /* removed story */ }
    })),
  ]);
  return keys.map(k => {
    const p = k.split(":");
    let v = null;
    if (p[0] === "gt") {
      // grammar chunk: see the Arabic pattern piece, recall what it does
      const pat = grammar && grammar.find(x => x.id === p[1]);
      const t = pat && pat.test[parseInt(p[2])];
      if (t) v = { ar: t.ar, en: `${t.prompt}${t.hint ? ` (${t.hint})` : ""}`, tr: "", note: "grammar — " + pat.name };
    } else if (p[0] === "tw") {
      const w = store.get("ats-tapwords", {})[p.slice(1).join(":")];
      if (w) v = { ar: w.ar, en: w.en, tr: w.tr, note: w.note || "you tap this one a lot" };
    } else if (p[0] === "qc") {
      const w = core && core[parseInt(p[1])];
      if (w) v = { ar: w.ar, en: w.en, tr: w.tr, note: `≈${w.n}× in the Quran` };
    } else if (p[0] === "qw") {
      const s = verses && verses.find(x => x.id === p[1]);
      const wd = s && s.verses[parseInt(p[2])] && s.verses[parseInt(p[2])].words[parseInt(p[3])];
      if (wd) v = { ar: wd[0], tr: wd[1], en: wd[2], note: `from ${s.nameEn.split("—")[0].trim()} ${s.verses[parseInt(p[2])].ref}` };
    } else if (p[0].startsWith("fam-")) {
      const fam = fams && fams.find(f => "fam-" + f.id === p[0]);
      const m = fam && fam.members[parseInt(p[1])];
      if (m) v = { ar: m.ar, en: m.en, tr: m.tr, note: "root " + fam.root };
    } else if (p[0].startsWith("ev-")) {
      const g = everyday && everyday.find(x => "ev-" + x.id === p[0]);
      const m = g && g.members[parseInt(p[1])];
      if (m) v = { ar: m.ar, en: m.en, tr: m.tr, note: "everyday: " + g.theme.split("—")[0].trim() };
    } else if (p[0] === "chap") {
      const ch = chapters && chapters.find(x => String(x.num) === p[1]);
      const s = ch && ch.sentences && ch.sentences[parseInt(p[2])];
      if (s) v = { ar: s.ar, en: s.en, tr: s.tr || "", note: "Chapter " + ch.num + (s.hint ? " — " + s.hint : "") };
    } else if (p[0].startsWith("ph-")) {
      const g = phrases && phrases.find(x => "ph-" + x.id === p[0]);
      const m = g && g.members[parseInt(p[1])];
      if (m) v = { ar: m.ar, en: m.en, tr: m.tr, note: "phrase: " + g.theme.split("—")[0].trim() };
    } else {
      const st = stories[p[0]];
      const w = st && st.vocab[parseInt(p[1])];
      if (w) v = { ar: w.ar, en: w.en, tr: w.tr, note: w.note };
    }
    return v ? { key: k, v } : null;
  }).filter(Boolean);
}

/* ---------- users ----------
   One site, two learners. The sync worker keeps each email's data, coach
   notes, and sessions fully separate; this map only personalizes the UI. */
const PROFILES = {
  "rkarim88@gmail.com": { name: "Reza", full: "Reza Karim", level: "standard" },
  "sabatarif.15@gmail.com": { name: "Saba", full: "Saba Khan", level: "beginner" },
};
function whoami() {
  const em = store.get("ats-email", null);
  return em && PROFILES[em] ? { email: em, ...PROFILES[em] } : null;
}

/* ---------- mnemonics (💡 memory hooks) ----------
   Optional hooks in data/mnemonics.json — only strong ones exist; most words
   have none by design. Keyed by normalized/al-stripped Arabic; first-word
   fallback covers phrases. */
let MNEM = {};
fetch("data/mnemonics.json").then(r => r.json()).then(d => { MNEM = d; }).catch(() => {});
/* ---------- common synonyms (≈ Also: ...) ----------
   Bidirectional high-frequency MSA & Qur'ānic synonyms in data/synonyms.json.
   Displayed on word cards across index.html, words.html, sets.html, chapters.html,
   class.html, quran.html, and word-tap popovers. */
let SYN_IDX = new Map();
let _synPromise = null;
function _synKeysFor(ar) {
  const keys = [];
  const exact = String(ar || "").trim();
  if (!exact) return keys;
  keys.push(exact);
  const bareFull = stripTashkeel(exact).replace(/[^؀-ۿ\s]/g, "").replace(/\s+/g, " ").trim();
  if (bareFull && bareFull !== exact) keys.push(bareFull);
  const bare = bareFull === "الله" ? bareFull : bareFull.replace(/^ال/, "").trim();
  if (bare && bare !== bareFull) keys.push(bare);
  const normFull = normalizeAr(exact);
  if (normFull && !keys.includes(normFull)) keys.push(normFull);
  const norm = normFull === "الله" ? normFull : normFull.replace(/^ال/, "").trim();
  if (norm && !keys.includes(norm)) keys.push(norm);
  return keys;
}
function _indexSynonyms(data) {
  SYN_IDX = new Map();
  ((data && data.groups) || []).forEach(g => {
    const items = (g && Array.isArray(g.items)) ? g.items.filter(x => x && x.ar) : [];
    if (items.length < 2) return;
    items.forEach(it => {
      _synKeysFor(it.ar).forEach(k => {
        if (!SYN_IDX.has(k)) SYN_IDX.set(k, items);
      });
    });
  });
}
function loadSynonyms() {
  if (_synPromise) return _synPromise;
  _synPromise = fetch("data/synonyms.json")
    .then(r => r.json())
    .then(d => { _indexSynonyms(d); return SYN_IDX; })
    .catch(() => SYN_IDX);
  return _synPromise;
}
loadSynonyms();
function synonymsFor(ar) {
  if (!ar || !SYN_IDX.size) return [];
  const keys = _synKeysFor(ar);
  let group = null;
  for (const k of keys) {
    if (SYN_IDX.has(k)) { group = SYN_IDX.get(k); break; }
  }
  if (!group) return [];
  const selfSet = new Set(keys);
  return group.filter(it => !_synKeysFor(it.ar).some(k => selfSet.has(k)));
}
function synonymHtml(ar, opts) {
  const list = synonymsFor(ar);
  if (!list.length) return "";
  opts = opts || {};
  const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const cls = "s-word-syn" + (opts.compact ? " compact" : "");
  const label = opts.label || "≈ Also:";
  const itemsHtml = list.map(it => {
    const enc = encodeURIComponent(it.ar);
    const trHtml = it.tr ? `<span class="syn-tr">${esc(it.tr)}</span>` : "";
    const tagHtml = it.tag ? `<span class="syn-tag">(${esc(it.tag)})</span>` : "";
    return `<span class="syn-item" onclick="event.stopPropagation(); if(typeof speak==='function') speak(decodeURIComponent('${enc}'), 0.85)" title="Tap to hear synonym"><span class="arabic syn-ar" dir="rtl">${esc(it.ar)}</span>${trHtml}${tagHtml}</span>`;
  }).join(`<span style="color:var(--border-strong)">·</span>`);
  return `<div class="${cls}" onclick="event.stopPropagation()"><span class="syn-lbl">${esc(label)}</span>${itemsHtml}</div>`;
}
/* one word, one card: the alias map, and the strongest card adopted across each group */
fetch("data/aliases.json").then(r => r.json()).then(d => {
  if (!(typeof SRS === "object" && SRS && SRS.setAliases)) return;
  SRS.setAliases((d && d.groups) || {});
  const srs = getSrs();
  const n = SRS.adoptAliases(srs);
  if (n) { store.set("ats-srs", srs); if (typeof logEvent === "function") logEvent({ e: "alias-adopt", n }); }
  if (typeof SRS.refreshDots === "function") SRS.refreshDots();
}).catch(() => {});
function mnemFor(ar) {
  if (!ar) return null;
  const exact = String(ar).trim();
  if (MNEM[exact]) return MNEM[exact];
  const bareFull = stripTashkeel(ar).replace(/[^؀-ۿ\s]/g, "").trim();
  if (MNEM[bareFull]) return MNEM[bareFull];
  const bare = bareFull === "الله" ? bareFull : bareFull.replace(/^ال/, "").trim();
  if (MNEM[bare]) return MNEM[bare];
  const firstRaw = exact.split(/\s+/)[0];
  if (MNEM[firstRaw]) return MNEM[firstRaw];
  const firstFull = stripTashkeel(firstRaw).replace(/[^؀-ۿ\s]/g, "").trim();
  if (MNEM[firstFull]) return MNEM[firstFull];
  const firstWord = firstFull === "الله" ? firstFull : firstFull.replace(/^ال/, "").trim();
  if (MNEM[firstWord]) return MNEM[firstWord];
  const normFull = normalizeAr(ar);
  if (MNEM[normFull]) return MNEM[normFull];
  const norm = normFull === "الله" ? normFull : normFull.replace(/^ال/, "");
  if (MNEM[norm]) return MNEM[norm];
  const firstNormFull = normalizeAr(firstRaw);
  if (MNEM[firstNormFull]) return MNEM[firstNormFull];
  const firstNorm = firstNormFull === "الله" ? firstNormFull : firstNormFull.replace(/^ال/, "");
  return MNEM[firstNorm] || null;
}
/* Put a 💡 in btnHost and a hidden full-width hook row right after tr.
   Call AFTER tr is in the DOM. No-op for words without a hook. */
function mountMnem(tr, btnHost, ar, key) {
  const mn = mnemFor(ar);
  if (!mn || !btnHost) return;
  const b = document.createElement("span");
  b.className = "mnem-btn"; b.title = "memory hook"; b.textContent = " 💡";
  btnHost.appendChild(b);
  const mrow = document.createElement("tr"); mrow.style.display = "none";
  const cell = document.createElement("td"); cell.colSpan = tr.children.length;
  const box = document.createElement("div"); box.className = "mnem-cell"; box.textContent = "💡 " + mn;
  cell.appendChild(box); mrow.appendChild(cell);
  tr.after(mrow);
  b.onclick = e => {
    e.stopPropagation();
    mrow.style.display = mrow.style.display === "none" ? "table-row" : "none";
    if (mrow.style.display !== "none") logEvent({ e: "mnem", key: key || stripTashkeel(ar) });
  };
}

/* ---------- shared bucket bar (✓ know · ↻ soon · ⏳ later · 🚫 retire) ----------
   🚫 must never look like the ✗ used for "got it wrong" on grading surfaces —
   a wrong-answer ✗ tap here would silently retire the word forever. */
function bucketSaidText(id) {
  return ({
    know: "30 days",
    strong: "30 days",
    repeat: "1 day",
    learning: "1 day",
    later: "7 days",
    medium: "7 days",
    weak: "2 days",
    never: "retired",
  })[id] || "saved";
}
function mountBucketBar(slot, key, onSet) {
  if (!slot) return;
  if (typeof SRS === "object" && SRS && typeof SRS.mountRateBar === "function") {
    SRS.mountRateBar(slot, key, { src: "bar", onRate: (g, legacyId) => { if (onSet) onSet(legacyId); } });
    return;
  }
  const bar = document.createElement("div");
  bar.className = "bucket-bar";
  const said = document.createElement("span");
  said.className = "bucket-said";
  const current = bucketOf(key);
  const marked = getSrs()[key] && getSrs()[key].b;
  BUCKETS.forEach(b => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.b = b.id;
    btn.title = b.name;
    btn.textContent = "✓";
    const isMatch = (b.id === current) || (b.id === "strong" && current === "know") || (b.id === "medium" && current === "later") || (b.id === "learning" && current === "repeat");
    if (isMatch && marked) btn.classList.add("sel", b.id === "never" ? "never" : "x");
    btn.onclick = () => {
      setBucket(key, b.id);
      logEvent({ e: "bucket", key, b: b.id });
      [...bar.children].forEach(c => c.classList.remove("sel", "never"));
      btn.classList.add("sel");
      if (b.id === "never") btn.classList.add("never");
      said.textContent = bucketSaidText(b.id);
      said.classList.toggle("never", b.id === "never");
      if (onSet) onSet(b.id);
    };
    bar.appendChild(btn);
  });
  slot.innerHTML = "";
  slot.appendChild(bar);
  slot.appendChild(said);
}

/* ---------- page word-key registry ----------
   A page whose words already have proper SRS cards (story vocab, clusters)
   registers norm → key here, so ＋Learn and the 3-tap seed land on the card
   the curriculum and the homework contract count — not a parallel tw: twin.
   Registering also repairs twins made before the mapping existed: the twin's
   state moves onto the proper key and the twin is dropped. Idempotent and
   re-run on every page load, so a twin resurrected by a stale device's sync
   is cleaned again on the next visit. */
let _pageWordKeys = null;
let _pageVocKeys = null;
let _ambigNorms = null;
let _hasRegisteredWordKeys = false;
if (typeof globalThis !== "undefined") globalThis._hasRegisteredWordKeys = false;
const CROSS_CORPUS_AMBIG_NORMS = new Set([
  "من", "ان", "ملك", "علم", "رزق", "كتب", "عمل", "فلق", "عقد", "دور", "سلم",
  "حي", "يوم", "رحيم", "اخرج", "حمد", "احب", "انت", "اكل", "ذهب", "بيت",
  "رحم", "درس", "شكر", "طلب", "سمع", "نظر", "حسد", "ثمن", "ذكر", "فصل", "قدر",
  "علي", "جنة", "له", "لله", "سعي", "كنس", "اتقي", "ذي", "وجد", "غفر",
  "اغفر", "استغفر", "سجد", "خلق", "امر", "قتل", "نصر", "صبر", "ام", "اذن",
  "اذا", "ثم", "اذهب", "اسمع", "انظر", "اجلس", "اقرا", "استمع", "اسكن", "سكن",
  "يصلي", "صلي", "يحيي", "عم", "عين", "قيمة", "امين", "سنة", "حبا", "لما",
  "ثوب", "بلد", "اخر", "اخرة", "امام", "احد", "اولي", "عشرة", "عشر", "حار",
  "غال", "ه", "ي", "ا", "الي", "الا", "اله", "اعلي", "اوحي", "اعطي", "اي",
  "هدي", "صلاة", "اسم", "اب", "اخ", "مال", "ماله", "رب", "ربهم", "ربك", "ربه",
  "انهم", "لهم", "لنا", "ومن", "وان", "والي", "وانت", "قدمت", "ناديه", "كنتم",
  "كنت", "اكلت", "علمت", "قتلت", "اشتريت", "استيقظت", "تقبل", "اتقوا", "ذات",
  "تبت", "صفا", "مقام", "شعر", "قلب", "نفس", "روح", "حق", "دين"
]);
/* exact norm first; else fold a feminine ة onto its lemma (واسعة → واسع) —
   only as a fallback, so a distinct ة-word with its own card still wins */
function _wordKeyFor(norm) {
  if (!_pageWordKeys || !norm) return null;
  if (_ambigNorms && _ambigNorms.has(norm)) return null;
  return _pageWordKeys[norm] || (norm.endsWith("ة") ? _pageWordKeys[norm.slice(0, -1)] : null) || null;
}
function registerWordKeys(map, vocMap, ambigNorms) {
  _pageVocKeys = vocMap || null;
  _hasRegisteredWordKeys = Boolean(map);
  const mergedAmbig = new Set(CROSS_CORPUS_AMBIG_NORMS);
  if (ambigNorms && typeof ambigNorms[Symbol.iterator] === "function") {
    for (const b of ambigNorms) if (b) mergedAmbig.add(b);
  }
  if (vocMap && typeof normalizeAr === "function") {
    const byBare = new Map();
    Object.keys(vocMap).forEach(vk => {
      const rawBare = normalizeAr(vk);
      const bare = rawBare === "الله" ? rawBare : rawBare.replace(/^ال/, "");
      if (!bare) return;
      if (!byBare.has(bare)) byBare.set(bare, new Set());
      byBare.get(bare).add(vk);
    });
    for (const [b, s] of byBare.entries()) {
      if (s.size > 1) mergedAmbig.add(b);
    }
  }
  _ambigNorms = mergedAmbig;
  if (map && typeof map === "object") {
    const filtered = {};
    for (const k of Object.keys(map)) {
      if (k && map[k] && !_ambigNorms.has(k)) filtered[k] = map[k];
    }
    _pageWordKeys = filtered;
  } else {
    _pageWordKeys = null;
  }
  if (typeof globalThis !== "undefined") {
    globalThis._ambigNorms = _ambigNorms;
    globalThis._hasRegisteredWordKeys = _hasRegisteredWordKeys;
  }
  const srs = getSrs();
  let fixed = 0;
  for (const id of Object.keys(srs)) {
    if (!id.startsWith("tw:")) continue;
    const key = _wordKeyFor(id.slice(3));
    if (!key) continue;
    const twin = srs[id];
    const own = srs[key];
    if (!own) srs[key] = { ...twin, u: Date.now() };
    else if ((twin.box || 0) > (own.box || 0)) { own.box = twin.box; own.u = Date.now(); }
    delete srs[id];
    fixed++;
  }
  if (fixed) {
    store.set("ats-srs", srs);
    logEvent({ e: "tw-adopt", n: fixed });
    if (typeof SRS === "object" && SRS && typeof SRS.refreshDots === "function") SRS.refreshDots();
  }
}
function pageWordKey(disp) {
  const rawDisp = String(disp || "");
  if (_pageVocKeys && typeof vocKey === "function") {
    const vk = vocKey(rawDisp);
    if (vk && _pageVocKeys[vk]) return _pageVocKeys[vk];
    const stripAlShadda = s => String(s || "").replace(/^ال([\u0600-\u06FF])\u0651/, "$1").replace(/^ال/, "");
    const isAllahVk = typeof normalizeAr === "function" && normalizeAr(vk) === "الله";
    const vkBare = isAllahVk ? vk : stripAlShadda(vk);
    if (vkBare && vkBare !== vk && _pageVocKeys[vkBare]) return _pageVocKeys[vkBare];
    // Case-ending, tanwin-alif (مَلَكًا -> مَلَك), and sun-shadda (السُّلَّمُ -> سُلَّم) fallback
    const stem = vk.split(" ").map(w => {
      w = w.replace(/[\u064B\u064C\u064D\u064F\u0650]$/g, "");
      w = w.replace(/\u064B\u0627$/g, "").replace(/\u0627\u064B$/g, "");
      if (/^ال/.test(w) || /\u0629\u064E$/.test(w)) w = w.replace(/\u064E$/g, "");
      return w;
    }).join(" ");
    if (stem && _pageVocKeys[stem]) return _pageVocKeys[stem];
    const isAllahStem = typeof normalizeAr === "function" && normalizeAr(stem) === "الله";
    const stemBare = isAllahStem ? stem : stripAlShadda(stem);
    if (stemBare && stemBare !== stem && _pageVocKeys[stemBare]) return _pageVocKeys[stemBare];
    if (/[\u064B-\u065F\u0670]/.test(rawDisp)) return null;
  }
  const rawNorm = normalizeAr(rawDisp);
  const bare = rawNorm === "الله" ? rawNorm : rawNorm.replace(/^ال/, "");
  if (typeof _ambigNorms !== "undefined" && _ambigNorms && _ambigNorms.has(bare)) return null;
  return _wordKeyFor(bare);
}

/* Hydrate missing chap:N:i SRS entries from real historical chapter test-item & sent-drill log events */
let _cachedChaptersForHydrate = null;
function hydrateChapterHistory(chapters) {
  if (!Array.isArray(chapters) || !chapters.length) return 0;
  if (!(typeof SRS === "object" && SRS && typeof SRS.next === "function")) return 0;
  _cachedChaptersForHydrate = chapters;
  const srs = getSrs();
  const log = store.get("ats-log", []);
  if (!Array.isArray(log) || !log.length) return 0;
  const byId = {};
  chapters.forEach(c => { if (c && c.id) byId[c.id] = c; });
  const preExisting = new Set(Object.keys(srs).filter(k => srs[k] && srs[k].u));
  let hydrated = 0;
  const normEn = s => String(s || "").trim().toLowerCase();
  const events = log.filter(x => x && x.t && ((x.e === "test-item" && x.test === "chapter" && x.chap && x.target) || (x.e === "sent-drill" && x.chap && typeof x.idx === "number"))).slice().sort((a, b) => a.t - b.t);
  events.forEach(ev => {
    const ch = byId[ev.chap];
    if (!ch || !Array.isArray(ch.sentences)) return;
    let idx = typeof ev.idx === "number" ? ev.idx : -1;
    if (idx < 0 && ev.target) {
      const tEn = normEn(ev.target);
      const tAr = normalizeAr(String(ev.target));
      idx = ch.sentences.findIndex(s => normEn(s.en) === tEn || (tAr && normalizeAr(s.ar) === tAr));
    }
    if (idx < 0 || idx >= ch.sentences.length) return;
    const key = `chap:${ch.num}:${idx}`;
    if (preExisting.has(key)) return;
    srs[key] = SRS.next(srs[key] || null, ev.ok ? "yes" : "no", ev.t);
    hydrated++;
  });
  if (hydrated) {
    store.set("ats-srs", srs);
    if (typeof SRS.refreshDots === "function") SRS.refreshDots();
  }
  return hydrated;
}
fetch("data/chapters.json").then(r => r.json()).then(d => {
  if (d && Array.isArray(d.chapters)) hydrateChapterHistory(d.chapters);
}).catch(() => {});
if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("ats-synced", () => {
    if (_cachedChaptersForHydrate) hydrateChapterHistory(_cachedChaptersForHydrate);
  });
}

/* ---------- tap-to-review ----------
   A word you keep tapping for help is a word you don't know. On the 3rd tap
   it quietly joins the review deck: qw/story keys resolve normally; free
   words get a tw:<norm> card whose content lives in ats-tapwords (synced). */
function noteWordTap(opts) {
  const norm = opts.norm || (opts.content && opts.content.ar ? normalizeAr(opts.content.ar).replace(/^ال/, "") : null);
  const id = opts.key || _wordKeyFor(norm) || (norm ? "tw:" + norm : null);
  if (!id) return;
  const counts = store.get("ats-tapcounts", {});
  counts[id] = (counts[id] || 0) + 1;
  store.set("ats-tapcounts", counts);
  if (counts[id] < 3) return;
  const srs = getSrs();
  if (srs[id]) return; // already in the deck
  if (id.startsWith("tw:")) {
    if (!opts.content || !opts.content.en) return; // no known meaning — no useful card
    const words = store.get("ats-tapwords", {});
    words[norm] = { ar: opts.content.ar, en: opts.content.en, tr: opts.content.tr || "", note: opts.content.note || "you tap this one a lot" };
    store.set("ats-tapwords", words);
  }
  srs[id] = { box: 0, due: Date.now() }; // due now → appears in the next Review
  store.set("ats-srs", srs);
  logEvent({ e: "tapseed", key: id });
}

/* ---------- tap any word → meaning + Learn ----------
   One global handler for the whole site: tap/click any Arabic word and a small
   popover shows its meaning (from data/lexicon.json — every gloss the site
   teaches), a 🔊, and "＋ Learn" which puts it straight into the Review deck.
   Inside an active test (an enabled answer box in the same row, or an area
   marked data-nopeek) the meaning stays hidden — no free answers.
   Elements can carry data-qkey="qw:…" so Learn seeds their proper SRS card
   instead of a generic tapped-word card. */
let _lex = null, _lexLoading = null;
function loadLexicon() {
  if (_lex) return Promise.resolve(_lex);
  _lexLoading = _lexLoading || fetch("data/lexicon.json").then(r => r.json()).then(d => (_lex = d)).catch(() => (_lex = {}));
  return _lexLoading;
}
function lexLookup(word) {
  if (!_lex || !word) return null;
  const bare = stripTashkeel(word).replace(/[^؀-ۿ\s]/g, "").trim();
  const n = normalizeAr(word);
  
  function check(str) {
    if (!str || str.length < 2) return null;
    return _lex[str] || _lex[str.replace(/^ال/, "")] || null;
  }

  // 1. Direct match
  let hit = check(bare) || check(n);
  if (hit) return hit;

  // 2. Tanween / accusative alif stripping (e.g. جزيلاً -> جزيل, تماماً -> تمام)
  const noTanBare = bare.replace(/ا$/, "");
  const noTanN = n.replace(/ا$/, "");
  hit = check(noTanBare) || check(noTanN);
  if (hit) return hit;

  // 3. Proclitic prefixes: و (and), ف (so), ب (in/with), ل (for), ك (as/like)
  const prefixRegex = /^[وفبلك]/;
  if (bare.length >= 3 && prefixRegex.test(bare)) {
    const pBare = bare.replace(prefixRegex, "");
    const pN = n.replace(prefixRegex, "");
    hit = check(pBare) || check(pN) || check(pBare.replace(/ا$/, "")) || check(pN.replace(/ا$/, ""));
    if (hit) return hit;
    if (/^ل/.test(bare) && /^[ل]/.test(pBare)) {
      const lilBare = "ال" + pBare.replace(/^ل/, "");
      hit = check(lilBare);
      if (hit) return hit;
    }
  }

  // 4. Attached pronominal suffixes: -ك, -ي, -ه, -ها, -نا, -كم, -هم
  const suffixes = ["كم", "هم", "هن", "كن", "نا", "ها", "ك", "ي", "ه"];
  for (const suf of suffixes) {
    if (bare.endsWith(suf) && bare.length - suf.length >= 2) {
      const stemBare = bare.slice(0, -suf.length);
      const stemN = n.slice(0, -suf.length);
      hit = check(stemBare) || check(stemN);
      if (hit) return hit;
      if (stemBare.endsWith("ت")) {
        const femBare = stemBare.slice(0, -1) + "ة";
        const femN = stemN.slice(0, -1) + "ة";
        hit = check(femBare) || check(femN);
        if (hit) return hit;
      }
    }
  }

  // 5. Compound prefix + suffix stripping (e.g. بِمَعْرِفَتِكَ -> prefix ب + suffix ك -> معرفة)
  if (bare.length >= 4 && prefixRegex.test(bare)) {
    const pBare = bare.replace(prefixRegex, "");
    const pN = n.replace(prefixRegex, "");
    for (const suf of suffixes) {
      if (pBare.endsWith(suf) && pBare.length - suf.length >= 2) {
        const stemBare = pBare.slice(0, -suf.length);
        const stemN = pN.slice(0, -suf.length);
        hit = check(stemBare) || check(stemN);
        if (hit) return hit;
        if (stemBare.endsWith("ت")) {
          const femBare = stemBare.slice(0, -1) + "ة";
          const femN = stemN.slice(0, -1) + "ة";
          hit = check(femBare) || check(femN);
          if (hit) return hit;
        }
      }
    }
  }

  return null;
}
/* Root families travel WITH words (his call, 2026-07-19 — no separate Roots
   destination): every family member is indexed by its normalized form, and
   the tap popover shows the whole family under any of its words.
   Expanded 2026-09-27: Background root system with Arabic morphology
   matcher, word-by-word expandable drawers, and vocabulary sister-word cards. */
let _famIdx = null, _famIdxLoading = null, _famList = [];
function loadFamIdx() {
  if (_famIdx || _famIdxLoading) return _famIdxLoading || Promise.resolve(_famList);
  _famIdxLoading = fetch("data/families.json").then(r => r.json()).then(d => {
    _famIdx = {};
    _famList = d.families || [];
    _famList.forEach(f => {
      // 1. Index by root forms (e.g., "كتب", "ك-ت-ب", "ك ت ب")
      const rBare = normalizeAr(f.root).replace(/\s+/g, "");
      if (rBare) _famIdx[rBare] = f;
      const rSpace = normalizeAr(f.root);
      if (rSpace) _famIdx[rSpace] = f;
      if (f.id) _famIdx[f.id] = f;

      // 2. Index every member word and its normalized forms
      (f.members || []).forEach(m => {
        const norm = normalizeAr(m.ar);
        if (!norm) return;
        if (!_famIdx[norm]) _famIdx[norm] = f;
        const noAl = norm.replace(/^ال/, "");
        if (noAl && !_famIdx[noAl]) _famIdx[noAl] = f;
      });
    });
    return _famList;
  }).catch(() => { _famIdx = {}; _famList = []; return []; });
  return _famIdxLoading;
}

function famLookup(word) {
  if (!_famIdx || !word) return null;
  const n = normalizeAr(word);
  if (!n) return null;

  // 1. Direct hit
  if (_famIdx[n]) return _famIdx[n];

  // 2. Without definite article (الـ)
  const noAl = n.replace(/^ال/, "");
  if (_famIdx[noAl]) return _famIdx[noAl];

  // 3. Strip leading conjunctions/prepositions (و، ف، ب، ل، ك)
  const noPref = n.replace(/^[وفبلك](?:ال)?/, "");
  if (noPref && noPref.length >= 2 && _famIdx[noPref]) return _famIdx[noPref];

  // 4. Try suffix stripping with taa marbuta restoration (e.g., مدرستي -> مدرسة)
  const stripSuffix = base => {
    const m = base.match(/^(.*?)(?:هم|هن|كم|كن|نا|ني|ها|هما|كما|[هيك]|[ويا]ن|ات)$/);
    if (!m) return null;
    let stem = m[1];
    if (stem.endsWith("ت")) stem = stem.slice(0, -1) + "ة";
    return stem;
  };

  const s1 = stripSuffix(noAl);
  if (s1 && _famIdx[s1]) return _famIdx[s1];
  const s2 = stripSuffix(noPref);
  if (s2 && _famIdx[s2]) return _famIdx[s2];

  // 5. 3-letter consonant root matching
  if (n.length === 3 && _famIdx[n]) return _famIdx[n];

  return null;
}

/* Global Root Drawer Controller for Word-by-Word (WBW) */
let _activeWbwDrawer = null;
function toggleWbwRootFamily(scopeId, wIdx, wordEncoded) {
  const wordAr = decodeURIComponent(wordEncoded);
  const fam = famLookup(wordAr);
  if (!fam) return;

  const slot = document.getElementById("wbw-drawer-slot-" + scopeId);
  if (!slot) return;

  const drawerId = "wbw-rfd-" + scopeId + "-" + wIdx;
  const existing = document.getElementById(drawerId);

  // If already open, close it
  if (existing) {
    existing.remove();
    _activeWbwDrawer = null;
    return;
  }

  // Close any other open drawer in this slot
  slot.innerHTML = "";

  const drawer = document.createElement("div");
  drawer.className = "wbw-rf-drawer";
  drawer.id = drawerId;
  drawer.innerHTML = `
    <div class="wbw-rf-head">
      <div class="wbw-rf-title">
        🌿 <b>Root ${fam.root}</b> <span class="wbw-rf-tr">(${fam.rootTr || ""})</span> — <span style="color:var(--muted)">${fam.theme}</span>
      </div>
      <button type="button" class="wbw-rf-close" onclick="closeWbwDrawer('${scopeId}', ${wIdx})" title="Close">✕</button>
    </div>
    <div class="wbw-rf-list">
      ${fam.members.map(m => `
        <div class="wbw-rf-item" onclick="speak('${encodeURIComponent(m.ar)}')" title="Listen to ${m.ar}">
          <span class="arabic wbw-rf-ar" dir="rtl">${m.ar}</span>
          <span class="wbw-rf-en">${m.en}</span>
          <span class="wbw-rf-play">🔊</span>
        </div>
      `).join("")}
    </div>
  `;
  slot.appendChild(drawer);
  _activeWbwDrawer = drawerId;
}

function closeWbwDrawer(scopeId, wIdx) {
  const el = document.getElementById("wbw-rfd-" + scopeId + "-" + wIdx);
  if (el) el.remove();
  _activeWbwDrawer = null;
}

/* Global Root Toggler for Vocabulary (words.html) */
function toggleVocabRootFam(cardIdx) {
  const el = document.getElementById("w-rf-" + cardIdx);
  if (!el) return;
  const isHidden = el.style.display === "none" || !el.style.display;
  el.style.display = isHidden ? "block" : "none";
}

/* Conjugation tables travel with words too (his 2026-07-21 note: every word
   should show "conjugation and present and past form"): conjugations.json
   indexes EVERY past/present form — plus the سـ future and و/ف-prefixed
   Quranic forms (وَقَالُوا، فَقَالَ) — so tapping any of them anywhere on the
   site finds the verb and the popover offers the full table. */
let _conj = null, _conjIdx = null, _conjIdxList = null, _conjById = null, _conjLoading = null;
function loadConj() {
  if (_conjIdx || _conjLoading) return _conjLoading || Promise.resolve();
  _conjLoading = fetch("data/conjugations.json").then(r => r.json()).then(d => {
    _conj = d;
    _conjIdx = {};
    _conjIdxList = {};
    _conjById = {};
    const putc = (n, hit) => {
      if (!n) return;
      if (!_conjIdx[n]) _conjIdx[n] = hit;
      if (!_conjIdxList[n]) _conjIdxList[n] = [];
      _conjIdxList[n].push(hit);
    };
    d.verbs.forEach(v => {
      _conjById[v.id] = v;
      d.persons.forEach(p => {
        putc(normalizeAr(v.past[p.key]), { v, person: p, tense: "past" });
        const pn = normalizeAr(v.pres[p.key]);
        putc(pn, { v, person: p, tense: "pres" });
        putc("س" + pn, { v, person: p, tense: "fut" });
      });
    });
  }).catch(() => { _conjIdx = {}; _conjIdxList = {}; _conjById = {}; });
  return _conjLoading;
}
function conjLookup(word) {
  if (!_conjIdx) return null;
  const n = normalizeAr(word);
  return _conjIdx[n] || _conjIdx[n.replace(/^[وف]/, "")] || null;
}
/* The un-vowelled skeleton is ambiguous: كتب is both كَتَبَ "he wrote" and كُتُب
   "books". That is fine for a tap (you tapped that exact word), but NOT for
   labelling a whole row as a verb — so the vocab strips demand the vowels match. */
function conjLookupStrict(word) {
  const bare = s => String(s).replace(/[ـ\s]/g, "");
  const w = bare(word);
  if (!_conjIdxList) {
    const hit = conjLookup(word);
    if (!hit) return null;
    const forms = [];
    for (const p of (_conj ? _conj.persons : [])) { forms.push(hit.v.past[p.key], hit.v.pres[p.key]); }
    return forms.some(f => bare(f) === w) ? hit : null;
  }
  const n = normalizeAr(word);
  const cands = _conjIdxList[n] || _conjIdxList[n.replace(/^[وف]/, "")] || [];
  for (const hit of cands) {
    for (const p of (_conj ? _conj.persons : [])) {
      if (bare(hit.v.past[p.key]) === w) return { v: hit.v, person: p, tense: "past" };
      if (bare(hit.v.pres[p.key]) === w) return { v: hit.v, person: p, tense: "pres" };
    }
  }
  return null;
}

const _CONJ_EXTRA_FORMS = {
  "قُلْ": { id: "qala", personKey: "anta", tense: "imp" },
  "اِذْهَبْ": { id: "dhahaba", personKey: "anta", tense: "imp" },
  "اذْهَبْ": { id: "dhahaba", personKey: "anta", tense: "imp" },
  "خُذْ": { id: "akhadha", personKey: "anta", tense: "imp" },
  "خُذْنِي": { id: "akhadha", personKey: "anta", tense: "imp" },
  "انْتَظِرْ": { id: "intazara", personKey: "anta", tense: "imp" },
  "اِقْرَأْ": { id: "qaraa", personKey: "anta", tense: "imp" },
  "اقْرَأْ": { id: "qaraa", personKey: "anta", tense: "imp" },
  "يَكُنْ": { id: "kana", personKey: "huwa", tense: "juss" },
  "أَكُنْ": { id: "kana", personKey: "ana", tense: "juss" },
  "تَكُنْ": { id: "kana", personKey: "anta", tense: "juss" },
  "يَقُلْ": { id: "qala", personKey: "huwa", tense: "juss" },
  "أَقُلْ": { id: "qala", personKey: "ana", tense: "juss" },
  "أَعُدْ": { id: "ada", personKey: "ana", tense: "juss" },
  "يَعُدْ": { id: "ada", personKey: "huwa", tense: "juss" }
};
const _CONJ_AUX_IDS = new Set(["kana", "arada"]);

function findRelevantVerb(arText, fallbackPrompt) {
  if (!_conj || !_conjIdx) return null;
  const cleanTok = s => String(s || "").replace(/[ـ\s.،؛؟!«»"'():\[\]←→\/·]/g, "");
  const matchToken = raw => {
    const tok = cleanTok(raw);
    if (!tok || !/[\u0600-\u06FF]/.test(tok)) return null;
    const ex = _CONJ_EXTRA_FORMS[tok];
    if (ex && _conjById && _conjById[ex.id]) {
      return { v: _conjById[ex.id], personKey: ex.personKey, tense: ex.tense, matchedForm: tok };
    }
    const st = conjLookupStrict(tok);
    if (st) return { v: st.v, personKey: st.person && st.person.key, tense: st.tense, matchedForm: tok };
    if (/^سَ/.test(tok)) {
      const stF = conjLookupStrict(tok.slice(2));
      if (stF) return { v: stF.v, personKey: stF.person && stF.person.key, tense: "fut", matchedForm: tok };
    }
    if (/^[وف]َ/.test(tok)) {
      const inner = tok.slice(2);
      const stC = conjLookupStrict(inner) || (/^سَ/.test(inner) ? conjLookupStrict(inner.slice(2)) : null);
      if (stC) return { v: stC.v, personKey: stC.person && stC.person.key, tense: /^سَ/.test(inner) ? "fut" : stC.tense, matchedForm: inner };
    }
    if (/^[أآتين]/.test(tok)) {
      const n = normalizeAr(tok);
      const cands = (_conjIdxList && (_conjIdxList[n] || _conjIdxList[n.replace(/^[وف]/, "")])) || (conjLookup(tok) ? [conjLookup(tok)] : []);
      const seenV = new Set();
      for (const cand of cands) {
        if (!cand || !cand.v || seenV.has(cand.v.id)) continue;
        seenV.add(cand.v.id);
        for (const p of (_conj.persons || [])) {
          const pr = cleanTok(cand.v.pres[p.key]);
          const juss = pr.replace(/\u064F$/, "\u0652");
          const subj = pr.replace(/\u064F$/, "\u064E");
          const plSubj = pr.replace(/\u0648\u0646\u064E$/, "\u0648\u0627");
          if (tok === juss || tok === subj || tok === plSubj) {
            return { v: cand.v, personKey: p.key, tense: "pres", matchedForm: tok };
          }
        }
      }
    }
    const mObj = tok.match(/^(.+?)(نِي|كَ|كِ|هُمْ|هَا|هُ)$/);
    if (mObj) {
      const stO = conjLookupStrict(mObj[1]);
      if (stO) return { v: stO.v, personKey: stO.person && stO.person.key, tense: stO.tense, matchedForm: mObj[1] };
    }
    return null;
  };
  const scanText = txt => {
    if (!txt) return null;
    let firstAux = null;
    const toks = String(txt).split(/\s+/);
    for (const raw of toks) {
      const hit = matchToken(raw);
      if (!hit) continue;
      if (_CONJ_AUX_IDS.has(hit.v.id) && !firstAux) { firstAux = hit; continue; }
      return hit;
    }
    return firstAux;
  };
  return scanText(arText) || (fallbackPrompt ? scanText(fallbackPrompt) : null);
}

function relevantVerbConjHtml(hit, opts) {
  if (!hit || !hit.v) return "";
  const v = hit.v;
  const o = opts || {};
  const cur = hit.tense === "past" ? v.past[hit.personKey]
    : hit.tense === "pres" ? v.pres[hit.personKey]
    : hit.tense === "fut" ? ("سَ" + v.pres[hit.personKey])
    : hit.matchedForm;
  const vf = (form, isCur) => {
    const tr = typeof translitAr === "function" ? translitAr(form) : "";
    const enc = encodeURIComponent(form).replace(/'/g, "%27");
    return `<span class="ar-inline" dir="rtl" style="cursor:pointer;${isCur ? "font-weight:700;text-decoration:underline;text-decoration-color:var(--accent);" : ""}" onclick="event.stopPropagation(); speak('${enc}', 0.85)" title="Tap to listen${tr ? ": " + tr : ""}">${form}</span>`;
  };
  const trOf = form => (typeof translitAr === "function" ? translitAr(form) : "");
  const rootDisp = String(v.root || "").replace(/\s+/g, "-");
  const head = `<div>🔁 <b><span class="ar-inline" dir="rtl">${v.past3} / ${v.pres3}</span></b> (<i>${v.en}</i>${rootDisp ? ` · root <span class="ar-inline" dir="rtl">${rootDisp}</span>` : ""})${o.footerLinksHtml ? " " + o.footerLinksHtml : ""}</div>`;
  let body = "";
  if (o.patId === "who-acts") {
    body = `<div style="margin-top:3px"><b>We (نَحْنُ — نَـ, no tail):</b> Pres ${vf(v.pres.nahnu, cur === v.pres.nahnu)} (<i>${trOf(v.pres.nahnu)}</i>) · Past ${vf(v.past.nahnu, cur === v.past.nahnu)} · Fut ${vf("سَ" + v.pres.nahnu, cur === ("سَ" + v.pres.nahnu))} &nbsp;|&nbsp; <b>They (هُمْ — ـُونَ / ـُوا):</b> Pres ${vf(v.pres.hum, cur === v.pres.hum)} (<i>${trOf(v.pres.hum)}</i>) · Past ${vf(v.past.hum, cur === v.past.hum)} · Fut ${vf("سَ" + v.pres.hum, cur === ("سَ" + v.pres.hum))}</div>`;
  } else if (o.patId === "past-tu") {
    body = `<div style="margin-top:3px"><b>I (أَنَا) across tenses:</b> Past ${vf(v.past.ana, true)} (<i>${trOf(v.past.ana)}</i> — "I ${v.pastEn}") ← Pres ${vf(v.pres.ana, cur === v.pres.ana)} (<i>${trOf(v.pres.ana)}</i>) → Fut ${vf("سَ" + v.pres.ana, cur === ("سَ" + v.pres.ana))} (<i>${trOf("سَ" + v.pres.ana)}</i>) · Negate past: <span class="ar-inline" dir="rtl">مَا ${v.past.ana}</span> (never ✗ <span class="ar-inline" dir="rtl">لَا ${v.past.ana}</span>)</div>`;
  } else {
    body = `<div style="margin-top:3px"><b>Present:</b> I ${vf(v.pres.ana, cur === v.pres.ana)} (<i>${trOf(v.pres.ana)}</i>) · you/she ${vf(v.pres.anta, cur === v.pres.anta)} · he ${vf(v.pres.huwa, cur === v.pres.huwa)} · we ${vf(v.pres.nahnu, cur === v.pres.nahnu)} · they ${vf(v.pres.hum, cur === v.pres.hum)}</div>`
      + `<div style="margin-top:2px"><b>Past:</b> I ${vf(v.past.ana, cur === v.past.ana)} (<i>${trOf(v.past.ana)}</i>) · he ${vf(v.past.huwa, cur === v.past.huwa)} · she ${vf(v.past.hiya, cur === v.past.hiya)} · we ${vf(v.past.nahnu, cur === v.past.nahnu)} · they ${vf(v.past.hum, cur === v.past.hum)} &nbsp;·&nbsp; <b>Future:</b> I ${vf("سَ" + v.pres.ana, cur === ("سَ" + v.pres.ana))} · they ${vf("سَ" + v.pres.hum, cur === ("سَ" + v.pres.hum))}</div>`;
  }
  const persons = (_conj && _conj.persons) || [];
  const tbl = persons.length ? `
    <details style="margin-top:4px" onclick="event.stopPropagation()">
      <summary style="cursor:pointer;font-size:12px;color:var(--accent);font-weight:500">All 8 persons of <span class="ar-inline" dir="rtl">${v.past3}</span> ▾</summary>
      <div style="overflow-x:auto;margin-top:4px">
        <table style="width:100%;border-collapse:collapse;font-size:12.5px">
          <thead><tr style="border-bottom:1px solid var(--border);text-align:left;color:var(--muted)"><th>Person</th><th style="text-align:right">Past</th><th style="text-align:right">Present</th><th style="text-align:right">Future</th></tr></thead>
          <tbody>
            ${persons.map(p => {
              const pa = v.past[p.key], pr = v.pres[p.key], fu = "سَ" + pr;
              const me = p.key === hit.personKey;
              return `<tr style="border-bottom:1px solid var(--border-subtle, #eff1f4);${me ? "font-weight:600;background:var(--accent-soft, rgba(51,102,204,0.06));" : ""}">
                <td style="padding:3px 6px">${p.en}</td>
                <td style="padding:3px 6px;text-align:right">${vf(pa, cur === pa)} <span style="font-size:11px;color:var(--muted)"><i>${trOf(pa)}</i></span></td>
                <td style="padding:3px 6px;text-align:right">${vf(pr, cur === pr)} <span style="font-size:11px;color:var(--muted)"><i>${trOf(pr)}</i></span></td>
                <td style="padding:3px 6px;text-align:right">${vf(fu, cur === fu)} <span style="font-size:11px;color:var(--muted)"><i>${trOf(fu)}</i></span></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
        <div style="font-size:11.5px;color:var(--muted);margin-top:4px;line-height:1.4">Covers ~97% of everyday speech (incl. <span class="ar-inline" dir="rtl">أَنْتِ</span> for Saba). Need duals (<span class="ar-inline" dir="rtl">هُمَا / أَنْتُمَا</span>) or fem. plurals (<span class="ar-inline" dir="rtl">هُنَّ / أَنْتُنَّ</span>)? <a href="sets.html#lc-arabic-persons" onclick="event.stopPropagation()" style="color:var(--accent)">8 vs 14 Persons card →</a></div>
      </div>
    </details>` : "";
  return head + body + tbl;
}
/* Verbs earn a visible line in the vocab tables, not just a popover you have to
   know to tap (his 2026-08-05 note: "i still dont see words with conjugations
   and present past future ... should be encouraged"). Past · present · future
   sit in the open; the eight persons are one tap away. */
/* His 2026-08-07 asks, all in one place: readable headings, transliteration on
   every form ("this is something i struggle with"), and BOLD the persons worth
   internalising first — the rest stay visible but dimmed. */
const CONJ_FOCUS = ["huwa", "ana", "anta", "hiya", "nahnu", "hum"];
function conjStripHTML(hit, opts) {
  const v = hit.v, noEn = !!(opts && opts.noEn); // noEn: the row is a test — don't leak the meaning
  const ar = s => `<span class="arabic" dir="rtl" style="font-size:16px;color:var(--ink)">${s}</span>`;
  const cell = s => `${ar(s)}<div class="conj-tr">${translitAr(s)}</div>`;
  return `<div class="conj-strip">
    <span class="conj-line">🔁 <b>past</b> ${ar(v.past3)} <i class="conj-tr-inline">${translitAr(v.past3)}</i> · <b>present</b> ${ar(v.pres3)} <i class="conj-tr-inline">${translitAr(v.pres3)}</i> · <b>future</b> ${ar("سَ" + v.pres3)} <i class="conj-tr-inline">sa-${translitAr(v.pres3)}</i></span>
    <a href="#" class="conj-more">all 8 persons ▾</a>
    <div class="conj-table" style="display:none">
      <table>
        <thead><tr><th></th><th>past</th><th>present</th></tr></thead>
        <tbody>${(_conj ? _conj.persons : []).map(p => {
          const cls = [p.key === (hit.person && hit.person.key) ? "me" : "", CONJ_FOCUS.includes(p.key) ? "focus" : "dim"].filter(Boolean).join(" ");
          return `<tr${cls ? ` class="${cls}"` : ""}>
          <td>${p.en}</td>
          <td>${cell(v.past[p.key])}</td>
          <td>${cell(v.pres[p.key])}</td></tr>`;
        }).join("")}</tbody>
      </table>
      <div class="conj-fut">future = ${ar("سَـ")} + present — ${ar("سَ" + v.pres.ana)} <i class="conj-tr-inline">sa-${translitAr(v.pres.ana)}</i>${noEn ? "" : ` “I will ${v.base}”`}</div>
      <div class="conj-pattern">the pattern — <b>past</b> = verb + ending: ‑a <i>he</i> · ‑tu <i>I</i> · ‑ta <i>you</i> · ‑at <i>she</i> · ‑nā <i>we</i> · ‑ū <i>they</i> &nbsp; <b>present</b> = prefix + verb: ya‑ <i>he</i> · a‑ <i>I</i> · ta‑ <i>you</i> · ta‑ <i>she</i> · na‑ <i>we</i> · ya‑…‑ūna <i>they</i>. Ordered by frequency — the top rows matter most.</div>
    </div>
  </div>`;
}
/* Build the strip row under one table row. Shared by both mounts below. */
function attachConjRow(tr, hit, colSpan, opts) {
  if (!tr || tr.dataset.conjDone) return null;
  tr.dataset.conjDone = "1";
  const row = document.createElement("tr");
  row.className = "conj-row";
  const td = document.createElement("td");
  td.colSpan = colSpan || 5;
  td.innerHTML = conjStripHTML(hit, opts);
  row.appendChild(td);
  tr.after(row);
  const more = td.querySelector(".conj-more"), tbl = td.querySelector(".conj-table");
  more.onclick = e => {
    e.preventDefault();
    e.stopPropagation(); // review rows reveal their English on row-click — don't trigger that
    const open = tbl.style.display !== "none";
    tbl.style.display = open ? "none" : "block";
    more.textContent = open ? "all 8 persons ▾" : "hide ▴";
    if (!open) logEvent({ e: "conj-open", verb: hit.v.id, from: (opts && opts.from) || "table" });
  };
  return row;
}
/* Attach the strip to one row whose Arabic isn't in the DOM (Ears/Write rows hide
   it — it's the answer) or is a phrase rather than the target word. */
function mountConjFor(tr, word, colSpan, opts) {
  if (!tr || !word) return Promise.resolve();
  return loadConj().then(() => {
    const hit = conjLookupStrict(word);
    if (hit) attachConjRow(tr, hit, colSpan, opts);
  });
}
/* Attach the strip to every row of a vocab table whose Arabic is a known verb.
   Called after the table is built; loads the conjugation index on demand. */
function mountConjRows(tbody, colSpan, opts) {
  if (!tbody) return Promise.resolve();
  return loadConj().then(() => {
    [...tbody.querySelectorAll("tr")].forEach(tr => {
      if (tr.dataset.conjDone) return;
      const arCell = tr.querySelector(".ar-cell");
      if (!arCell) return;
      const word = (arCell.textContent || "").trim().split(/\s+/)[0];
      const hit = word && conjLookupStrict(word);
      if (hit) attachConjRow(tr, hit, colSpan, opts);
    });
  });
}
const _AR_CH = /[؀-ۿ]/;
const _AR_WORD_SPLIT = /([؀-ۿ]+)/g;
const HL_COLORS = ["yellow", "green", "blue", "pink", "orange"];
window._activeHlPen = null;

function getWordHighlights() {
  return store.get("ats-highlights", {});
}
function getWordHighlightColor(word, altWord) {
  const hls = getWordHighlights();
  const n1 = normalizeAr(word || "");
  if (n1 && hls[n1] && hls[n1].color) return hls[n1].color;
  const n2 = altWord ? normalizeAr(altWord) : "";
  if (n2 && !/\s/.test(n2) && hls[n2] && hls[n2].color) return hls[n2].color;
  return "";
}
function setWordHighlight(word, color, altWord) {
  const n1 = normalizeAr(word || "");
  if (!n1) return "";
  const hls = getWordHighlights();
  const cur = getWordHighlightColor(word, altWord);
  const next = (!color || cur === color) ? "" : color;
  const now = Date.now();
  const applyKey = k => {
    if (!k || /\s/.test(k)) return;
    if (next) hls[k] = { color: next, ar: word, u: now };
    else delete hls[k];
  };
  applyKey(n1);
  if (altWord) applyKey(normalizeAr(altWord));
  store.set("ats-highlights", hls);
  logEvent({ e: "word-hl", ar: n1, color: next || "none" });
  applyWordHighlights();
  return next;
}
function toggleHlPen(color) {
  window._activeHlPen = (window._activeHlPen === color) ? null : (color || null);
  document.querySelectorAll(".hl-toolbar .hl-dot").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.hlc === (window._activeHlPen || ""));
  });
}
function renderHlToolbarHtml() {
  const cur = window._activeHlPen || "";
  return `<span class="hl-toolbar" title="Pick a highlighter colour then tap any Arabic word (or tap any word to colour from its popup)">
    <span class="hl-label">🖍️ Highlight:</span>
    ${HL_COLORS.map(c => `<button type="button" class="hl-dot hl-dot-${c}${cur === c ? " active" : ""}" data-hlc="${c}" onclick="toggleHlPen('${c}')" title="Highlight words in ${c}"></button>`).join("")}
    <button type="button" class="hl-dot hl-dot-clear" data-hlc="" onclick="toggleHlPen(null)" title="Turn off 1-tap highlighter pen">✕</button>
  </span>`;
}
function applyWordHighlights(root) {
  if (typeof document === "undefined") return;
  const base = root || document;
  const hls = getWordHighlights();
  const containers = base.querySelectorAll
    ? base.querySelectorAll(".p-ar, .s-ar, .w-ar, .ar-cell")
    : [];
  containers.forEach(el => {
    if (!el.dataset.hlWrapped) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let tn;
      while ((tn = walker.nextNode())) {
        if (tn.parentElement && tn.parentElement.closest(".ar-w,button,a,script,style,.tr-sub,.inline-tr,.cite")) continue;
        if (_AR_CH.test(tn.nodeValue)) textNodes.push(tn);
      }
      textNodes.forEach(node => {
        const parts = node.nodeValue.split(_AR_WORD_SPLIT);
        if (parts.length <= 1) return;
        const frag = document.createDocumentFragment();
        parts.forEach(part => {
          if (_AR_CH.test(part) && !/^[؟،؛]+$/.test(part)) {
            const span = document.createElement("span");
            const clean = part.replace(/[؟،؛.!,:«»"()[\]]/g, "");
            const norm = normalizeAr(clean || part);
            span.className = "ar-w";
            span.dataset.hlw = norm;
            span.textContent = part;
            frag.appendChild(span);
          } else if (part) {
            frag.appendChild(document.createTextNode(part));
          }
        });
        if (node.parentNode) node.parentNode.replaceChild(frag, node);
      });
      el.dataset.hlWrapped = "1";
    }
    el.querySelectorAll(".ar-w").forEach(span => {
      const norm = span.dataset.hlw || normalizeAr(span.textContent);
      const entry = hls[norm];
      const c = entry && entry.color ? entry.color : "";
      HL_COLORS.forEach(col => span.classList.remove("ar-hl-" + col));
      if (c && HL_COLORS.includes(c)) {
        span.classList.add("ar-hl", "ar-hl-" + c);
      } else {
        span.classList.remove("ar-hl");
      }
    });
  });
}
function wordAtPoint(x, y) {
  if (document.elementFromPoint) {
    const el = document.elementFromPoint(x, y);
    const wEl = el && el.closest && el.closest(".ar-w");
    if (wEl && _AR_CH.test(wEl.textContent)) return wEl.textContent.replace(/[؟،؛.!,:«»"()[\]]/g, "").trim();
  }
  let node = null, off = 0;
  if (document.caretRangeFromPoint) {
    const r = document.caretRangeFromPoint(x, y);
    if (r) { node = r.startContainer; off = r.startOffset; }
  } else if (document.caretPositionFromPoint) {
    const p = document.caretPositionFromPoint(x, y);
    if (p) { node = p.offsetNode; off = p.offset; }
  }
  if (!node || node.nodeType !== 3) return null;
  const text = node.textContent;
  let a = off, b = off;
  while (a > 0 && _AR_CH.test(text[a - 1])) a--;
  while (b < text.length && _AR_CH.test(text[b])) b++;
  const w = text.slice(a, b).trim();
  if (!_AR_CH.test(w) || a === b) return null;

  try {
    const range = document.createRange();
    range.setStart(node, a);
    range.setEnd(node, b);
    const rects = range.getClientRects();
    const pad = 4;
    let hit = false;
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      if (x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad) {
        hit = true;
        break;
      }
    }
    if (!hit) return null;
  } catch (_) {
    return null;
  }

  return w;
}
let _wordPop = null;
function closeWordPop() { if (_wordPop) { _wordPop.remove(); _wordPop = null; } }
/* "he ___s" label for a verb base: go→goes, be→is, seek help→seeks help */
function en3sg(base) {
  if (base === "be") return "is";
  return String(base).replace(/^(\S+)/, w => /(o|ch|sh|ss|x|z)$/.test(w) ? w + "es" : w + "s");
}
function showWordPop(word, x, y, o) {
  closeWordPop();
  const hit = o.hit;
  const disp = hit ? hit[0] : word;
  const properKey = o.qkey || pageWordKey(disp);
  const already = !!getSrs()[properKey || ("tw:" + normalizeAr(disp).replace(/^ال/, ""))];
  const canLearn = true;
  const pop = document.createElement("div");
  pop.id = "wordPop";
  pop.style.cssText = "position:fixed;z-index:95;background:var(--card,#fff);color:var(--ink,#222);border:1px solid var(--border,#ddd);border-radius:14px;padding:12px 16px;box-shadow:0 8px 28px rgba(0,0,0,.18);max-width:250px;font-family:var(--font-ui,sans-serif);font-size:14px;text-align:center";
  pop.innerHTML = `
    <div class="arabic" dir="rtl" style="font-size:26px;line-height:1.6">${disp}</div>
    ${hit && hit[1] ? `<div style="color:var(--muted,#888);font-style:italic;font-size:12.5px">${hit[1]}</div>` : ""}
    ${o.hideMeaning
      ? `<div style="color:var(--muted,#888);font-size:12.5px;margin-top:4px">meaning hidden — you're mid-test 🤫</div>`
      : hit ? `<div style="font-weight:600;margin-top:4px">${hit[2]}</div>`
            : `<div style="color:var(--muted,#888);font-size:12.5px;margin-top:4px">Tap ＋ Learn to add this word to your review deck</div>`}
    ${!o.hideMeaning && o.syns && o.syns.length ? `<div style="border-top:1px dashed var(--border,#ddd);margin-top:8px;padding-top:7px;text-align:left">${synonymHtml(disp, { compact: true })}</div>` : ""}
    ${!o.hideMeaning && o.mnem ? `<div style="border-top:1px dashed var(--border,#ddd);margin-top:8px;padding-top:7px;font-size:12.5px;color:var(--muted,#888);text-align:left">💡 ${o.mnem}</div>` : ""}
    ${!o.hideMeaning && o.fam ? `<div style="border-top:1px dashed var(--border,#ddd);margin-top:8px;padding-top:7px;font-size:12.5px;color:var(--muted,#888)">
      🌿 root <b dir="rtl" class="arabic" style="font-size:14px">${o.fam.root.split("(")[0].trim()}</b> —
      ${o.fam.members.slice(0, 5).map(m => `<span style="white-space:nowrap"><span class="arabic" dir="rtl" style="font-size:16px;color:var(--ink,#222)">${m.ar}</span> <span style="font-size:11.5px">${m.en}</span></span>`).join(" · ")}
      <a href="vocab.html?fam=${o.fam.id}" style="color:var(--accent,#0d7a5f);display:inline-block">study the family →</a></div>` : ""}
    ${!o.hideMeaning && o.conj ? `<div style="border-top:1px dashed var(--border,#ddd);margin-top:8px;padding-top:7px;font-size:12.5px;color:var(--muted,#888)">
      🔁 <span class="arabic" dir="rtl" style="font-size:16px;color:var(--ink,#222)">${o.conj.v.past3}</span> ${o.conj.v.pastEn} ·
      <span class="arabic" dir="rtl" style="font-size:16px;color:var(--ink,#222)">${o.conj.v.pres3}</span> ${en3sg(o.conj.v.base)} —
      this form: <b>${o.conj.person.en} + ${({ past: "past", pres: "present", fut: "future" })[o.conj.tense]}</b>
      <a href="#" class="wp-conj" style="color:var(--accent,#0d7a5f);display:inline-block">full table ▾</a>
      <div class="wp-conjtable" style="display:none;max-height:38vh;overflow-y:auto;margin-top:6px">
        <table style="width:100%;border-collapse:collapse;font-size:12px">
          <tr style="color:var(--muted,#888)"><td style="padding:2px 4px"></td><td style="padding:2px 4px;text-align:center">past</td><td style="padding:2px 4px;text-align:center">present</td></tr>
          ${(_conj ? _conj.persons : []).map(p => `<tr style="border-top:1px solid var(--border,#eee)${p.key === o.conj.person.key ? ";background:rgba(13,122,95,.08)" : ""}">
            <td style="padding:3px 4px;white-space:nowrap"><span class="arabic" dir="rtl" style="font-size:14px;color:var(--ink,#222)">${p.ar}</span> <span style="font-size:10.5px">${p.en}</span></td>
            <td class="arabic" dir="rtl" style="padding:3px 4px;font-size:16px;color:var(--ink,#222);text-align:center">${o.conj.v.past[p.key]}</td>
            <td class="arabic" dir="rtl" style="padding:3px 4px;font-size:16px;color:var(--ink,#222);text-align:center">${o.conj.v.pres[p.key]}</td>
          </tr>`).join("")}
        </table>
        <div style="margin-top:4px;font-size:11.5px">future = <span class="arabic" dir="rtl" style="font-size:14px;color:var(--ink,#222)">سَـ</span> + present — <span class="arabic" dir="rtl" style="font-size:14px;color:var(--ink,#222)">سَ${o.conj.v.pres.ana}</span> I will ${o.conj.v.base}</div>
      </div></div>` : ""}
    <div style="display:flex;gap:8px;justify-content:center;margin-top:10px">
      <button type="button" class="wp-say" style="border:1px solid var(--border,#ddd);background:transparent;border-radius:10px;padding:6px 12px;cursor:pointer;font-size:15px">🔊</button>
      ${canLearn ? `<button type="button" class="wp-learn" ${already ? "disabled" : ""} style="border:none;background:var(--accent,#0d7a5f);color:#fff;border-radius:10px;padding:6px 14px;cursor:pointer;font-weight:600">${already ? "✓ in your deck" : "＋ Learn"}</button>` : ""}
    </div>
    <div class="wp-hl-row" style="display:flex;gap:7px;justify-content:center;align-items:center;margin-top:9px;padding-top:8px;border-top:1px dashed var(--border,#ddd)">
      <span style="font-size:11.5px;color:var(--muted,#888);margin-right:2px">🖍️</span>
      ${HL_COLORS.map(c => `<button type="button" class="hl-dot hl-dot-${c}${getWordHighlightColor(word, disp) === c ? " active" : ""}" data-hlc="${c}" title="Highlight ${c}"></button>`).join("")}
      <button type="button" class="hl-dot hl-dot-clear" data-hlc="" title="Clear highlight" style="${getWordHighlightColor(word, disp) ? "" : "opacity:.4"}">✕</button>
    </div>`;
  document.body.appendChild(pop);
  const place = () => {
    const r = pop.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(x - r.width / 2, innerWidth - r.width - 8)) + "px";
    pop.style.top = Math.max(8, y + 16 + r.height > innerHeight ? y - r.height - 12 : y + 16) + "px";
  };
  place();
  pop.querySelector(".wp-say").onclick = () => speak(disp, 0.75);
  pop.querySelectorAll(".wp-hl-row .hl-dot").forEach(btn => {
    btn.onclick = () => {
      const next = setWordHighlight(word, btn.dataset.hlc || null, disp);
      pop.querySelectorAll(".wp-hl-row .hl-dot").forEach(b => {
        if (b.dataset.hlc) b.classList.toggle("active", b.dataset.hlc === next);
        else b.style.opacity = next ? "1" : ".4";
      });
    };
  });
  const cj = pop.querySelector(".wp-conj");
  if (cj) cj.onclick = e => {
    e.preventDefault();
    const t = pop.querySelector(".wp-conjtable");
    const open = t.style.display !== "none";
    t.style.display = open ? "none" : "block";
    cj.textContent = open ? "full table ▾" : "hide table ▴";
    place();
    if (!open) logEvent({ e: "conj-open", verb: o.conj.v.id, form: normalizeAr(disp) });
  };
  const lb = pop.querySelector(".wp-learn");
  if (lb && !already) lb.onclick = () => {
    const srs = getSrs();
    let id = properKey;
    if (!id) {
      const norm = normalizeAr(disp).replace(/^ال/, "");
      id = "tw:" + norm;
      const words = store.get("ats-tapwords", {});
      if (!words[norm]) {
        const enVal = hit ? hit[2] : disp;
        const trVal = (hit && hit[1]) || (typeof translitAr === "function" ? translitAr(disp) : "");
        words[norm] = { ar: disp, en: enVal, tr: trVal, note: "you chose to learn this" };
        store.set("ats-tapwords", words);
      }
    }
    if (!srs[id]) { srs[id] = { box: 0, due: Date.now() }; store.set("ats-srs", srs); }
    logEvent({ e: "tap-learn", key: id });
    lb.textContent = "✓ in your Review deck";
    lb.disabled = true;
  };
  _wordPop = pop;
}
function initWordTap() {
  if (document.body.dataset.wordtap) return;
  document.body.dataset.wordtap = "1";
  document.addEventListener("click", async e => {
    if (e.target.closest("#wordPop")) return;
    if (e.target.closest("input,textarea,select,button,a,label,[contenteditable],nav,#notePen,#noteOverlay")) { closeWordPop(); return; }
    const word = wordAtPoint(e.clientX, e.clientY);
    if (!word) { closeWordPop(); return; }
    await Promise.all([loadLexicon(), loadFamIdx(), loadConj(), loadSynonyms()]);
    const hit = lexLookup(word);
    if (window._activeHlPen) setWordHighlight(word, window._activeHlPen, hit && hit[0]);
    const fam = famLookup(word);
    const conj = conjLookup(word);
    const mnem = mnemFor(word);
    const syns = synonymsFor((hit && hit[0]) || word);
    const row = e.target.closest("tr");
    const tested = e.target.closest("[data-nopeek]") || (row && row.querySelector("input:not([disabled])"));
    const qEl = e.target.closest("[data-qkey]");
    showWordPop(word, e.clientX, e.clientY, { hit, fam, conj, mnem, syns, hideMeaning: !!tested, qkey: qEl && qEl.dataset.qkey });
    logEvent({ e: "wtap", ar: normalizeAr(word), hit: !!hit, ...(conj ? { conj: conj.v.id } : {}), ...(tested ? { hidden: true } : {}) });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeWordPop(); });
  window.addEventListener("scroll", closeWordPop, { passive: true });
  applyWordHighlights();
  if (typeof MutationObserver !== "undefined") {
    let hlQueued = false;
    const obs = new MutationObserver(() => {
      if (hlQueued) return;
      hlQueued = true;
      requestAnimationFrame(() => { hlQueued = false; applyWordHighlights(); });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
}

/* ---------- ✏️ note to coach: floating pen on every page ----------
   Open format — the learner writes anything; the note carries where they
   were (page, headings, any selected text). Saved as a `note` log event,
   synced with everything else; the nightly coach reads and answers via the
   dashboard notes. */
/* A phone photo is 1-3MB — far too big to ride inside the log blob, which is
   rewritten on every sync. Shrink to something readable-but-small first, then
   the upload stores it under its own key and the note keeps just the id. */
function shrinkImage(file, maxPx = 1400, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, maxPx / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => b ? resolve(b) : reject(new Error("encode-failed")), "image/jpeg", quality);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode-failed")); };
    img.src = url;
  });
}

async function uploadNoteImage(blob) {
  const r = await wReq("/image", { method: "POST", body: blob, headers: { "Content-Type": "image/jpeg" } });
  if (!r.ok) throw new Error("upload-" + r.status);
  const j = await r.json();
  if (!j.id) throw new Error("no-id");
  return j.id;
}

function mountNotePen() {
  if (document.getElementById("notePen")) return;
  const btn = document.createElement("button");
  btn.id = "notePen"; btn.type = "button"; btn.title = "Write a note to your coach"; btn.textContent = "✏️";
  document.body.appendChild(btn);
  btn.onclick = () => {
    if (document.getElementById("noteOverlay")) return;
    const who = whoami();
    // capture context BEFORE the overlay steals focus/selection
    const h = document.querySelector("main h1, main h2");
    const ctx = {
      url: location.pathname.split("/").pop() + location.search,
      title: h ? h.textContent.trim().slice(0, 80) : document.title.slice(0, 80),
      view: [...document.querySelectorAll("main h2")].slice(0, 3).map(x => x.textContent.trim().slice(0, 60)),
      sel: (window.getSelection() + "").trim().slice(0, 160) || undefined,
    };
    const recent = store.get("ats-log", []).filter(x => x.e === "note").slice(-2);
    // photos travel through the sync Worker, so they need a Worker session
    const canPhoto = typeof syncMethod === "function" && syncMethod() === "google";
    const MAX_SHOTS = 6;
    const ov = document.createElement("div");
    ov.id = "noteOverlay";
    ov.innerHTML = `
      <div class="note-box">
        <h3 style="margin:0 0 4px">✏️ Note to your coach</h3>
        <p style="font-size:12.5px;color:var(--muted);margin:0 0 8px">Anything at all — “this confused me”, “too hard”, “more like this”. Your coach reads these nightly, sees exactly what you were looking at, and replies in the dashboard notes.</p>
        <textarea id="noteText" rows="4" placeholder="${who ? `What's on your mind, ${who.name}?` : "What's on your mind?"}"></textarea>
        ${canPhoto ? `
        <div id="noteShots" class="note-shots"></div>
        <div class="ex-row" style="margin-top:8px;align-items:center">
          <button class="small" id="notePhoto" type="button">📷 Add a photo</button>
          <span style="font-size:12px;color:var(--muted)">or paste / drag one in — a lesson page, a worksheet, anything</span>
        </div>
        <input type="file" id="noteFile" accept="image/*" multiple style="display:none">` : ""}
        <div class="ex-row" style="margin-top:8px">
          <button class="primary" id="noteSave" type="button">Send to coach</button>
          <button class="small" id="noteCancel" type="button">Cancel</button>
        </div>
        <div id="noteErr" style="margin-top:8px;font-size:12.5px;color:var(--red)"></div>
        ${recent.length ? `<div style="margin-top:10px;font-size:12px;color:var(--muted)">Recent: ${recent.map(n => `“${(n.text || "").slice(0, 48)}”${n.imgs ? " 📷" : ""} ✓`).join(" · ")}</div>` : ""}
      </div>`;
    document.body.appendChild(ov);
    const box = ov.querySelector(".note-box");
    const errEl = document.getElementById("noteErr");
    const shots = [];
    const closeOv = () => { shots.forEach(s => URL.revokeObjectURL(s.url)); ov.remove(); };

    const renderShots = () => {
      const el = document.getElementById("noteShots");
      if (!el) return;
      el.innerHTML = shots.map((s, i) =>
        `<span class="note-shot"><img src="${s.url}" alt="attached photo ${i + 1}"><button type="button" class="shot-x" data-i="${i}" title="Remove">×</button></span>`).join("");
      el.querySelectorAll(".shot-x").forEach(b => {
        b.onclick = () => { const i = +b.dataset.i; URL.revokeObjectURL(shots[i].url); shots.splice(i, 1); renderShots(); };
      });
    };
    /* Shrinking a phone photo takes a moment. Send must WAIT for it, or a note
       sent quickly after dropping would silently arrive without the picture. */
    let queued = 0, shotQueue = Promise.resolve();
    const setBusy = on => {
      const b = document.getElementById("noteSave");
      if (!b) return;
      b.disabled = on;
      b.textContent = on ? "Preparing photo…" : "Send to coach";
    };
    const addFiles = files => {
      const pics = [...files].filter(f => f && /^image\//.test(f.type))
        .slice(0, Math.max(0, MAX_SHOTS - shots.length - queued));
      if (!pics.length) return;
      errEl.textContent = "";
      queued += pics.length;
      setBusy(true);
      shotQueue = shotQueue.then(async () => {
        for (const f of pics) {
          try { const blob = await shrinkImage(f); shots.push({ blob, url: URL.createObjectURL(blob) }); }
          catch (e) { errEl.textContent = "One of those images couldn't be read — try another."; }
          queued--;
        }
        renderShots();
        if (queued === 0) setBusy(false);
      });
    };

    if (canPhoto) {
      const fileInput = document.getElementById("noteFile");
      document.getElementById("notePhoto").onclick = () => fileInput.click();
      fileInput.onchange = () => { addFiles(fileInput.files); fileInput.value = ""; };
      document.getElementById("noteText").addEventListener("paste", e => {
        const pics = [...((e.clipboardData && e.clipboardData.items) || [])]
          .filter(i => i.type && i.type.startsWith("image/")).map(i => i.getAsFile()).filter(Boolean);
        if (!pics.length) return;
        e.preventDefault();
        addFiles(pics);
      });
      box.addEventListener("dragover", e => { e.preventDefault(); box.classList.add("drag"); });
      box.addEventListener("dragleave", e => { if (e.target === box) box.classList.remove("drag"); });
      box.addEventListener("drop", e => { e.preventDefault(); box.classList.remove("drag"); addFiles(e.dataTransfer.files); });
    }

    ov.onclick = e => { if (e.target === ov) closeOv(); };
    document.getElementById("noteCancel").onclick = closeOv;
    document.getElementById("noteText").focus();
    document.getElementById("noteSave").onclick = async () => {
      await shotQueue; // a photo still being prepared must never be left behind
      const text = document.getElementById("noteText").value.trim();
      if (!text && !shots.length) return;
      const saveBtn = document.getElementById("noteSave");
      const imgs = [];
      if (shots.length) {
        // upload BEFORE logging, so a failure can never leave a note pointing at nothing
        saveBtn.disabled = true;
        saveBtn.textContent = shots.length > 1 ? `Sending ${shots.length} photos…` : "Sending photo…";
        errEl.textContent = "";
        try { for (const s of shots) imgs.push(await uploadNoteImage(s.blob)); }
        catch (err) {
          saveBtn.disabled = false; saveBtn.textContent = "Send to coach";
          errEl.textContent = "The photo didn't upload — check your connection and press send again. Nothing you typed is lost.";
          return;
        }
      }
      logEvent({ e: "note", text: text.slice(0, 2000), ctx, user: who ? who.name : undefined, ...(imgs.length ? { imgs } : {}) });
      const connected = typeof syncMethod === "function" && !!syncMethod();
      if (connected && typeof autoSync === "function") {
        saveBtn.disabled = true;
        saveBtn.textContent = "Sending to cloud…";
        const synced = await autoSync(true);
        box.innerHTML = synced
          ? `<p style="font-size:15px;margin:0">✓ Sent to your coach${who ? ", " + who.name : ""}${imgs.length ? ` — photo${imgs.length > 1 ? "s" : ""} attached` : ""}.</p>`
          : `<p style="font-size:15px;margin:0">✓ Saved on this device${who ? ", " + who.name : ""} — cloud sync will retry automatically when online.</p>`;
      } else {
        box.innerHTML = `<p style="font-size:15px;margin:0">✓ Saved on this device${who ? "" : " — sign in on Account so your coach receives it in the cloud"}.</p>`;
      }
      setTimeout(closeOv, 1800);
    };
  };
}

/* ---------- OFFLINE PACK (2026-09-03) ----------
   His ask tonight: "is it possible that the website works offline at least in
   batches? maybe a quick open and then it loads some stuff for me to use it with
   patchy internet connection." Pages and data already live in the service
   worker's CORE; the CLIPS were the gap — every 🔊 fetched its mp3 on demand,
   and on a patchy connection that fetch fails and speak() falls to the phone's
   voice, which has no Arabic ("the audio didn't work on mobile"). So a page
   open now warms the audio cache with every clip the material in front of him
   would play: the home page packs this week's lessons, their sentences and the
   whole homework contract; a cluster or story page packs itself. Six at a time,
   in the background, never blocking. The cache is the one sw.js already serves
   cache-first, so a packed clip plays with no signal at all. */
const PACK_CACHE = "ats-audio-v1";   // MUST equal AUDIO_CACHE in sw.js — a different name is a cache the worker never reads
async function offlinePack(texts, onProgress) {
  if (!window.caches || !navigator.onLine) return { n: 0, total: 0, fetched: 0, skipped: true };
  try { await _audioManLoading; } catch (e) {}
  const urls = [...new Set((texts || []).filter(Boolean).map(t => {
    const f = _audioFileFor(String(t));
    return f && !f.real ? f.src : null;   // a real recitation is remote and cross-origin — not ours to pack
  }).filter(Boolean))];
  let cache; try { cache = await caches.open(PACK_CACHE); } catch (e) { return { n: 0, total: urls.length, fetched: 0, skipped: true }; }
  let n = 0, fetched = 0;
  const one = async url => {
    try {
      if (await cache.match(url)) { n++; }
      else { const r = await fetch(url); if (r.ok) { await cache.put(url, r); n++; fetched++; } }
    } catch (e) { /* patchy — the next open tries again */ }
    if (onProgress) onProgress(n, urls.length);
  };
  const q = urls.slice();
  await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) await one(q.shift()); }));
  return { n, total: urls.length, fetched, skipped: false };
}

/* ---------- QURAN OFFLINE PACK ----------
   Packs real recitation clips (everyayah.com, Alafasy) into AUDIO_CACHE (PACK_CACHE)
   so the Qur'an by ear and Cold listen work fully offline during commutes and flights.
   Cross-origin responses are cached with CORS support matching sw.js. */
async function offlinePackQuran(surahIds, onProgress) {
  if (!window.caches || !navigator.onLine) return { n: 0, total: 0, fetched: 0, skipped: true };
  let cache;
  try { cache = await caches.open(PACK_CACHE); } catch (e) { return { n: 0, total: 0, fetched: 0, skipped: true }; }

  let versesData = null;
  try {
    const res = await fetch("data/verses.json");
    versesData = await res.json();
  } catch (e) { return { n: 0, total: 0, fetched: 0, skipped: true }; }

  let surahs = versesData.surahs || [];
  if (surahIds && surahIds.length) {
    const idSet = new Set(surahIds.map(x => String(x)));
    surahs = surahs.filter(s => idSet.has(s.id) || idSet.has(String(s.n)));
  }

  const urls = [];
  surahs.forEach(s => {
    (s.verses || []).forEach(v => {
      const ayahN = parseInt(v.ref.split(":")[1]);
      urls.push(recitationUrl(s.n, ayahN));
    });
  });

  const uniqueUrls = [...new Set(urls)];
  let n = 0, fetched = 0;
  const one = async url => {
    try {
      if (await cache.match(url)) {
        n++;
      } else {
        const r = await fetch(url, { mode: "cors" });
        if (r.ok || r.type === "opaque") {
          await cache.put(url, r);
          n++;
          fetched++;
        }
      }
    } catch (e) {}
    if (onProgress) onProgress(n, uniqueUrls.length);
  };

  const q = uniqueUrls.slice();
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (q.length) await one(q.shift());
  }));

  return { n, total: uniqueUrls.length, fetched, skipped: false };
}

async function getQuranOfflineStatus(surahId) {
  if (!window.caches) return { total: 0, cached: 0, isReady: false };
  try {
    const cache = await caches.open(PACK_CACHE);
    const res = await fetch("data/verses.json");
    const versesData = await res.json();
    let surahs = versesData.surahs || [];
    if (surahId) {
      surahs = surahs.filter(s => s.id === surahId || String(s.n) === String(surahId));
    }
    let total = 0, cached = 0;
    for (const s of surahs) {
      for (const v of (s.verses || [])) {
        total++;
        const ayahN = parseInt(v.ref.split(":")[1]);
        const hit = await cache.match(recitationUrl(s.n, ayahN));
        if (hit) cached++;
      }
    }
    return { total, cached, isReady: total > 0 && cached === total };
  } catch (e) {
    return { total: 0, cached: 0, isReady: false };
  }
}
/* the words behind a set of card keys — from the sentence bank first (the same
   text the lessons show), then the data files for keys the bank never met */
async function packTextsForKeys(keys, ctx) {
  const out = [];
  const byKey = new Map();
  ((ctx && ctx.bank && ctx.bank.sentences) || []).forEach(s => (s.words || []).forEach(w => {
    if (!w.key) return;
    [w.key].concat(w.keys || []).forEach(k => { if (!byKey.has(k)) byKey.set(k, w); });
  }));
  const need = { ev: new Set(), ph: new Set(), story: new Set() };
  (keys || []).forEach(k => {
    const w = byKey.get(k);
    if (w) { out.push(w.ar, w.en); return; }
    let m;
    if ((m = k.match(/^ev-(.+):(\d+)$/))) need.ev.add(m[1]);
    else if ((m = k.match(/^ph-(.+):(\d+)$/))) need.ph.add(m[1]);
    else if ((m = k.match(/^(story-\d+):(\d+)$/))) need.story.add(m[1]);
  });
  const J = f => fetch(f).then(r => r.json()).catch(() => null);
  if (need.ev.size) { const d = await J("data/everyday.json"); ((d && d.groups) || []).forEach(g => { if (need.ev.has(g.id)) (g.members || []).forEach(w => out.push(w.ar, w.en)); }); }
  if (need.ph.size) { const d = await J("data/phrases.json"); ((d && d.groups) || []).forEach(g => { if (need.ph.has(g.id)) (g.members || []).forEach(w => out.push(w.ar, w.en)); }); }
  for (const id of need.story) { const d = await J(`data/${id}.json`); if (d) { (d.vocab || []).forEach(w => out.push(w.ar, w.en)); (d.sentences || []).forEach(s => out.push(s.ar, s.en)); } }
  return out;
}

const _INLINE_AR_CHARS = "\\u0600-\\u06FF\\u0750-\\u077F\\uFB50-\\uFDFF\\uFE70-\\uFEFF";
const _INLINE_AR_ATOM = `(?:<(?:b|strong)>[${_INLINE_AR_CHARS}]+<\\/(?:b|strong)>|[${_INLINE_AR_CHARS}]+)`;
const _INLINE_AR_CONT = `<code\\b[^>]*>[\\s\\S]*?<\\/code>|<(span|div|p|b|strong|td|th|a)\\b[^>]*\\bclass="[^"]*\\b(?:arabic|ar-inline|lc-ex-ar|lc-tl-ar|lc-ar-title|lc-lane-badge|w-ar|s-ar-text)\\b[^"]*"[^>]*>[\\s\\S]*?<\\/\\2>|<!--[\\s\\S]*?-->`;
const _INLINE_AR_RUN = `${_INLINE_AR_ATOM}(?:(?:[\\s\\/،؛؟!ـ]+|…|\\.{2,3})(?=${_INLINE_AR_ATOM})|${_INLINE_AR_ATOM})*`;
const _INLINE_AR_RE = new RegExp(`(${_INLINE_AR_CONT})|(${_INLINE_AR_RUN})|(<[^>]+>)`, "gi");

function enhanceInlineArabic(html) {
  const src = String(html == null ? "" : html);
  if (!/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(src)) return src;
  return src.replace(_INLINE_AR_RE, (full, _cont, _contTag, arRun) =>
    arRun ? `<span class="ar-inline" dir="rtl">${arRun}</span>` : full
  );
}

/* ---------- AI Tutors & Learner Dossier Export ---------- */
function generateLearnerDossierMarkdown(currentContext) {
  const rawState = store.get("ats-srs", store.get("ats-words", {}));
  const wordsState = Object.assign({}, rawState);
  if (typeof window !== "undefined" && window.SRS && typeof window.SRS.adoptAliases === "function") {
    try { window.SRS.adoptAliases(wordsState); } catch (e) {}
  }
  const log = store.get("ats-log", []);

  let totalTracked = 0, solidCount = 0, learningCount = 0, weakCount = 0, retiredCount = 0;
  let greenDots = 0, amberDots = 0, redDots = 0;
  const now = Date.now();
  const hasMastery = typeof window !== "undefined" && window.SRS && typeof window.SRS.masteryState === "function";
  Object.keys(wordsState).forEach(k => {
    const item = wordsState[k];
    if (!item) return;
    totalTracked++;
    const b = (item.box !== undefined) ? item.box : 0;
    if (item.retired || item.b === "never") retiredCount++;
    else if (b >= 3 || item.b === "know" || item.b === "strong") solidCount++;
    else if (b >= 1 || item.b === "learning" || item.b === "medium") learningCount++;
    else weakCount++;
    if (hasMastery) {
      const lvl = window.SRS.masteryState(k, { srs: wordsState, now }).level;
      if (lvl === "green") greenDots++;
      else if (lvl === "amber") amberDots++;
      else if (lvl === "red") redDots++;
    }
  });

  const masteredChapTests = log.filter(x => x.e === "chap-test" && x.pass).length;
  const masteredClasses = log.filter(x => (x.e === "preply-test" || x.e === "preply-mastery") && x.pass).length;

  const me = (typeof whoami === "function" && whoami()) || { name: "Reza", full: "Reza Karim", email: "rkarim88@gmail.com" };
  let md = `# Learner Context & Pedagogical Dossier — ${me.full || me.name}\n\n`;
  md += `> **Instruction for AI Tutors (ChatGPT, Claude, Voice Mode & Custom GPTs):**\n`;
  md += `> You are ${me.name}'s personal Arabic conversation tutor. Keep your voice replies strictly to 1–2 short sentences in clear Modern Standard Arabic (MSA) with full vowels (tashkeel). Never monologue or lecture. Prompt him to speak, and drill natural variations of target sentences.\n\n`;
  md += `## 1. Learner Profile & Real-Time Stats\n`;
  md += `- **Learner:** ${me.full || me.name}${me.email ? ` (${me.email})` : ""} — ${me.email === "rkarim88@gmail.com" ? "Senior investment manager with a young family & demanding job (high-yield 5–10 min windows; warm, zero-guilt consistency support)" : "beginner, learning alongside family"}\n`;
  md += `- **Ranked Goals:** (1) Understand Qur'an by ear (Qari: Mishary Rashid Alafasy), (2) Spoken MSA conversation\n`;
  md += `- **Educational Governance (Headmaster Model — Sole AI Teacher):** Preply is paused for now; the AI Coach on site = Headmaster, Primary Teacher, Motivator & Mentor controlling 100% of curriculum via Practice & Commute sessions, with AI Voice sessions serving as Reza's active spoken sparring partner under the Headmaster's syllabus\n`;
  md += `- **SRS Status (${totalTracked} tracked cards):** ${solidCount} solid (Box ≥3 / Know), ${retiredCount} retired effortless, ${learningCount} active learning, ${weakCount} need review${hasMastery ? ` · Live Earned Mastery Dots: ${greenDots} 🟢 green, ${amberDots} 🟡 amber, ${redDots} 🔴 red` : ""}\n`;
  md += `- **Milestones Cleared:** ${masteredChapTests} chapters mastered, ${masteredClasses} teacher lessons mastered\n\n`;

  md += `## 2. Active Curriculum Domains & Known Vocabulary\n`;
  md += `- **Archived Preply Unit 1 & Past Sunday Lessons (Preply Paused):**\n`;
  md += `  - *Trip to the Village (11 Oct):* breakfast foods (eggs بَيْض, dates تَمْر, walnuts جَوْز, glass of milk كُوب حَلِيب, bread خُبْز, cheese جُبْن), shopping on the way (chicken دَجَاج, fish سَمَك, salad سَلَطَة, ghee سَمْن, sugar سُكَّر), meal (وَجْبَة), legumes (بُقُولِيَّات), ordinals (first الأَوَّل, second الثَّانِي, third الثَّالِث), clock (6 o'clock السَّادِسَة, 8 o'clock الثَّامِنَة), past tense board sentences (-tu: قَرَأْتُ، صَلَّيْتُ، أَكَلْتُ، شَرِبْتُ، ذَهَبْتُ، عُدْتُ، سَاعَدْتُ), Qur'anic pairs (punishment عِقَاب / عَذَاب, first/last أَوَّل / آخِر, triumph فَوْز / نَصْر, famine day 90:14 إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ)\n`;
  md += `  - *Housing & The Flat:* flat (شَقَّة), building (عِمَارَة), floor (طَابِق / دَوْر), lift/elevator (مِصْعَد), bedroom (غُرْفَة نَوْم), living room (غُرْفَة جُلُوس), kitchen (مَطْبَخ), bathroom (حَمَّام), bed (سَرِير), sofa (أَرِيكَة), oven (فُرْن), fridge (ثَلَّاجَة), curtain (سِتَارَة), cupboards (خَزَائِن), rug (سَجَّادَة), days of the week (السبت..الجمعة), maternal relatives (خال، خالة، خالان)\n`;
  md += `  - *Daily Routine & Chores (27 Sep):* work day (يَوْم العَمَل), day off (يَوْم العُطْلَة), wake early (أَسْتَيْقِظُ مُبَكِّرًا), wake late (مُتَأَخِّرًا), clothes (مَلَابِس), wash (أَغْسِلُ), return (أَعُودُ), breakfast (الفَطُور), newspaper (صَحِيفَة), help (أُسَاعِدُ), sweep (كَنَس), dishes (أَطْبَاق), tidy (أُرَتِّبُ), party (حَفْلَة), trip (رِحْلَة), sleep (أَنَامُ), now (الآن), but I (لَكِنَّنِي), because I (لِأَنَّنِي)\n`;
  md += `  - *Protection Concepts (Falaq & Nas, 27 Sep):* refuge (أَعُوذُ), daybreak (الْفَلَق), nightfall (غَاسِق), penetrating darkness (وَقَبَ), knots (عُقَد), envier (حَاسِد), King (مَلِك), whisperer (الْوَسْوَاس), whispers (يُوَسْوِسُ), slinker (الْخَنَّاس), chests (صُدُور)\n`;
  md += `- **Core High-Frequency Verbs:** يَبْحَثُ عَنْ (looks for), يَسْكُنُ / أَسْكُنُ (lives), تَتَكَلَّمُ / أَتَكَلَّمُ (speaks), فَهِمَ / أَفْهَمُ (understands), نَسِيتُ (forgot), أَرَادَ / يُرِيدُ / أُرِيدُ (wants), سَأَلَ / يَسْأَلُ (asks), عَلِمَ / يَعْلَمُ (knows) vs عَلَّمَ / يُعَلِّمُ (teaches), يَشْرَبُ / أَشْرَبُ (drinks), يَقْرَأُ / قَرَأْتُ (reads), ذَهَبَ / ذَهَبُوا / يَذْهَبُ / يَذْهَبُونَ / سَأَذْهَبُ (goes across all persons including هُمْ plural), أَسْتَيْقِظُ (I wake up), أَعُودُ (I return), أُسَاعِدُ (I help), أُرَتِّبُ (I arrange/tidy — priority slip), كَنَس (sweeping)\n`;
  md += `- **Core High-Frequency Frames:** Greetings (*السَّلَامُ عَلَيْكُمْ*), Wants (*أُرِيدُ أَنْ*), Directions (*أَيْنَ*), Price & Shopping (*كَمِ السِّعْرُ*), Time & Routine (*مَتَى* / *فِي السَّاعَةِ*), Possession (*عِنْدِي*), Repair (*لَمْ أَفْهَمْ، تَكَلَّمْ بِبُطْءٍ*), Worship & Mosque (*أَيْنَ مَكَانُ الوُضُوءِ*)\n`;
  md += `- **Qur'an Surahs & Mosque Listening:** 13 Salah Surahs (Al-Fatiha 1, Ayat al-Kursi 2:255, Al-Qadr 97, Al-Asr 103, Al-Fil 105, Quraysh 106, Al-Ma'un 107, Al-Kawthar 108, Al-Kafirun 109, An-Nasr 110, Al-Masad 111, Al-Ikhlas 112, Al-Falaq 113, An-Nas 114) + 4-Layer Qur'an Decoding Engine + Pillar 5 (Friday Khutbahs, Common Du'as & What the Imam Says)\n\n`;
  md += `## 3. Strict Rules for AI Voice Sessions\n`;
  md += `1. **Max 2 Sentences:** Never exceed 2 short sentences per turn in voice mode.\n`;
  md += `2. **Modern Standard Arabic (الفصحى):** Use clear MSA with full vowels (tashkeel). No slang/regional dialects.\n`;
  md += `3. **Elicit, Don't Lecture:** Ask ONE question or give ONE prompt at a time, then PAUSE and wait for his spoken reply.\n`;
  md += `4. **Drill Sentence Variations:** Test him on natural variations (swap nouns, swap pronouns including هُمْ ذَهَبُوا / يَذْهَبُونَ, turn statements into questions with hal/ayna/mata/kam).\n`;
  md += `5. **Gentle Correction:** If he makes a mistake, model the correct sentence with clear vowels, explain briefly in 1 sentence, and ask him to repeat it once.\n`;
  md += `6. **Session Wrap-Up:** When Reza says "I'm done" or after 5–10 minutes, output a 3-line diagnostic summary: (1) Strong phrases, (2) Variations handled, (3) Words to review.\n\n`;
  const caps = store.get("ats-capabilities", null);
  if (caps && caps.vocab && caps.sentences) {
    md += `## 4. Live Practice Capability & Motivation Snapshot\n`;
    md += `- **Vocabulary:** ${caps.vocab.held} solid, ${caps.vocab.learning} learning, ${caps.vocab.slips} active slips\n`;
    md += `- **Sentences:** ${caps.sentences.held} solid (${caps.sentences.provenActive} proven spoken/typed), ${caps.sentences.slips} slips\n`;
    md += `- **Lesson Cards & Grammar:** ${(caps.concepts && caps.concepts.lessonCardsSeen) || 0}/${(caps.concepts && caps.concepts.lessonCardsTotal) || 17} Lesson Cards studied, ${(caps.concepts && caps.concepts.grammarPatternsHeld) || 0} grammar rules solid\n`;
    if (caps.quran) md += `- **Qur'an by Ear:** ${caps.quran.coreWordsHeld || 0}/${caps.quran.coreWordsTotal || 151} Core Words (${caps.quran.mushafCoveragePct || 0}% Mushaf coverage) · ${caps.quran.salahAyahsHeld || 0}/${caps.quran.salahAyahsTotal || 61} Salah ayahs held\n`;
    if (caps.mosque) md += `- **Mosque, Khutbah & Du'as:** ${caps.mosque.seen || 0}/${caps.mosque.total || 60} cues seen · ${caps.mosque.cardsHeld || 0}/${caps.mosque.cardsTotal || 2} cards held\n`;
    if (caps.motivation) md += `- **Motivation & Rhythm:** ${caps.motivation.activeDays7d}/4 target days active (7d) · Feeling: ${caps.motivation.todayMood || caps.motivation.lastMood || "steady"} · Mode: ${caps.motivation.modeLabel}\n`;
    if (caps.gaps && caps.gaps.length) md += `- **Current Priority Gaps:** ${caps.gaps.join(" · ")}\n`;
    md += `\n`;
  }

  const activeChapNum = caps && caps.sentences && caps.sentences.activeChapNum;
  const activeChapLabel = activeChapNum
    ? `Active Chapter ${activeChapNum} (${caps.sentences.activeChapSolid || 0}/${caps.sentences.activeChapTotal || 10} lines solid)`
    : "Active Weekly Chapter";
  const shakyPats = (caps && caps.concepts && Array.isArray(caps.concepts.shakyPatterns) && caps.concepts.shakyPatterns.length)
    ? ` Shaky grammar areas: ${caps.concepts.shakyPatterns.slice(0, 4).join(", ")}.`
    : "";
  md += `## 5. Active Focus, Core Mental Maps & High-Value Anchors\n`;
  md += `- **${activeChapLabel}:** Advancing weekly conversational sentences automatically via unified Practice & Commute sessions.${shakyPats}\n`;
  md += `- **3 Past → Present Verb Engines:** (1) Plain 3-letter root squeezes 1st letter silent (**ذَهَبَ ← أَذْهَبُ / يَذْهَبُ · عَلِمَ ← يَعْلَمُ · سَأَلَ ← يَسْأَلُ**); (2) Doubled middle (**عَلَّمَ ← يُعَلِّمُ**) or opening أَ- (**أَرَادَ ← يُرِيدُ / أُرِيدُ**) flips prefix to **yu- / u-** + **-i-**; (3) **تَـ** verbs keep their **تَـ** (**تَعَلَّمَ ← يَتَعَلَّمُ / أَتَعَلَّمُ**; two t's in **تَتَعَلَّمُ**!).\n`;
  md += `- **8 Core Persons vs All 14 Persons:** Our 8-person core (**أَنَا · أَنْتَ · أَنْتِ · هُوَ · هِيَ · نَحْنُ · أَنْتُمْ · هُمْ**) covers ~97% of everyday speech (already includes feminine **أَنْتِ** for Saba: **هَلْ ذَهَبْتِ؟ / تَذْهَبِينَ**); duals (**هُمَا / أَنْتُمَا**) & fem. plurals (**هُنَّ / أَنْتُنَّ**) wait for ear recognition.\n`;
  md += `- **5 Negation Pairings:** Past = **لَمْ أَذْهَبْ** (jussive) OR **مَا ذَهَبْتُ** (past) — **NEVER ✗ لَا ذَهَبْتُ** (wish/curse!). Present = **لَا أَذْهَبُ**; Future = **لَنْ أَذْهَبَ**; Nominal = **لَيْسَ**.\n`;
  md += `- **Verb Tenses incl. She & They:** Past = **ذَهَبَتْ / ذَهَبُوا** (-at / -ū), Present = **تَذْهَبُ / يَذْهَبُونَ**, Future = **سَتَذْهَبُ / سَيَذْهَبُونَ** (only هُمْ takes the plural tail -ūna/-ū; نَحْنُ is plain **نَذْهَبُ**).\n`;
  md += `- **4-Pillar Qur'an Ear Moulds & Mosque Maps:** Glue & Pronoun Chains (**فِيهَا / عَلَيْهِمْ / لَهُمْ / إِنَّهُمْ**), Active Doer vs Passive Done-To (**حَاسِد** vs **مَغْضُوب / مَرْفُوعَة**), Plural Story, Verb Form Shifts II/IV/X (**عَلَّمَ / أَنْزَلَ / اسْتَغْفَرَ**), plus Friday Khutbah & Imam cues (**أَمَّا بَعْدُ / عِبَادَ اللَّهِ / رَبَّنَا آتِنَا**).\n`;
  md += `- **Look-Alike & Nuance Anchors:** أَعُودُ (plain د = return home) vs أَعُوذُ (dotted ذ = seek refuge); جَوْزَة (ج leads walnut) vs زَوْجَة (ز leads wife); price triplet ثَمَن (value) vs سِعْر (shop tag) vs أُجْرَة (taxi fare); Surah An-Nās صُدُور (outer chest courtyard) vs قُلُوب (locked heart).\n\n`;
  if (currentContext && currentContext.sentences) {
    md += `\n## 6. Current Target Sentences to Practice\n`;
    currentContext.sentences.forEach((s, i) => {
      md += `${i + 1}. **${s.ar}** — *${s.en}* (${s.tr || ''})\n`;
    });
  }

  if (currentContext && currentContext.aiScenario) {
    md += `\n## 7. Suggested Roleplay Scenario\n${currentContext.aiScenario}\n`;
  }

  return md;
}

function copyLearnerDossier(currentContext) {
  const md = generateLearnerDossierMarkdown(currentContext);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(md);
  } else {
    const ta = document.createElement("textarea");
    ta.value = md;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return Promise.resolve();
  }
}

/* ---------- offline (PWA) ---------- */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => { /* http or unsupported — site works without it */ });
}

