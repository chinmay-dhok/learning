/**
 * CyberSkills Personal Learning Cloud — Auth, Crypto & D1 Helpers
 * WebCrypto PBKDF2-SHA256 + HMAC-SHA256 HttpOnly cookies + timing-safe compare.
 */

export const SESS_COOKIE = "__cs_sess";
export const SESS_TTL_SEC = 7 * 24 * 60 * 60; // 7 days
export const INVITE_TTL_SEC = 72 * 60 * 60; // 72 hours
export const ALL_CATALOG_IDS = [
  "phase-0a", "phase-0b", "phase-0c",
  "track-1", "track-2", "track-3", "track-4", "capstone",
  "course-1", "course-2", "course-3", "course-4",
  "isc2-cc", "isc2-sscp", "isc2-cissp", "isc2-ccsp", "isc2-cgrc",
  "isc2-csslp", "isc2-issap", "isc2-issep", "isc2-issmp",
  "dataskills-track", "benefits-claimed",
];
export const SCOPE_TO_ITEMS = {
  "fullstack-sec": ["phase-0a", "phase-0b", "phase-0c", "track-1", "track-2", "track-3", "track-4", "capstone"],
  "cloud-specialist": ["phase-0c", "track-4", "course-1", "course-2", "course-3", "course-4"],
  "isc2-cert": ["isc2-cc", "isc2-sscp", "isc2-cissp", "isc2-ccsp", "isc2-cgrc", "isc2-csslp", "isc2-issap", "isc2-issep", "isc2-issmp"],
  "data-sec": ["phase-0a", "phase-0b", "phase-0c", "dataskills-track"],
  "benefits": ["benefits-claimed"],
};
export const VALID_SCOPES = new Set(Object.keys(SCOPE_TO_ITEMS));
export const VALID_ACCESS_TRACKS = ["cyber", "cloud", "isc2", "data-eng", "perks"];
export const VALID_ACCESS_TRACK_SET = new Set(VALID_ACCESS_TRACKS);

export function resolvePageTrack(pathname) {
  const p = String(pathname || "").toLowerCase();
  if (/^\/(phase-|track-|week-12-)/.test(p)) return "cyber";
  if (p === "/awareness" || p.startsWith("/awareness/")) return "cyber";
  if (/^\/course-/.test(p)) return "cloud";
  if (p === "/isc2" || p.startsWith("/isc2/")) return "isc2";
  if (p === "/data-engineering" || p.startsWith("/data-engineering/")) return "data-eng";
  if (p === "/benefits" || p === "/benefits.html") return "perks";
  return null;
}

export function sanitizeAllowedTracks(raw, isAdmin = false) {
  if (isAdmin) return ["*"];
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  for (const item of raw) {
    const t = String(item || "").trim().toLowerCase();
    if (VALID_ACCESS_TRACK_SET.has(t) && !seen.has(t)) {
      seen.add(t);
      out.push(t);
    }
  }
  return out;
}

export function parseAllowedTracks(learner) {
  if (!learner) return [];
  if (learner.role === "admin") return ["*"];
  try {
    const arr = JSON.parse(learner.allowed_tracks_json || '["*"]');
    return Array.isArray(arr) ? arr : ["*"];
  } catch {
    return ["*"];
  }
}

export function hasTrackAccess(learner, track) {
  if (!track) return true;
  if (!learner) return false;
  if (learner.role === "admin") return true;
  const allowed = parseAllowedTracks(learner);
  return allowed.includes("*") || allowed.includes(track);
}
export const VALID_TRACKS = new Set([
  "all",
  "fullstack-sec",
  "cloud-specialist",
  "isc2-cert",
  "data-sec",
  "custom",
]);
export const VALID_ACCESS_MODES = new Set(["invite_only", "open_preview"]);

const enc = new TextEncoder();
const dec = new TextDecoder();
const schemaReady = new WeakSet();
const jwksCache = new Map();
const jwksRefetchAfter = new Map();

export function getWhitelistedEmails(env) {
  const out = new Set();
  const extra = String(env?.OWNER_WHITELIST || "");
  for (const part of extra.split(",")) {
    const clean = part.trim().toLowerCase();
    if (clean && clean.includes("@")) out.add(clean);
  }
  return out;
}

export function isSameOriginMutation(request) {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return false;
  const secSite = request.headers.get("Sec-Fetch-Site");
  if (secSite && secSite !== "same-origin" && secSite !== "none") return false;
  return true;
}

export function isJsonContentType(request) {
  const ct = String(request.headers.get("Content-Type") || "").toLowerCase();
  return ct.includes("application/json");
}

export async function checkLoginRateLimit(db, ip, email) {
  const nowSec = Math.floor(Date.now() / 1000);
  const windowStart = nowSec - 900; // 15 minutes
  const ipHash = await sha256Hex(`login-ip:${ip || "unknown"}`);
  const emailHash = await sha256Hex(`login-email:${String(email || "").toLowerCase()}`);
  try {
    await db.prepare("DELETE FROM login_attempts WHERE created_at < ?1").bind(nowSec - 3600).run();
    const row = await db.prepare(
      `SELECT
         SUM(CASE WHEN ip_hash = ?1 THEN 1 ELSE 0 END) AS ip_cnt,
         SUM(CASE WHEN email_hash = ?2 THEN 1 ELSE 0 END) AS email_cnt
       FROM login_attempts
       WHERE created_at >= ?3 AND (ip_hash = ?1 OR email_hash = ?2)`
    )
      .bind(ipHash, emailHash, windowStart)
      .first();
    return Number(row?.ip_cnt || 0) >= 10 || Number(row?.email_cnt || 0) >= 8;
  } catch {
    return false;
  }
}

export async function recordLoginFailure(db, ip, email) {
  const nowSec = Math.floor(Date.now() / 1000);
  const ipHash = await sha256Hex(`login-ip:${ip || "unknown"}`);
  const emailHash = await sha256Hex(`login-email:${String(email || "").toLowerCase()}`);
  try {
    await db.prepare(
      "INSERT INTO login_attempts (ip_hash, email_hash, created_at) VALUES (?1, ?2, ?3)"
    )
      .bind(ipHash, emailHash, nowSec)
      .run();
  } catch {}
}

export async function clearLoginFailures(db, email) {
  const emailHash = await sha256Hex(`login-email:${String(email || "").toLowerCase()}`);
  try {
    await db.prepare("DELETE FROM login_attempts WHERE email_hash = ?1").bind(emailHash).run();
  } catch {}
}

export function isWhitelistedOwner(email, env) {
  const clean = String(email || "").trim().toLowerCase();
  if (!clean) return false;
  return getWhitelistedEmails(env).has(clean);
}

export const API_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

export function jsonResp(data, status = 200, extraHeaders = {}) {
  const headers = new Headers(API_HEADERS);
  for (const [k, v] of Object.entries(extraHeaders)) {
    headers.append(k, v);
  }
  return new Response(JSON.stringify(data), { status, headers });
}

export function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function fromHex(hex) {
  if (!hex || hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export function timingSafeEqualStr(a, b) {
  const sa = String(a ?? "");
  const sb = String(b ?? "");
  if (sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  return diff === 0;
}

export async function sha256Hex(input) {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(String(input)));
  return toHex(digest);
}

export function generateInviteCode() {
  // 16 chars from 32-char unambiguous alphabet = 80 bits of entropy
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const buf = new Uint8Array(16);
  crypto.getRandomValues(buf);
  const chars = [...buf].map((b) => alphabet[b % alphabet.length]);
  return `CS-${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8, 12).join("")}-${chars.slice(12, 16).join("")}`;
}

export async function hashPbkdf2(password, iterations = 100000) {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const keyMat = await crypto.subtle.importKey("raw", enc.encode(String(password)), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    keyMat,
    256
  );
  return `pbkdf2$${iterations}$${toHex(salt)}$${toHex(bits)}`;
}

export async function verifyPbkdf2(password, stored) {
  const parts = String(stored || "").split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
  const iters = parseInt(parts[1], 10);
  const salt = fromHex(parts[2]);
  const expected = parts[3].toLowerCase();
  if (!Number.isFinite(iters) || iters < 10000 || iters > 500000 || !salt) return false;
  const keyMat = await crypto.subtle.importKey("raw", enc.encode(String(password)), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: iters },
    keyMat,
    256
  );
  return timingSafeEqualStr(toHex(bits), expected);
}

function b64urlEncodeJson(obj) {
  const bytes = enc.encode(JSON.stringify(obj));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlDecodeBytes(b64url) {
  const b64 = String(b64url || "").replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function b64urlDecodeJson(b64url) {
  return JSON.parse(dec.decode(b64urlDecodeBytes(b64url)));
}

export async function verifyRs256Jwt(jwt, jwksUrl, expectedAud, expectedIssuers = []) {
  if (!jwt || typeof jwt !== "string") return null;
  const parts = jwt.split(".");
  if (parts.length !== 3) return null;
  let header, payload;
  try {
    header = b64urlDecodeJson(parts[0]);
    payload = b64urlDecodeJson(parts[1]);
  } catch {
    return null;
  }
  if (header.alg !== "RS256" || !header.kid) return null;
  const now = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== "number" || payload.exp <= now - 30) return null;
  if (typeof payload.nbf === "number" && payload.nbf > now + 60) return null;
  if (expectedAud) {
    const audList = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!audList.includes(expectedAud)) return null;
  }
  if (expectedIssuers.length > 0 && !expectedIssuers.includes(payload.iss)) return null;

  let jwks = jwksCache.get(jwksUrl);
  let jwk = null;
  if (jwks && jwks.expiresAt >= Date.now()) {
    jwk = jwks.keys.find((k) => k.kid === header.kid && k.kty === "RSA") || null;
  }
  if (!jwk) {
    const nowMs = Date.now();
    const nextAllowed = jwksRefetchAfter.get(jwksUrl) || 0;
    if (nowMs < nextAllowed) return null;
    jwksRefetchAfter.set(jwksUrl, nowMs + 60 * 1000);
    const res = await fetch(jwksUrl, { headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    const body = await res.json();
    jwks = { keys: body.keys || [], expiresAt: nowMs + 10 * 60 * 1000 };
    jwksCache.set(jwksUrl, jwks);
    jwk = jwks.keys.find((k) => k.kid === header.kid && k.kty === "RSA") || null;
  }
  if (!jwk) return null;

  const cryptoKey = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"]
  );
  const valid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    b64urlDecodeBytes(parts[2]),
    enc.encode(`${parts[0]}.${parts[1]}`)
  );
  return valid ? payload : null;
}

export async function verifyCloudflareAccessJwt(request, env) {
  const teamRaw = String(env?.CF_ACCESS_TEAM_DOMAIN || "").trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const cfAud = String(env?.CF_ACCESS_AUD || "").trim();
  if (!teamRaw || !cfAud) return null;
  const cookies = parseCookies(request.headers.get("Cookie"));
  const cfJwt = request.headers.get("Cf-Access-Jwt-Assertion") || cookies["CF_Authorization"] || "";
  if (!cfJwt) return null;
  const teamHost = teamRaw.includes(".") ? teamRaw : `${teamRaw}.cloudflareaccess.com`;
  const iss = `https://${teamHost}`;
  const claims = await verifyRs256Jwt(cfJwt, `${iss}/cdn-cgi/access/certs`, cfAud, [iss]).catch(() => null);
  if (!claims?.email) return null;
  return { email: String(claims.email).trim().toLowerCase(), claims };
}

async function hmacSignHex(data, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(String(secret)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(String(data)));
  return toHex(sig);
}

export function parseCookies(header) {
  const map = {};
  for (const pair of (header || "").split(";")) {
    const idx = pair.indexOf("=");
    if (idx > 0) {
      const k = pair.slice(0, idx).trim();
      const raw = pair.slice(idx + 1).trim();
      try { map[k] = decodeURIComponent(raw); } catch { map[k] = raw; }
    }
  }
  return map;
}

export function buildSetCookie(name, value, maxAgeSec = SESS_TTL_SEC) {
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSec}`;
}

export async function signSessionCookie(email, role, secret, sessionVersion = 1) {
  const exp = Math.floor(Date.now() / 1000) + SESS_TTL_SEC;
  const payload = b64urlEncodeJson({ email, role, sv: Number(sessionVersion) || 1, exp });
  const sig = await hmacSignHex(payload, secret);
  return `${payload}.${sig}`;
}

export async function verifySessionCookie(token, secret) {
  if (!token || !secret || typeof token !== "string" || !token.includes(".")) return null;
  const dotIdx = token.indexOf(".");
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expected = await hmacSignHex(payload, secret);
  if (!timingSafeEqualStr(sig, expected)) return null;
  try {
    const data = b64urlDecodeJson(payload);
    if (!data?.email || typeof data.exp !== "number" || data.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function normalizeEmail(raw) {
  const email = String(raw || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) return null;
  return email;
}

export function safeNextPath(raw) {
  const s = String(raw || "/").trim();
  if (!s.startsWith("/") || s.startsWith("//") || s.includes("\\") || /[\r\n]/.test(s)) return "/";
  return s;
}

export async function ensureSchema(db) {
  if (!db || schemaReady.has(db)) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS portal_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      )`
    ),
    db.prepare(`INSERT OR IGNORE INTO portal_settings (key, value) VALUES ('access_mode', 'invite_only')`),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS learners (
        email TEXT PRIMARY KEY,
        display_name TEXT NOT NULL DEFAULT '',
        role TEXT NOT NULL DEFAULT 'learner' CHECK (role IN ('admin', 'learner')),
        status TEXT NOT NULL DEFAULT 'invited' CHECK (status IN ('invited', 'active', 'revoked')),
        active_track TEXT NOT NULL DEFAULT 'fullstack-sec',
        allowed_tracks_json TEXT NOT NULL DEFAULT '["*"]',
        custom_track_json TEXT NOT NULL DEFAULT '[]',
        invite_code_hash TEXT NOT NULL DEFAULT '',
        invite_expires_at INTEGER NOT NULL DEFAULT 0,
        password_hash TEXT NOT NULL DEFAULT '',
        session_version INTEGER NOT NULL DEFAULT 1,
        progress_json TEXT NOT NULL DEFAULT '{}',
        xp INTEGER NOT NULL DEFAULT 0,
        completed_count INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        last_seen_at TEXT NOT NULL DEFAULT ''
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS access_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        full_name TEXT NOT NULL,
        requested_track TEXT NOT NULL DEFAULT 'all',
        requested_scopes_json TEXT NOT NULL DEFAULT '[]',
        reason TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined')),
        ip_hash TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        reviewed_at TEXT NOT NULL DEFAULT '',
        reviewer_note TEXT NOT NULL DEFAULT ''
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS login_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ip_hash TEXT NOT NULL,
        email_hash TEXT NOT NULL,
        created_at INTEGER NOT NULL
      )`
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_login_attempts_ip ON login_attempts (ip_hash, created_at)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_login_attempts_email ON login_attempts (email_hash, created_at)"),
  ]);
  // Idempotent migrations for pre-existing tables
  for (const stmt of [
    "ALTER TABLE access_requests ADD COLUMN requested_scopes_json TEXT NOT NULL DEFAULT '[]'",
    "ALTER TABLE learners ADD COLUMN invite_expires_at INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE learners ADD COLUMN session_version INTEGER NOT NULL DEFAULT 1",
    "ALTER TABLE learners ADD COLUMN allowed_tracks_json TEXT NOT NULL DEFAULT '[\"*\"]'",
  ]) {
    try {
      await db.prepare(stmt).run();
    } catch {
      // Column already exists
    }
  }
  schemaReady.add(db);
}

export async function ensureWhitelistedOwnerRow(db, email) {
  const clean = String(email || "").trim().toLowerCase();
  const displayName = clean.split("@")[0];
  await ensureSchema(db);
  await db.prepare(
    `INSERT INTO learners (email, display_name, role, status, active_track, allowed_tracks_json, custom_track_json, last_seen_at)
     VALUES (?1, ?2, 'admin', 'active', 'all', '["*"]', ?3, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
     ON CONFLICT(email) DO UPDATE SET
       role = 'admin',
       status = 'active',
       allowed_tracks_json = '["*"]',
       last_seen_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
  )
    .bind(clean, displayName, JSON.stringify(ALL_CATALOG_IDS))
    .run();
  return db.prepare(
    `SELECT email, display_name, role, status, active_track, allowed_tracks_json, custom_track_json, password_hash, session_version, progress_json, xp, completed_count, created_at, last_seen_at
     FROM learners WHERE email = ?1`
  )
    .bind(clean)
    .first();
}

export async function getPortalMode(db) {
  if (!db) return "invite_only";
  try {
    await ensureSchema(db);
    const row = await db.prepare("SELECT value FROM portal_settings WHERE key = 'access_mode'").first();
    return row?.value === "open_preview" ? "open_preview" : "invite_only";
  } catch {
    return "invite_only";
  }
}

export async function getAuthenticatedLearner(request, env) {
  if (!env?.LEARNING_DB) return null;
  // 1. Check signed app session cookie (__cs_sess)
  if (env?.LEARNING_SESSION_SECRET) {
    const cookies = parseCookies(request.headers.get("Cookie"));
    const claims = await verifySessionCookie(cookies[SESS_COOKIE], env.LEARNING_SESSION_SECRET);
    if (claims?.email) {
      const email = String(claims.email).toLowerCase();
      try {
        await ensureSchema(env.LEARNING_DB);
        if (isWhitelistedOwner(email, env)) {
          return await ensureWhitelistedOwnerRow(env.LEARNING_DB, email);
        }
        const row = await env.LEARNING_DB.prepare(
          `SELECT email, display_name, role, status, active_track, allowed_tracks_json, custom_track_json, password_hash, session_version, progress_json, xp, completed_count, created_at, last_seen_at
           FROM learners WHERE email = ?1`
        )
          .bind(email)
          .first();
        if (row && row.status !== "revoked") {
          const currentSv = Number(row.session_version || 1);
          const tokenSv = claims.sv === undefined ? 1 : Number(claims.sv);
          if (tokenSv !== currentSv) return null;
          return row;
        }
      } catch {
        return null;
      }
    }
  }
  // 2. Fallback: verified Cloudflare Access RS256 JWT (header or CF_Authorization cookie)
  const cfAuth = await verifyCloudflareAccessJwt(request, env);
  if (cfAuth?.email) {
    try {
      await ensureSchema(env.LEARNING_DB);
      if (isWhitelistedOwner(cfAuth.email, env)) {
        return await ensureWhitelistedOwnerRow(env.LEARNING_DB, cfAuth.email);
      }
      const row = await env.LEARNING_DB.prepare(
        `SELECT email, display_name, role, status, active_track, allowed_tracks_json, custom_track_json, password_hash, session_version, progress_json, xp, completed_count, created_at, last_seen_at
         FROM learners WHERE email = ?1 AND status IN ('invited', 'active')`
      )
        .bind(cfAuth.email)
        .first();
      if (row) return row;
    } catch {
      return null;
    }
  }
  return null;
}

const CS_XP_MAP = {
  hub: 200, "phase-0a": 500, "phase-0b": 500, "phase-0c": 500,
  "track-1": 900, "track-2": 900, "track-3": 900, "track-4": 900,
  capstone: 1200, "course-1": 800, "course-2": 800, "course-3": 850, "course-4": 850,
};

export function computeServerStats(progressObj) {
  const p = progressObj && typeof progressObj === "object" ? progressObj : {};
  const cs = p.cyberskills && typeof p.cyberskills === "object" ? p.cyberskills : {};
  const doneArr = Array.isArray(cs.done) ? [...new Set(cs.done)] : [];
  let xp = 0;
  for (const id of doneArr) {
    if (CS_XP_MAP[id]) xp += CS_XP_MAP[id];
  }
  const checks = cs.checks && typeof cs.checks === "object" ? cs.checks : {};
  for (const pageChecks of Object.values(checks)) {
    if (!pageChecks || typeof pageChecks !== "object") continue;
    for (const v of Object.values(pageChecks)) if (v) xp += 50;
  }
  const claimed = Array.isArray(cs.claimed) ? [...new Set(cs.claimed)] : [];
  xp += claimed.length * 300;

  const de = p.dataskills && typeof p.dataskills === "object" ? p.dataskills : {};
  const deRead = Array.isArray(de.readModules) ? [...new Set(de.readModules)] : [];
  const deQuiz = de.quizzes && typeof de.quizzes === "object" ? Object.values(de.quizzes).filter(Boolean).length : 0;
  xp += deRead.length * 100 + deQuiz * 50;

  const isc2 = p.isc2 && typeof p.isc2 === "object" ? p.isc2 : {};
  const isc2Prog = isc2.progress && typeof isc2.progress === "object" ? isc2.progress : {};
  let isc2Correct = 0;
  let isc2Cards = 0;
  for (const cp of Object.values(isc2Prog)) {
    if (!cp || typeof cp !== "object") continue;
    const ans = cp.answers && typeof cp.answers === "object" ? Object.values(cp.answers) : [];
    isc2Correct += ans.filter((a) => a && a.correct).length;
    isc2Cards += Array.isArray(cp.fcMastered) ? cp.fcMastered.length : 0;
  }
  xp += isc2Correct * 25 + isc2Cards * 15;

  const completedCount = doneArr.filter((id) => id !== "hub").length + (deRead.length >= 10 ? 1 : 0);
  return { xp, completedCount };
}

export function formatLearnerPublic(row) {
  let customTrack = [];
  let progress = {};
  try { customTrack = JSON.parse(row.custom_track_json || "[]"); } catch { customTrack = []; }
  try { progress = JSON.parse(row.progress_json || "{}"); } catch { progress = {}; }
  return {
    email: row.email,
    displayName: row.display_name || row.email.split("@")[0],
    role: row.role,
    status: row.status,
    activeTrack: row.active_track || "fullstack-sec",
    allowedTracks: parseAllowedTracks(row),
    customTrack: Array.isArray(customTrack) ? customTrack : [],
    progress,
    xp: Number(row.xp) || 0,
    completedCount: Number(row.completed_count) || 0,
    hasPassword: Boolean(row.password_hash),
    createdAt: row.created_at || "",
    lastSeenAt: row.last_seen_at || "",
  };
}
