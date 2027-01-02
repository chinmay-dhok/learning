import { formatLearnerPublic, getAuthenticatedLearner, getPortalMode, jsonResp } from "../_lib/auth.js";

export async function onRequestGet({ request, env }) {
  const learner = await getAuthenticatedLearner(request, env);
  if (!learner) {
    return jsonResp({ error: "Not authenticated." }, 401);
  }
  const portalMode = await getPortalMode(env.LEARNING_DB);
  return jsonResp({
    ok: true,
    portalMode,
    learner: formatLearnerPublic(learner),
  });
}
