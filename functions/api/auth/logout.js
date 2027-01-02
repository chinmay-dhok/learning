import {
  SESS_COOKIE,
  buildSetCookie,
  ensureSchema,
  getAuthenticatedLearner,
  isSameOriginMutation,
  jsonResp,
} from "../../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  if (!isSameOriginMutation(request)) {
    return jsonResp({ error: "Cross-origin request rejected." }, 403);
  }
  try {
    const body = await request.clone().json().catch(() => ({}));
    if (body?.revokeAll && env?.LEARNING_DB) {
      const learner = await getAuthenticatedLearner(request, env);
      if (learner?.email) {
        await ensureSchema(env.LEARNING_DB);
        await env.LEARNING_DB.prepare(
          "UPDATE learners SET session_version = session_version + 1 WHERE email = ?1"
        )
          .bind(learner.email)
          .run();
      }
    }
  } catch {}
  return jsonResp(
    { ok: true },
    200,
    { "Set-Cookie": buildSetCookie(SESS_COOKIE, "", 0) }
  );
}
