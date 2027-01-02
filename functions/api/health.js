import { jsonResp } from "../_lib/auth.js";

export async function onRequestGet() {
  return jsonResp({ ok: true });
}
