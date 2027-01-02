import {
  VALID_SCOPES,
  VALID_TRACKS,
  ensureSchema,
  isJsonContentType,
  isSameOriginMutation,
  isWhitelistedOwner,
  jsonResp,
  normalizeEmail,
  sha256Hex,
} from "../../_lib/auth.js";
import { sendLearningAccessRequestAlert } from "../../_lib/mailer.js";

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!isSameOriginMutation(request)) {
    return jsonResp({ error: "Cross-origin request rejected." }, 403);
  }
  if (!isJsonContentType(request)) {
    return jsonResp({ error: "Expected application/json." }, 415);
  }
  if (!env?.LEARNING_DB) {
    return jsonResp({ error: "Access requests are temporarily unavailable." }, 503);
  }
  let body;
  try { body = await request.json(); } catch { return jsonResp({ error: "Invalid JSON." }, 400); }

  // Honeypot anti-bot field
  if (body?.website) {
    return jsonResp({ ok: true, status: "pending" });
  }

  const email = normalizeEmail(body?.email);
  const fullName = String(body?.fullName || "").trim().slice(0, 100);
  const reason = String(body?.reason || "").trim().slice(0, 500);
  const rawTrack = String(body?.requestedTrack || "all");
  const requestedTrack = VALID_TRACKS.has(rawTrack) ? rawTrack : "all";

  let requestedScopes = [];
  if (Array.isArray(body?.requestedScopes)) {
    requestedScopes = [...new Set(body.requestedScopes.filter((s) => VALID_SCOPES.has(String(s))))];
  } else if (requestedTrack === "all") {
    requestedScopes = [...VALID_SCOPES];
  }

  if (!email || fullName.length < 2) {
    return jsonResp({ error: "Please provide your full name and a valid email address." }, 400);
  }

  if (isWhitelistedOwner(email, env)) {
    return jsonResp({
      ok: true,
      status: "received",
      message: "Request received! If approved, you can sign in with Google or your one-time invite code.",
    });
  }

  await ensureSchema(env.LEARNING_DB);

  // Rate limit by hashed IP (max 5 requests/hour)
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const ipHash = await sha256Hex(`req:${ip}:${new Date().toISOString().slice(0, 13)}`);
  const rateRow = await env.LEARNING_DB.prepare(
    "SELECT COUNT(*) AS cnt FROM access_requests WHERE ip_hash = ?1"
  )
    .bind(ipHash)
    .first();
  if (Number(rateRow?.cnt || 0) >= 5) {
    return jsonResp({ error: "Too many requests from this network. Please try again later." }, 429);
  }

  const existingReq = await env.LEARNING_DB.prepare(
    "SELECT status FROM access_requests WHERE email = ?1"
  )
    .bind(email)
    .first();

  // Preserve declined status and return uniform response to avoid email enumeration
  await env.LEARNING_DB.prepare(
    `INSERT INTO access_requests (email, full_name, requested_track, requested_scopes_json, reason, status, ip_hash)
     VALUES (?1, ?2, ?3, ?4, ?5, 'pending', ?6)
     ON CONFLICT(email) DO UPDATE SET
       full_name = CASE WHEN access_requests.status = 'pending' THEN excluded.full_name ELSE access_requests.full_name END,
       requested_track = CASE WHEN access_requests.status = 'pending' THEN excluded.requested_track ELSE access_requests.requested_track END,
       requested_scopes_json = CASE WHEN access_requests.status = 'pending' THEN excluded.requested_scopes_json ELSE access_requests.requested_scopes_json END,
       reason = CASE WHEN access_requests.status = 'pending' THEN excluded.reason ELSE access_requests.reason END,
       ip_hash = excluded.ip_hash`
  )
    .bind(email, fullName, requestedTrack, JSON.stringify(requestedScopes), reason, ipHash)
    .run();

  if (!existingReq) {
    const alertTask = sendLearningAccessRequestAlert(env, {
      fullName,
      email,
      requestedTrack,
      requestedScopes,
      reason,
      origin: new URL(request.url).origin,
    }).catch(() => {});
    if (context.waitUntil) context.waitUntil(alertTask);
    else await alertTask;
  }

  return jsonResp({
    ok: true,
    status: "received",
    message: "Request received! An admin will review it and email you access from hello@chinmaydhok.com once approved.",
  });
}