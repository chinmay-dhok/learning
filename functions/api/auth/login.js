import {
  SESS_COOKIE,
  buildSetCookie,
  checkLoginRateLimit,
  clearLoginFailures,
  ensureSchema,
  formatLearnerPublic,
  isJsonContentType,
  isSameOriginMutation,
  jsonResp,
  normalizeEmail,
  recordLoginFailure,
  sha256Hex,
  signSessionCookie,
  timingSafeEqualStr,
  verifyPbkdf2,
} from "../../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  if (!isSameOriginMutation(request)) {
    return jsonResp({ error: "Cross-origin request rejected." }, 403);
  }
  if (!isJsonContentType(request)) {
    return jsonResp({ error: "Expected application/json." }, 415);
  }
  if (!env?.LEARNING_DB || !env?.LEARNING_SESSION_SECRET) {
    return jsonResp({ error: "Auth storage is not configured." }, 503);
  }
  let body;
  try { body = await request.json(); } catch { return jsonResp({ error: "Invalid JSON." }, 400); }

  const email = normalizeEmail(body?.email);
  const secret = String(body?.secret || "").trim();
  if (!email || !secret) {
    return jsonResp({ error: "Enter both your invited email and invite code or password." }, 400);
  }

  await ensureSchema(env.LEARNING_DB);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const limited = await checkLoginRateLimit(env.LEARNING_DB, ip, email);
  if (limited) {
    return jsonResp({ error: "Too many failed sign-in attempts. Please wait 15 minutes and try again." }, 429);
  }

  const row = await env.LEARNING_DB.prepare(
    `SELECT email, display_name, role, status, active_track, custom_track_json, invite_code_hash, invite_expires_at, password_hash, session_version, progress_json, xp, completed_count, created_at, last_seen_at
     FROM learners WHERE email = ?1`
  )
    .bind(email)
    .first();

  const nowSec = Math.floor(Date.now() / 1000);
  let matched = false;
  let usedInviteCode = false;
  if (row && row.status !== "revoked") {
    if (row.password_hash) {
      // Once a personal password is set, one-time invite codes are disabled
      matched = await verifyPbkdf2(secret, row.password_hash);
    } else if (row.invite_code_hash) {
      const notExpired = !row.invite_expires_at || Number(row.invite_expires_at) > nowSec;
      if (notExpired) {
        const hashAttempt = await sha256Hex(secret);
        if (timingSafeEqualStr(hashAttempt, row.invite_code_hash.toLowerCase())) {
          matched = true;
          usedInviteCode = true;
        }
      }
    }
  }

  if (!matched || !row || row.status === "revoked") {
    await recordLoginFailure(env.LEARNING_DB, ip, email);
    return jsonResp({ error: "Invalid email or credentials." }, 401);
  }

  await clearLoginFailures(env.LEARNING_DB, email);
  if (usedInviteCode) {
    // Single-use invite code: consume immediately on login
    await env.LEARNING_DB.prepare(
      "UPDATE learners SET status = 'active', invite_code_hash = '', invite_expires_at = 0, last_seen_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now') WHERE email = ?1"
    )
      .bind(email)
      .run();
  } else {
    await env.LEARNING_DB.prepare(
      "UPDATE learners SET status = 'active', last_seen_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now') WHERE email = ?1"
    )
      .bind(email)
      .run();
  }

  const token = await signSessionCookie(
    row.email,
    row.role,
    env.LEARNING_SESSION_SECRET,
    row.session_version || 1
  );
  return jsonResp(
    {
      ok: true,
      needsPasswordSetup: !row.password_hash,
      learner: formatLearnerPublic({ ...row, status: "active" }),
    },
    200,
    { "Set-Cookie": buildSetCookie(SESS_COOKIE, token) }
  );
}