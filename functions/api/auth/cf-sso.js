/**
 * Cloudflare Access SSO Callback Endpoint (`/api/auth/cf-sso`)
 * Verifies the RS256 Cloudflare Access JWT (never trusting raw unsigned headers),
 * auto-provisions whitelisted owners as admins with Everything access, allows
 * invited/active learners, and redirects everyone else to Request Invite pre-filled.
 */

import {
  SESS_COOKIE,
  buildSetCookie,
  ensureSchema,
  ensureWhitelistedOwnerRow,
  isWhitelistedOwner,
  safeNextPath,
  signSessionCookie,
  verifyCloudflareAccessJwt,
} from "../../_lib/auth.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const origin = url.origin;
  const nextPath = safeNextPath(url.searchParams.get("next") || "/");

  if (!env?.LEARNING_DB || !env?.LEARNING_SESSION_SECRET) {
    return new Response(null, {
      status: 302,
      headers: { Location: `${origin}/access.html?err=sso_unavailable`, "Cache-Control": "private, no-store" },
    });
  }

  const cfAuth = await verifyCloudflareAccessJwt(request, env);
  if (!cfAuth?.email) {
    return new Response(null, {
      status: 302,
      headers: { Location: `${origin}/access.html?err=sso_unavailable`, "Cache-Control": "private, no-store" },
    });
  }

  await ensureSchema(env.LEARNING_DB);

  // Whitelisted owners get instant Admin + Everything access
  if (isWhitelistedOwner(cfAuth.email, env)) {
    const owner = await ensureWhitelistedOwnerRow(env.LEARNING_DB, cfAuth.email);
    const token = await signSessionCookie(owner.email, "admin", env.LEARNING_SESSION_SECRET, owner.session_version || 1);
    return new Response(null, {
      status: 302,
      headers: {
        Location: `${origin}${nextPath}`,
        "Set-Cookie": buildSetCookie(SESS_COOKIE, token),
        "Cache-Control": "private, no-store",
      },
    });
  }

  // Invited / active learners can also sign in seamlessly via Cloudflare SSO
  const row = await env.LEARNING_DB.prepare(
    "SELECT email, role, status, session_version FROM learners WHERE email = ?1"
  )
    .bind(cfAuth.email)
    .first();

  if (row && row.status !== "revoked") {
    await env.LEARNING_DB.prepare(
      "UPDATE learners SET status = 'active', last_seen_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now') WHERE email = ?1"
    )
      .bind(row.email)
      .run();
    const token = await signSessionCookie(row.email, row.role, env.LEARNING_SESSION_SECRET, row.session_version || 1);
    return new Response(null, {
      status: 302,
      headers: {
        Location: `${origin}${nextPath}`,
        "Set-Cookie": buildSetCookie(SESS_COOKIE, token),
        "Cache-Control": "private, no-store",
      },
    });
  }

  // Authenticated by Cloudflare SSO but not invited yet -> pre-fill Request Invite form
  return new Response(null, {
    status: 302,
    headers: {
      Location: `${origin}/access.html?err=not_invited&email=${encodeURIComponent(cfAuth.email)}`,
      "Cache-Control": "private, no-store",
    },
  });
}