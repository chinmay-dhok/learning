import {
  VALID_TRACKS,
  computeServerStats,
  formatLearnerPublic,
  getAuthenticatedLearner,
  isJsonContentType,
  isSameOriginMutation,
  jsonResp,
} from "../../_lib/auth.js";

const MAX_BODY_BYTES = 262144; // 256 KB cap
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function isSafeKey(k, maxLen = 80) {
  return typeof k === "string" && k.length > 0 && k.length <= maxLen && !FORBIDDEN_KEYS.has(k);
}

function safeStringList(prevArr, nextArr, maxItems = 500, maxLen = 80) {
  const out = new Set();
  for (const src of [prevArr, nextArr]) {
    if (!Array.isArray(src)) continue;
    for (const item of src) {
      if (typeof item === "string" && item.length > 0 && item.length <= maxLen) {
        out.add(item);
        if (out.size >= maxItems) return [...out];
      }
    }
  }
  return [...out];
}

function safeBoundedInt(prevVal, nextVal, maxVal = 1_000_000) {
  const p = Number.isFinite(Number(prevVal)) && Number(prevVal) >= 0 ? Math.min(maxVal, Math.floor(Number(prevVal))) : 0;
  const n = Number.isFinite(Number(nextVal)) && Number(nextVal) >= 0 ? Math.min(maxVal, Math.floor(Number(nextVal))) : 0;
  return Math.max(p, n);
}

function safePlainMap(prevObj, nextObj, valFilter, maxKeys = 300) {
  const out = Object.create(null);
  let count = 0;
  for (const src of [prevObj, nextObj]) {
    if (!src || typeof src !== "object" || Array.isArray(src)) continue;
    for (const [k, v] of Object.entries(src)) {
      if (!isSafeKey(k)) continue;
      if (!(k in out)) {
        if (count >= maxKeys) continue;
        count += 1;
      }
      const clean = valFilter(v);
      if (clean !== undefined) out[k] = clean;
    }
  }
  return { ...out };
}

function deepMergeProgress(prev, next) {
  const p = prev && typeof prev === "object" && !Array.isArray(prev) ? prev : {};
  const n = next && typeof next === "object" && !Array.isArray(next) ? next : {};

  // Merge CyberSkills progress via union so offline work is never overwritten
  const pCs = p.cyberskills && typeof p.cyberskills === "object" ? p.cyberskills : {};
  const nCs = n.cyberskills && typeof n.cyberskills === "object" ? n.cyberskills : {};
  const mergedChecks = Object.create(null);
  const pChecks = pCs.checks && typeof pCs.checks === "object" && !Array.isArray(pCs.checks) ? pCs.checks : {};
  const nChecks = nCs.checks && typeof nCs.checks === "object" && !Array.isArray(nCs.checks) ? nCs.checks : {};
  const pageIds = new Set([...Object.keys(pChecks), ...Object.keys(nChecks)]);
  let pageCount = 0;
  for (const pageId of pageIds) {
    if (!isSafeKey(pageId) || pageCount >= 100) continue;
    pageCount += 1;
    mergedChecks[pageId] = safePlainMap(pChecks[pageId], nChecks[pageId], (v) => Boolean(v), 200);
  }

  const cyberskills = {
    done: safeStringList(pCs.done, nCs.done, 500, 80),
    checks: { ...mergedChecks },
    claimed: safeStringList(pCs.claimed, nCs.claimed, 200, 80),
    days: safeStringList(pCs.days, nCs.days, 400, 32),
    perks: safeStringList(pCs.perks, nCs.perks, 200, 80),
    mins: safeBoundedInt(pCs.mins, nCs.mins, 1_000_000),
  };

  // Merge DataSkills progress via union
  const pDe = p.dataskills && typeof p.dataskills === "object" ? p.dataskills : {};
  const nDe = n.dataskills && typeof n.dataskills === "object" ? n.dataskills : {};
  const sprintSrc = Array.isArray(nDe.sprintChecks) ? nDe.sprintChecks : (Array.isArray(pDe.sprintChecks) ? pDe.sprintChecks : []);
  const dataskills = {
    readModules: safeStringList(pDe.readModules, nDe.readModules, 300, 80),
    quizzes: safePlainMap(
      pDe.quizzes,
      nDe.quizzes,
      (v) => (typeof v === "boolean" || typeof v === "number" || (typeof v === "string" && v.length <= 64) ? v : undefined),
      300
    ),
    sprintChecks: sprintSrc.slice(0, 200).map((x) => (typeof x === "boolean" || (typeof x === "string" && x.length <= 80) ? x : Boolean(x))),
  };

  // Merge ISC2 9-Cert Studio progress per cert
  const pIsc = p.isc2 && typeof p.isc2 === "object" ? p.isc2 : {};
  const nIsc = n.isc2 && typeof n.isc2 === "object" ? n.isc2 : {};
  const pIscProg = pIsc.progress && typeof pIsc.progress === "object" && !Array.isArray(pIsc.progress) ? pIsc.progress : {};
  const nIscProg = nIsc.progress && typeof nIsc.progress === "object" && !Array.isArray(nIsc.progress) ? nIsc.progress : {};
  const mergedIscProg = Object.create(null);
  const certIds = new Set([...Object.keys(pIscProg), ...Object.keys(nIscProg)]);
  let certCount = 0;
  for (const certId of certIds) {
    if (!isSafeKey(certId, 32) || certCount >= 20) continue;
    certCount += 1;
    const old = pIscProg[certId] && typeof pIscProg[certId] === "object" ? pIscProg[certId] : {};
    const cp = nIscProg[certId] && typeof nIscProg[certId] === "object" ? nIscProg[certId] : {};
    const missedSrc = Array.isArray(cp.missed) ? cp.missed : (Array.isArray(old.missed) ? old.missed : []);
    mergedIscProg[certId] = {
      answers: safePlainMap(
        old.answers,
        cp.answers,
        (v) => (typeof v === "number" || typeof v === "boolean" || (typeof v === "string" && v.length <= 64) ? v : undefined),
        1000
      ),
      bookmarks: safeStringList(old.bookmarks, cp.bookmarks, 500, 64),
      missed: [...new Set(missedSrc.filter((x) => typeof x === "string" && x.length <= 64))].slice(0, 500),
      streak: safeBoundedInt(old.streak, cp.streak, 100_000),
      bestStreak: safeBoundedInt(old.bestStreak, cp.bestStreak, 100_000),
      fcMastered: safeStringList(old.fcMastered, cp.fcMastered, 500, 64),
      guideDomain: typeof cp.guideDomain === "string" && cp.guideDomain.length <= 32 ? cp.guideDomain : (typeof old.guideDomain === "string" && old.guideDomain.length <= 32 ? old.guideDomain : "all"),
      quizDomain: typeof cp.quizDomain === "string" && cp.quizDomain.length <= 32 ? cp.quizDomain : (typeof old.quizDomain === "string" && old.quizDomain.length <= 32 ? old.quizDomain : "all"),
      fcDomain: typeof cp.fcDomain === "string" && cp.fcDomain.length <= 32 ? cp.fcDomain : (typeof old.fcDomain === "string" && old.fcDomain.length <= 32 ? old.fcDomain : "all"),
      fcOnlyUnmastered: Boolean(cp.fcOnlyUnmastered ?? old.fcOnlyUnmastered),
    };
  }
  const activeCert = typeof nIsc.activeCert === "string" && /^[a-z0-9_-]{1,24}$/.test(nIsc.activeCert)
    ? nIsc.activeCert
    : (typeof pIsc.activeCert === "string" && /^[a-z0-9_-]{1,24}$/.test(pIsc.activeCert) ? pIsc.activeCert : "cc");

  const isc2 = {
    activeCert,
    progress: { ...mergedIscProg },
  };

  return { cyberskills, dataskills, isc2 };
}

export async function onRequestPut({ request, env }) {
  if (!isSameOriginMutation(request)) {
    return jsonResp({ error: "Cross-origin request rejected." }, 403);
  }
  if (!isJsonContentType(request)) {
    return jsonResp({ error: "Content-Type must be application/json." }, 415);
  }
  const clHeader = Number(request.headers.get("Content-Length") || 0);
  if (Number.isFinite(clHeader) && clHeader > MAX_BODY_BYTES) {
    return jsonResp({ error: "Progress payload too large." }, 413);
  }
  const learner = await getAuthenticatedLearner(request, env);
  if (!learner) return jsonResp({ error: "Not authenticated." }, 401);

  const rawText = await request.text();
  if (rawText.length > MAX_BODY_BYTES) {
    return jsonResp({ error: "Progress payload too large." }, 413);
  }
  let body;
  try { body = JSON.parse(rawText || "{}"); } catch { return jsonResp({ error: "Invalid JSON." }, 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResp({ error: "Invalid progress payload." }, 400);
  }

  let existingProg = {};
  try { existingProg = JSON.parse(learner.progress_json || "{}"); } catch { existingProg = {}; }

  const mergedProgress = body.progress ? deepMergeProgress(existingProg, body.progress) : existingProg;
  const { xp, completedCount } = computeServerStats(mergedProgress);

  const nextTrack = VALID_TRACKS.has(body.activeTrack) ? body.activeTrack : (learner.active_track || "fullstack-sec");
  const displayName = typeof body.displayName === "string" && body.displayName.trim()
    ? body.displayName.trim().slice(0, 80)
    : learner.display_name;

  let customTrackJson = learner.custom_track_json || "[]";
  if (Array.isArray(body.customTrack)) {
    const clean = [...new Set(body.customTrack.filter((x) => typeof x === "string" && x.length <= 48))].slice(0, 40);
    customTrackJson = JSON.stringify(clean);
  }

  await env.LEARNING_DB.prepare(
    `UPDATE learners
     SET display_name = ?1,
         active_track = ?2,
         custom_track_json = ?3,
         progress_json = ?4,
         xp = ?5,
         completed_count = ?6,
         last_seen_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
     WHERE email = ?7`
  )
    .bind(displayName, nextTrack, customTrackJson, JSON.stringify(mergedProgress), xp, completedCount, learner.email)
    .run();

  return jsonResp({
    ok: true,
    learner: formatLearnerPublic({
      ...learner,
      display_name: displayName,
      active_track: nextTrack,
      custom_track_json: customTrackJson,
      progress_json: JSON.stringify(mergedProgress),
      xp,
      completed_count: completedCount,
    }),
  });
}
