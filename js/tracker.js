/* Learning analytics: append-only event log in localStorage, synced to the cloud.
   Primary backend: Cloudflare Worker (arabic-sync) with Google sign-in — data in KV.
   Fallback backend: private GitHub repo rkarim25/arabic-learning-data via fine-grained PAT.
   Claude reads the store from chat sessions (wrangler kv / gh api) to coach. */

const LOG_KEY = "ats-log";
const TOKEN_KEY = "ats-token";     // GitHub PAT (fallback method)
const SESSION_KEY = "ats-session"; // Worker session token (Google method)
const GCLIENT_KEY = "ats-gclient"; // locally pasted Google client ID (bootstrap)
const SYNC_KEY = "ats-lastsync";
const WORKER_URL = "https://arabic-sync.rkarim88.workers.dev";
const DATA_REPO = "rkarim25/arabic-learning-data";
const DATA_FILE = "learning-data.json";

function logEvent(e) {
  const log = store.get(LOG_KEY, []);
  e.t = Date.now();
  log.push(e);
  store.set(LOG_KEY, log);
}

/* ---------- orphaned commute recovery ----------
   audio.html persists a running commute's record after every item
   ("ats-commute-live") because mobile kills a pocketed tab without pagehide —
   his 5 Nov drive listened 14 minutes and the day never counted. On the next
   page open (any page), an orphaned record ≥5 min old becomes the commute-done
   it was owed, at its real end time, so the plan still marks that day done. */
(function recoverOrphanedCommute() {
  try {
    const live = store.get("ats-commute-live", null);
    if (!live || !live.t0 || !live.last) return;
    if (Date.now() - live.last < 5 * 60e3) return;        // may still be running in another tab
    const log = store.get(LOG_KEY, []);
    const dup = log.some(e => e.e === "commute-done" && e.t >= live.t0 - 1000 && e.t <= live.last + 120e3);
    if (!dup && ((live.taught || 0) + (live.sents || 0) > 0)) {
      log.push({ e: "commute-done", t: live.last,
                 keys: live.keys || [], taught: live.taught || 0, sents: live.sents || 0,
                 sentKeys: live.sentKeys || [], sentEns: live.sentEns || [],
                 ungradedKeys: live.ungradedKeys || [], ungradedSentKeys: live.ungradedSentKeys || [],
                 min: Math.max(0, Math.round((live.last - live.t0 - (live.pausedMs || 0)) / 6000) / 10),
                 partial: true, recovered: true });
      store.set(LOG_KEY, log);
    }
    store.set("ats-commute-live", null);
  } catch (e) {}
})();

/* ---------- time-on-task (active time only) ----------
   A tab left open doesn't count as studying. Seconds accrue only while the
   page is visible AND there was interaction in the last 60s (or audio is
   playing). Ticks every 15s. */
let _page = null, _activeSec = 0, _lastActivity = Date.now();
["pointerdown", "keydown", "scroll", "touchstart", "input"].forEach(ev =>
  window.addEventListener(ev, () => { _lastActivity = Date.now(); }, { passive: true })
);
setInterval(() => {
  const listening = window.speechSynthesis && speechSynthesis.speaking;
  if (!document.hidden && (listening || Date.now() - _lastActivity < 60 * 1000)) {
    _activeSec += 15;
  }
}, 15 * 1000);
function trackPage(name) {
  flushTime();
  _page = name;
}
function flushTime() {
  if (_page && _activeSec >= 5) logEvent({ e: "time", page: _page, sec: _activeSec });
  _activeSec = 0;
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { flushTime(); autoSync(true); }
});
window.addEventListener("online", () => { try { autoSync(true); } catch (e) {} });   // back on signal: push what the pocket collected
window.addEventListener("pagehide", flushTime);

/* ---------- credentials ---------- */
function getToken() { return store.get(TOKEN_KEY, null); }
function setToken(t) { store.set(TOKEN_KEY, t); }
function getSession() { return store.get(SESSION_KEY, null); }
function setSession(s) { store.set(SESSION_KEY, s); }
function syncMethod() { return getSession() ? "google" : (getToken() ? "github" : null); }

function _b64enc(s) { return btoa(unescape(encodeURIComponent(s))); }
function _b64dec(s) { return decodeURIComponent(escape(atob(s.replace(/\s/g, "")))); }

function _evKey(x) {
  return x.t + "|" + x.e + "|" + (x.card || x.w || x.page || x.fam || "") + "|" + (x.q ?? x.s ?? x.i ?? "");
}
function _mergeRemoteLog(remote) {
  let log = store.get(LOG_KEY, []);
  if (remote && Array.isArray(remote.log)) {
    const seen = new Set(log.map(_evKey));
    remote.log.forEach(x => { if (!seen.has(_evKey(x))) log.push(x); });
    log.sort((a, b) => a.t - b.t);
    store.set(LOG_KEY, log);
  }
  return log;
}
/* Merge remote learning state into local BEFORE pushing. Without this, a fresh
   device (or iOS evicting localStorage) would push empty srs/progress over the
   cloud copy — last-writer-wins data loss. Rules: an explicit local bucket is
   the newest user intent and is kept; "never" (don't-repeat) always wins;
   otherwise the higher box (or later due) is the truth. Progress steps union. */
function _mergeRemoteState(remote) {
  if (!remote) return;
  const srs = getSrs();
  Object.entries(remote.srs || {}).forEach(([k, r]) => {
    const l = srs[k];
    if (!l) { srs[k] = r; return; }
    // Retire ("never") on either side resolves by LATEST intent, not "never always
    // wins" — the old rule made un-retiring impossible on a synced device: the ↻
    // un-retire was overwritten by the cloud's stale "never" on the very next merge,
    // then pushed back up. Every srs write now stamps u (write time); entries from
    // before the stamp count as oldest, so between two unstamped sides the old
    // never-wins rule still applies.
    if (r.b === "never" || l.b === "never") {
      if ((r.u || 0) > (l.u || 0)) srs[k] = r;
      else if (!(r.u || l.u) && r.b === "never" && l.b !== "never") srs[k] = r;
      return;
    }
    /* scheduler cards (js/srs.js) carry stability/difficulty/history: the newer
       write is the truth, on whichever device it happened. The box rule below
       only arbitrates between two pre-stamp legacy cards. */
    if (r.u || l.u) { if ((r.u || 0) > (l.u || 0)) srs[k] = r; return; }   // the newer stamped write wins; a stamped verdict beats an unstamped seed
    if (l.b) return; // explicit local mark (know/repeat/later) = latest intent on this device
    if (r.box > l.box || (r.box === l.box && r.due > l.due)) srs[k] = r;
  });
  store.set("ats-srs", srs);
  const p = getProgress();
  Object.entries(remote.progress || {}).forEach(([id, u]) => {
    p[id] = p[id] || { steps: {} };
    Object.keys((u && u.steps) || {}).forEach(s => { p[id].steps[s] = true; });
  });
  store.set("ats-progress", p);
  // tapped-word card contents (tw: keys) — union, local wins
  const tw = store.get("ats-tapwords", {});
  let twChanged = false;
  Object.entries(remote.tapwords || {}).forEach(([k, v]) => { if (!tw[k]) { tw[k] = v; twChanged = true; } });
  if (twChanged) store.set("ats-tapwords", tw);

  // Up/down item votes — merge by latest timestamp
  const iv = store.get("ats-item-votes", {});
  let ivChanged = false;
  Object.entries(remote.itemVotes || {}).forEach(([k, r]) => {
    const l = iv[k];
    if (!l || (r.u || 0) > (l.u || 0)) {
      iv[k] = r;
      ivChanged = true;
    }
  });
  if (ivChanged) store.set("ats-item-votes", iv);
  if (remote.highlights && typeof remote.highlights === "object") {
    const hls = store.get("ats-highlights", {});
    let hlChanged = false;
    Object.entries(remote.highlights).forEach(([k, r]) => {
      if (!r) return;
      const l = hls[k];
      if (!l || (r.u || 0) > (l.u || 0)) {
        hls[k] = r;
        hlChanged = true;
      }
    });
    if (hlChanged) store.set("ats-highlights", hls);
  }

  // Chapter progression and line resume
  if (remote.currentChapId && !store.get("ats-current-chap-id")) {
    store.set("ats-current-chap-id", remote.currentChapId);
  }
  if (remote.chapLines && typeof remote.chapLines === "object") {
    Object.entries(remote.chapLines).forEach(([cid, line]) => {
      if (store.get("ats-chap-line-" + cid) == null) {
        store.set("ats-chap-line-" + cid, line);
      }
    });
  }
  /* the day plan and the homework ticks travel too (12 Oct): same day → union of done
     blocks; a newer day wins outright; ticks and history are unions */
  if (remote.plan && remote.plan.date && Array.isArray(remote.plan.blocks)) {
    const lp = store.get("ats-plan", null);
    if (!lp || !lp.date || remote.plan.date > lp.date) store.set("ats-plan", remote.plan);
    else if (remote.plan.date === lp.date && Array.isArray(lp.blocks)) {
      remote.plan.blocks.forEach(rb => {
        const lb = lp.blocks.find(b => b.type === rb.type && (b.content || null) === (rb.content || null));
        if (lb && rb.done && !lb.done) { lb.done = true; lb.doneT = rb.doneT || Date.now(); }
      });
      if (!lp.completedAt && remote.plan.completedAt && !lp.blocks.some(b => !b.done && !b.optional)) lp.completedAt = remote.plan.completedAt;
      store.set("ats-plan", lp);
    }
  }
  if (remote.hwDone && typeof remote.hwDone === "object") {
    const d = store.get("ats-hw-done", {});
    Object.keys(remote.hwDone).forEach(k => { if (remote.hwDone[k] && !d[k]) d[k] = remote.hwDone[k]; });
    store.set("ats-hw-done", d);
  }
  if (Array.isArray(remote.planHist)) {
    const h = store.get("ats-plan-hist", []);
    remote.planHist.forEach(x => { if (x && x.date && !h.some(y => y && y.date === x.date)) h.push(x); });
    h.sort((a, b) => (a.date < b.date ? -1 : 1));
    store.set("ats-plan-hist", h.slice(-5));
  }
  if (Array.isArray(remote.weeklyEditions)) {
    const localEds = store.get("ats-weekly-editions", []);
    const byId = new Map();
    localEds.concat(remote.weeklyEditions).forEach(ed => {
      if (!ed || !ed.id) return;
      const prev = byId.get(ed.id);
      if (!prev || (ed.createdAt || 0) >= (prev.createdAt || 0)) byId.set(ed.id, ed);
    });
    const merged = Array.from(byId.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 52);
    store.set("ats-weekly-editions", merged);
  }
}

function _payload(log) {
  const chapLines = {};
  for (let i = 1; i <= 10; i++) {
    const cid = "chap-" + i;
    const l = store.get("ats-chap-line-" + cid, null);
    if (l !== null) chapLines[cid] = l;
  }
  const curChapId = store.get("ats-current-chap-id", null);
  return {
    progress: getProgress(),
    srs: getSrs(),
    itemVotes: store.get("ats-item-votes", {}),
    tapwords: store.get("ats-tapwords", {}),
    highlights: store.get("ats-highlights", {}),
    chapLines,
    currentChapId: curChapId,
    plan: store.get("ats-plan", null),
    planHist: store.get("ats-plan-hist", []),
    weeklyEditions: store.get("ats-weekly-editions", []),
    hwDone: store.get("ats-hw-done", {}),
    log,
    savedAt: Date.now()
  };
}

/* ---------- Worker (Google) backend ---------- */
async function wReq(path, opts = {}) {
  const session = getSession();
  return fetch(WORKER_URL + path, {
    ...opts,
    headers: { ...(session ? { Authorization: "Bearer " + session } : {}), ...(opts.headers || {}) },
  });
}

async function workerSync() {
  let remote = null;
  const r = await wReq("/data");
  if (r.status === 200) remote = await r.json();
  else if (r.status === 401) { setSession(null); throw new Error("session-expired"); }
  else if (r.status !== 404) throw new Error("cloud-read-" + r.status);   // never push over a cloud copy we could not read (404 = a new account, fine)
  _mergeRemoteState(remote);
  const log = _mergeRemoteLog(remote);
  const put = await wReq("/sync", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(_payload(log)),
  });
  if (!put.ok) throw new Error("sync-failed-" + put.status);
  store.set(SYNC_KEY, Date.now());
  return log.length;
}

/* ---------- GitHub PAT backend (fallback) ---------- */
async function ghReq(path, opts = {}) {
  const token = getToken();
  if (!token) throw new Error("no-token");
  return fetch(`https://api.github.com/repos/${DATA_REPO}/${path}`, {
    ...opts,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      ...(opts.headers || {}),
    },
  });
}

async function githubSync() {
  let sha = null, remote = null;
  const r = await ghReq(`contents/${DATA_FILE}`);
  if (r.status === 200) {
    const j = await r.json();
    sha = j.sha;
    try { remote = JSON.parse(_b64dec(j.content)); } catch (e) { /* corrupt remote; overwrite */ }
  } else if (r.status === 401 || r.status === 403) {
    throw new Error("bad-token");
  }
  _mergeRemoteState(remote);
  const log = _mergeRemoteLog(remote);
  const put = await ghReq(`contents/${DATA_FILE}`, {
    method: "PUT",
    body: JSON.stringify({
      message: "sync " + new Date().toISOString(),
      content: _b64enc(JSON.stringify(_payload(log))),
      ...(sha ? { sha } : {}),
    }),
  });
  if (!put.ok) throw new Error("sync-failed-" + put.status);
  store.set(SYNC_KEY, Date.now());
  return log.length;
}

/* ---------- unified API ---------- */
async function syncNow() {
  flushTime();
  const m = syncMethod();
  if (m === "google") return workerSync();
  if (m === "github") return githubSync();
  throw new Error("not-connected");
}

let _syncing = false, _syncForceQueued = false, _syncForceWaiters = [];
async function autoSync(force) {
  if (!syncMethod()) return false;
  if (_syncing) {
    if (force) {
      _syncForceQueued = true;
      return new Promise(resolve => _syncForceWaiters.push(resolve));
    }
    return false;
  }
  const last = store.get(SYNC_KEY, 0);
  if (!force && Date.now() - last < 60 * 1000) return false; // at most every minute; a hide / reconnect / note / block-done forces it
  _syncing = true;
  let ok = false;
  try { await syncNow(); ok = true; } catch (e) { /* silent for auto */ }
  _syncing = false;
  if (_syncForceQueued) {
    _syncForceQueued = false;
    const waiters = _syncForceWaiters.splice(0);
    const nextOk = await autoSync(true);
    waiters.forEach(fn => fn(nextOk));
    return nextOk;
  }
  return ok;
}

async function fetchCoach() {
  if (syncMethod() === "google") {
    const r = await wReq("/coach");
    if (!r.ok) return null;
    const c = await r.json();
    return c && c.note ? c : null;
  }
  const r = await ghReq("contents/coach.json");
  if (r.status !== 200) return null;
  const j = await r.json();
  try { return JSON.parse(_b64dec(j.content)); } catch (e) { return null; }
}

async function restoreFromCloud() {
  let remote;
  if (syncMethod() === "google") {
    const r = await wReq("/data");
    if (r.status !== 200) throw new Error("no-cloud-data");
    remote = await r.json();
  } else {
    const r = await ghReq(`contents/${DATA_FILE}`);
    if (r.status !== 200) throw new Error("no-cloud-data");
    remote = JSON.parse(_b64dec((await r.json()).content));
  }
  if (remote.progress) store.set("ats-progress", remote.progress);
  if (remote.srs) store.set("ats-srs", remote.srs);
  if (remote.itemVotes) store.set("ats-item-votes", remote.itemVotes);
  if (remote.tapwords) store.set("ats-tapwords", remote.tapwords);
  if (remote.highlights) store.set("ats-highlights", remote.highlights);
  if (remote.currentChapId) store.set("ats-current-chap-id", remote.currentChapId);
  if (remote.chapLines && typeof remote.chapLines === "object") {
    Object.entries(remote.chapLines).forEach(([cid, line]) => {
      store.set("ats-chap-line-" + cid, line);
    });
  }
  if (remote.log) store.set(LOG_KEY, remote.log);
}

/* ---------- Google sign-in helpers (index page) ---------- */
async function getGoogleClientId() {
  try {
    const r = await fetch(WORKER_URL + "/config");
    const c = await r.json();
    if (c.clientId) return c.clientId;
  } catch (e) { /* offline */ }
  return store.get(GCLIENT_KEY, "958505787875-g5nfbudjoembmlfves8c794mvb3udqdr.apps.googleusercontent.com");
}

/* a browser belongs to one account: when another signs in, the first one's learning
   state is cleared here (it is safe in the cloud) rather than merged into the new account */
function claimLocal(email) {
  const owner = store.get("ats-owner", null);
  if (owner && owner !== email) {
    ["ats-srs", "ats-log", "ats-progress", "ats-plan", "ats-plan-hist", "ats-plan-bank", "ats-hw-done", "ats-homework",
     "ats-item-votes", "ats-tapwords", "ats-highlights", "ats-current-chap-id", SYNC_KEY].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    for (let i = 1; i <= 10; i++) { try { localStorage.removeItem("ats-chap-line-chap-" + i); } catch (e) {} }
  }
  store.set("ats-owner", email);
}
async function codeLogin(email, password) {
  const r = await fetch(WORKER_URL + "/login-pw", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw new Error(e.error || "login-failed");
  }
  const { session, email: em } = await r.json();
  setSession(session);
  store.set("ats-email", (em || email).toLowerCase().trim());
  claimLocal((em || email).toLowerCase().trim());
  return session;
}

async function googleLogin(credential) {
  const r = await fetch(WORKER_URL + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential }),
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw new Error(e.error || "login-failed");
  }
  const { session, email: em } = await r.json();
  setSession(session);
  if (em) { store.set("ats-email", em.toLowerCase().trim()); claimLocal(em.toLowerCase().trim()); }
  return session;
}

/* ---------- honest study minutes ----------
   Derived from the timestamps of real interactions (answers, reveals,
   plays, grades) — an open tab generates no events, so it counts nothing.
   Consecutive events ≤3 min apart chain into a session; isolated events
   count ~30s each. */
function activeMinutes() {
  const ts = store.get(LOG_KEY, [])
    .filter(x => x.e !== "time")
    .map(x => x.t)
    .sort((a, b) => a - b);
  if (!ts.length) return 0;
  let sec = 30;
  for (let i = 1; i < ts.length; i++) {
    const gap = (ts[i] - ts[i - 1]) / 1000;
    sec += gap <= 180 ? gap : 30;
  }
  return Math.round(sec / 60);
}

/* ---------- local mini-analysis for the dashboard ---------- */
const _FRIENDLY_BUCKET = {
  weak: "needs work",
  learning: "still building",
  repeat: "for quick repeat",
  later: "needs a refresh"
};
function _friendlyBucket(b) {
  return _FRIENDLY_BUCKET[String(b || "").toLowerCase()] || "for review";
}
function _friendlyWordLabel(x) {
  if (!x) return "";
  return String(x.wordAr || x.ar || x.wordEn || x.en || "").replace(/<[^>]*>/g, "").trim();
}
function weakSpots(limit) {
  const log = store.get(LOG_KEY, []);
  const scores = {}; // key -> {label, weight}
  const bump = (k, label, w) => {
    scores[k] = scores[k] || { label: label || "recent item", w: 0 };
    scores[k].w += w;
  };
  log.forEach(x => {
    if (x.e === "vocab-rate" && (x.bucket === "weak" || x.bucket === "learning")) bump(x.key, _friendlyWordLabel(x) || "recent word", 3);
    if (x.e === "test-item" && x.ok === false) bump("test:" + (x.chap || x.classId || "") + ":" + (x.target || x.qIdx), String(x.target || x.question || "").replace(/<[^>]*>/g, "").trim() || "test item", 4);
    if (x.e === "spract" && x.got === false) bump("verb:" + x.verb, x.verb, 3);
    if (x.e === "review" && x.g === "again") bump("card:" + x.card, "review card", 3);
    if (x.e === "tap") bump("word:" + x.w, x.w, 1);
  });
  return Object.entries(scores)
    .sort((a, b) => b[1].w - a[1].w)
    .slice(0, limit || 6);
}

/* ---------- On-Device Analytics & Motivation Engine ---------- */
function analyzeLearnerProgress() {
  const log = store.get(LOG_KEY, []);
  const srs = getSrs();
  const now = Date.now();
  const ONE_DAY = 24 * 60 * 60 * 1000;

  // 1. Time on task & Streak calculation
  const dayBuckets = new Set();
  let secToday = 0;
  const todayStr = new Date().toDateString();

  const validEvents = log.filter(x => x.t && x.e !== "time").sort((a, b) => a.t - b.t);
  for (let i = 0; i < validEvents.length; i++) {
    const d = new Date(validEvents[i].t);
    dayBuckets.add(d.toDateString());
    if (d.toDateString() === todayStr) {
      if (i > 0 && validEvents[i].t - validEvents[i - 1].t <= 180 * 1000) {
        secToday += (validEvents[i].t - validEvents[i - 1].t) / 1000;
      } else {
        secToday += 30;
      }
    }
  }

  // Calculate streak backwards from today or yesterday
  let streak = 0;
  let checkDate = new Date();
  while (dayBuckets.has(checkDate.toDateString())) {
    streak++;
    checkDate = new Date(checkDate.getTime() - ONE_DAY);
  }
  if (streak === 0) {
    checkDate = new Date(now - ONE_DAY);
    while (dayBuckets.has(checkDate.toDateString())) {
      streak++;
      checkDate = new Date(checkDate.getTime() - ONE_DAY);
    }
  }

  // 2. Vocabulary state
  let solidCount = 0, mediumCount = 0, weakCount = 0, learningCount = 0, retiredCount = 0;
  Object.values(srs).forEach(card => {
    if (card.b === "never") retiredCount++;
    else if (card.b === "strong" || card.box >= 4) solidCount++;
    else if (card.b === "medium" || (card.box >= 2 && card.box <= 3)) mediumCount++;
    else if (card.b === "weak" || card.box === 1) weakCount++;
    else if (card.b === "learning" || card.b === "repeat" || card.box === 0) learningCount++;
  });
  const totalHeld = solidCount + mediumCount;

  // 3. Recent test performance & misses (last 7 days)
  const recentEvents = log.filter(x => x.t && (now - x.t <= 7 * ONE_DAY));
  const chapterPasses = log.filter(x => x.e === "chap-test" && x.pass);
  const preplyPasses = log.filter(x => (x.e === "preply-test" || x.e === "preply-mastery") && x.pass);

  const testMisses = recentEvents.filter(x => x.e === "test-item" && x.ok === false);
  const recentRatings = recentEvents.filter(x => x.e === "vocab-rate");
  const wordsStruggling = recentRatings.filter(x => x.bucket === "weak" || x.bucket === "learning");

  // 4. Generate dynamic motivational headline
  let headline = "";
  if (chapterPasses.length > 0 || preplyPasses.length > 0) {
    const lastTest = log.slice().reverse().find(x => (x.e === "chap-test" || x.e === "preply-test") && x.pass);
    headline = `🔥 Great momentum! You passed ${lastTest.e === "preply-test" ? "your Preply mastery test" : "Chapter " + (lastTest.chap || "").replace("chap-", "")} with ${lastTest.score}%.`;
  } else if (totalHeld > 0) {
    headline = `💪 You have ${totalHeld} words held active in memory.`;
  } else {
    headline = `👋 Welcome back! 5 focused minutes today builds permanent recall.`;
  }

  // 5. Generate high-impact next action
  let nextAction = "";
  if (testMisses.length > 0) {
    const miss = testMisses[testMisses.length - 1];
    const missLabel = String(miss.target || miss.question || "").replace(/<[^>]*>/g, "").trim() || "your last test item";
    nextAction = `Target your last test slip: review "${missLabel}" in a quick 2-minute drill.`;
  } else if (wordsStruggling.length > 0) {
    const labeled = wordsStruggling.slice().reverse().find(x => _friendlyWordLabel(x));
    const w = labeled || wordsStruggling[wordsStruggling.length - 1];
    const wLabel = _friendlyWordLabel(w);
    nextAction = wLabel
      ? `Reinforce "${wLabel}" (${_friendlyBucket(w.bucket)}). 1 round in Practice or 10-Word Drill will lock it in.`
      : `Reinforce your recent shaky word — 1 round in Practice or 10-Word Drill will lock it in.`;
  } else if (chapterPasses.length < 10) {
    const nextChapNum = chapterPasses.length + 1;
    nextAction = `Listen to Chapter ${nextChapNum}'s 10 sentences and take the 5-min test to master it.`;
  } else {
    nextAction = `Take a quick 10-word drill to keep your longest-standing words fresh.`;
  }

  return {
    streakDays: streak,
    minutesToday: Math.round(secToday / 60),
    totalHeld,
    solidCount,
    mediumCount,
    weakCount,
    learningCount,
    retiredCount,
    chapterPassesCount: chapterPasses.length,
    preplyPassesCount: preplyPasses.length,
    recentMissesCount: testMisses.length,
    headline,
    nextAction
  };
}
