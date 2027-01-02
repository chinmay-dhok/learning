/**
 * CyberSkills Personal Learning Cloud — Hardened Edge Access Gate Middleware
 *
 * - Redirects *.pages.dev preview hosts to https://learning.chinmaydhok.com
 * - Blocks internal repo files (wrangler.toml, schema, scripts, README, _headers, start_academy.py)
 * - Supports one-time magic invite links (only before a personal password is set)
 * - Strictly gates BOTH HTML documents AND non-public static JS/data assets behind auth
 * - Sets Cache-Control: private, no-store on all gated responses
 */

import {
  SESS_COOKIE,
  buildSetCookie,
  checkLoginRateLimit,
  clearLoginFailures,
  ensureSchema,
  getAuthenticatedLearner,
  getPortalMode,
  hasTrackAccess,
  recordLoginFailure,
  resolvePageTrack,
  safeNextPath,
  sha256Hex,
  signSessionCookie,
} from "./_lib/auth.js";

const PRIMARY_ORIGIN = "https://learning.chinmaydhok.com";
const BLOCKED_PREFIXES = ["/schema/", "/scripts/", "/functions/", "/.github/", "/.git/"];
const BLOCKED_EXACT = new Set([
  "/wrangler.toml",
  "/readme.md",
  "/start_academy.py",
  "/_headers",
  "/license",
  "/.gitignore",
  "/.nojekyll",
]);

function normalizePath(rawPath) {
  let decoded = String(rawPath || "/");
  for (let i = 0; i < 2; i++) {
    const next = decodeURIComponent(decoded);
    if (next === decoded) break;
    decoded = next;
  }
  return decoded.replace(/\\/g, "/").replace(/\/+/g, "/").toLowerCase();
}

const PUBLIC_PATHS = new Set([
  "/access.html",
  "/access",
  "/favicon.svg",
  "/robots.txt",
  "/assets/access.css",
  "/assets/access.js",
]);

function isHtmlNavigation(pathname, request) {
  if (pathname.endsWith("/") || pathname.endsWith(".html")) return true;
  if (!pathname.split("/").pop().includes(".")) {
    const accept = request.headers.get("Accept") || "";
    return accept.includes("text/html") || accept === "*/*" || accept === "";
  }
  return false;
}

function addNoStore(res) {
  const out = new Response(res.body, res);
  out.headers.delete("Access-Control-Allow-Origin");
  out.headers.set("Cache-Control", "private, no-store");
  out.headers.set("X-Frame-Options", "DENY");
  out.headers.set("X-Content-Type-Options", "nosniff");
  return out;
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  // 0. Redirect *.pages.dev directly to primary domain so Access SSO / cookies stay unified
  if (url.hostname.endsWith(".pages.dev")) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: `${PRIMARY_ORIGIN}${path}${url.search}`,
        "Cache-Control": "private, no-store",
      },
    });
  }

  // 1. Block internal repo files (percent-decoded, slash-collapsed, lowercase)
  let normPath;
  try {
    normPath = normalizePath(path);
  } catch {
    return new Response("Bad Request", {
      status: 400,
      headers: {
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  if (
    BLOCKED_EXACT.has(normPath) ||
    BLOCKED_PREFIXES.some((p) => normPath.startsWith(p)) ||
    normPath === "/admin" ||
    normPath === "/admin/" ||
    normPath === "/admin.html" ||
    normPath === "/api/admin" ||
    normPath.startsWith("/api/admin/")
  ) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // 2. Pass through API routes, intercepting Cloudflare Pages SPA fallthrough (text/html -> 404 JSON)
  if (path.startsWith("/api/")) {
    const res = await next();
    const ct = res.headers.get("Content-Type") || "";
    if (ct.includes("text/html")) {
      return new Response(JSON.stringify({ ok: false, error: "Not found." }), {
        status: 404,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "private, no-store",
          "X-Content-Type-Options": "nosniff",
          "X-Robots-Tag": "noindex, nofollow, noarchive",
          "X-Permitted-Cross-Domain-Policies": "none",
        },
      });
    }
    return res;
  }

  // 3. Handle single-use Magic Invite Link (`?invite=CS-...`) — rate-limited & expiring
  const inviteParam = (url.searchParams.get("invite") || "").trim();
  if (inviteParam && env.LEARNING_DB && env.LEARNING_SESSION_SECRET) {
    try {
      await ensureSchema(env.LEARNING_DB);
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const inviteScope = `invite:${ip}`;
      if (await checkLoginRateLimit(env.LEARNING_DB, ip, inviteScope)) {
        return new Response("Too many invite attempts. Please wait 15 minutes and try again.", {
          status: 429,
          headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
        });
      }
      const codeHash = await sha256Hex(inviteParam);
      const nowSec = Math.floor(Date.now() / 1000);
      const row = await env.LEARNING_DB.prepare(
        `SELECT email, role, status, invite_expires_at, session_version
         FROM learners
         WHERE invite_code_hash = ?1 AND invite_code_hash != '' AND password_hash = '' AND status IN ('invited', 'active')`
      )
        .bind(codeHash)
        .first();
      const notExpired = row && (!row.invite_expires_at || Number(row.invite_expires_at) > nowSec);
      if (row && notExpired) {
        await clearLoginFailures(env.LEARNING_DB, inviteScope);
        // Single-use invite code: consume immediately on use
        await env.LEARNING_DB.prepare(
          "UPDATE learners SET status = 'active', invite_code_hash = '', invite_expires_at = 0, last_seen_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now') WHERE email = ?1"
        )
          .bind(row.email)
          .run();
        const sessToken = await signSessionCookie(
          row.email,
          row.role,
          env.LEARNING_SESSION_SECRET,
          row.session_version || 1
        );
        const dest = `${url.origin}/account.html?welcome=1`;
        return new Response(null, {
          status: 302,
          headers: {
            Location: dest,
            "Set-Cookie": buildSetCookie(SESS_COOKIE, sessToken),
            "Cache-Control": "private, no-store",
          },
        });
      }
      await recordLoginFailure(env.LEARNING_DB, ip, inviteScope);
      return new Response(null, {
        status: 302,
        headers: {
          Location: `${url.origin}/access.html?err=invalid_invite`,
          "Cache-Control": "private, no-store",
        },
      });
    } catch {
      // Fall through cleanly
    }
  }

  // 4. Allow explicit public gate assets only
  if (PUBLIC_PATHS.has(path)) {
    const res = await next();
    const out = new Response(res.body, res);
    out.headers.delete("Access-Control-Allow-Origin");
    return out;
  }

  // 5. Enforce Invite-Only mode on ALL HTML documents AND ALL non-public static JS/data assets
  const mode = await getPortalMode(env.LEARNING_DB);
  const learner = await getAuthenticatedLearner(request, env);
  const isDoc = isHtmlNavigation(path, request);

  if (mode === "invite_only" && !learner) {
    if (!isDoc) {
      return new Response("Unauthorized", {
        status: 401,
        headers: {
          "Cache-Control": "private, no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
    const nextPath = safeNextPath(path + url.search);
    if (path === "/" || path === "/index.html") {
      const gateRes = await env.ASSETS.fetch(new URL("/access.html", url.origin));
      return addNoStore(gateRes);
    }
    return new Response(null, {
      status: 302,
      headers: {
        Location: `${url.origin}/access.html?next=${encodeURIComponent(nextPath)}`,
        "Cache-Control": "private, no-store",
      },
    });
  }

  // Enforce granular least-privilege per-track RBAC for signed-in non-admin learners
  if (mode === "invite_only" && learner && learner.role !== "admin") {
    const pageTrack = resolvePageTrack(normPath);
    if (pageTrack && !hasTrackAccess(learner, pageTrack)) {
      if (!isDoc) {
        return new Response("Forbidden: track not assigned to your account.", {
          status: 403,
          headers: {
            "Cache-Control": "private, no-store",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
      return new Response(null, {
        status: 302,
        headers: {
          Location: `${url.origin}/account.html?denied=${encodeURIComponent(pageTrack)}`,
          "Cache-Control": "private, no-store",
        },
      });
    }
  }

  // On /account.html require sign-in even in open_preview mode
  if ((path === "/account.html" || path === "/account") && !learner) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: `${url.origin}/access.html?next=%2Faccount.html`,
        "Cache-Control": "private, no-store",
      },
    });
  }

  const res = await next();
  return addNoStore(res);
}