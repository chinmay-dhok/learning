import {
  checkLoginRateLimit,
  ensureSchema,
  jsonResp,
  normalizeEmail,
  recordLoginFailure,
} from "../../_lib/auth.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const email = normalizeEmail(url.searchParams.get("email"));
  if (!email) {
    return jsonResp({ error: "Enter a valid email address." }, 400);
  }
  if (!env?.LEARNING_DB) {
    return jsonResp({
      status: "received",
      message: "If your request has been approved, sign in with Google or your one-time invite code.",
    });
  }

  await ensureSchema(env.LEARNING_DB);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (await checkLoginRateLimit(env.LEARNING_DB, ip, `status:${ip}`)) {
    return jsonResp({ error: "Too many status checks. Please wait a few minutes." }, 429);
  }
  await recordLoginFailure(env.LEARNING_DB, ip, `status:${ip}`);

  // Uniform privacy-preserving response to prevent owner/learner enumeration
  return jsonResp({
    status: "checked",
    message: "If your request has been approved, click Continue with Google on the Sign In tab (or use your invite code).",
  });
}
