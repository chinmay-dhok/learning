/* Outbound transactional mailer via Resend REST API (zero deps · Workers-native). */

import { sha256Hex } from "./auth.js";

const RESEND_API_URL = "https://api.resend.com/emails";
const DEFAULT_FROM = "Chinmay Dhok <hello@chinmaydhok.com>";
const DEFAULT_REPLY_TO = "hello@chinmaydhok.com";
const DEFAULT_LEARNING_ORIGIN = "https://learning.chinmaydhok.com";

export const TRACK_LABELS = {
  "all": "Everything (All 23)",
  "fullstack-sec": "Full-Stack Security",
  "cloud-specialist": "Cloud Security C1–C4",
  "isc2-cert": "ISC2 9-Cert Studio",
  "data-sec": "DataSkills DE",
  "custom": "Custom / Individual",
};

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatFirstName(name, email) {
  const raw = String(name || String(email || "").split("@")[0] || "").trim().split(/\s+/)[0] || "";
  return raw.replace(/'s$/i, "").replace(/[^a-zA-Z0-9-]/g, "") || "there";
}

export function buildLearningInviteEmail({ name, email, activeTrack, inviteCode, inviteUrl, origin, isReset = false }) {
  const first = formatFirstName(name, email);
  const safeOrigin = /^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(String(origin || ""))
    ? String(origin)
    : DEFAULT_LEARNING_ORIGIN;
  const trackLabel = TRACK_LABELS[activeTrack] || TRACK_LABELS.all;
  const hasCode = Boolean(inviteCode && inviteUrl);
  const subject = isReset
    ? "New Access Code — CyberSkills Learning Cloud"
    : "You're Invited — CyberSkills Learning Cloud";
  const pillText = isReset ? "ACCESS CODE RESET" : "INVITE-ONLY ACCESS GRANTED";
  const heading = isReset
    ? `Hi ${first}, here is your new access code`
    : "Welcome to CyberSkills Learning Cloud";

  const safeFirst = escapeHtml(first);
  const safeEmail = escapeHtml(email);
  const safeTrack = escapeHtml(trackLabel);
  const safeHref = escapeHtml(safeOrigin);

  const fallbackHtml = hasCode
    ? `<tr><td style="padding:12px 24px 0 24px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#161b22;border:1px dashed #334155;border-radius:10px;">
          <tr><td style="padding:12px 14px;font-family:'SFMono-Regular',Consolas,monospace;font-size:12px;color:#cbd5e1;line-height:1.6;">
            <strong style="color:#94a3b8;font-family:Arial,sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">No Google account? One-time fallback</strong><br/>
            Invite Code: <strong style="color:#8ab4f8;">${escapeHtml(inviteCode)}</strong><br/>
            Magic Link: <a href="${escapeHtml(inviteUrl)}" style="color:#8ab4f8;text-decoration:none;">${escapeHtml(inviteUrl)}</a>
          </td></tr>
        </table>
      </td></tr>`
    : "";

  const html = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4f6;padding:24px 12px;font-family:'Google Sans',Arial,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#0d1117;border-radius:16px;overflow:hidden;border:1px solid #1f2937;">
      <tr><td style="height:4px;background-color:#4285f4;background:linear-gradient(90deg,#ea4335 0%,#d93b7a 30%,#8b3fe6 64%,#4285f4 100%);font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:28px 24px 8px 24px;">
        <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#172554;border:1px solid #1d4ed8;color:#93c5fd;font-family:'SFMono-Regular',Consolas,monospace;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">${escapeHtml(pillText)}</span>
        <h1 style="margin:14px 0 8px 0;font-size:24px;line-height:1.25;color:#f8fafc;font-weight:700;">${escapeHtml(heading)}</h1>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#cbd5e1;">Hi ${safeFirst}, ${isReset ? "a fresh one-time sign-in code has been generated" : "thank you for requesting to learn and grow with our cybersecurity, cloud &amp; data engineering program"}. Your personal access for <strong style="color:#f8fafc;">${safeEmail}</strong> is ${isReset ? "ready" : "now live"} — assigned scope: <strong style="color:#81c995;">${safeTrack}</strong>.</p>
      </td></tr>
      <tr><td style="padding:14px 24px 0 24px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td width="49%" valign="top" style="background:#161b22;border:1px solid #263041;border-radius:10px;padding:12px 14px;">
              <div style="font-size:13px;font-weight:700;color:#f2f3f5;">12-Wk Security &amp; Cloud C1–C4</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:3px;">Git, Python, OWASP, SAST, GRC &amp; Terraform</div>
            </td>
            <td width="2%">&nbsp;</td>
            <td width="49%" valign="top" style="background:#161b22;border:1px solid #263041;border-radius:10px;padding:12px 14px;">
              <div style="font-size:13px;font-weight:700;color:#f2f3f5;">ISC2 9-Cert Study Studio</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:3px;">56 domains, 137 Qs, 134 cards &amp; 5 labs</div>
            </td>
          </tr>
          <tr><td colspan="3" style="height:8px;font-size:0;">&nbsp;</td></tr>
          <tr>
            <td width="49%" valign="top" style="background:#161b22;border:1px solid #263041;border-radius:10px;padding:12px 14px;">
              <div style="font-size:13px;font-weight:700;color:#f2f3f5;">DataSkills Medallion DE</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:3px;">10 modules: API simulator, PySpark &amp; SQL</div>
            </td>
            <td width="2%">&nbsp;</td>
            <td width="49%" valign="top" style="background:#161b22;border:1px solid #263041;border-radius:10px;padding:12px 14px;">
              <div style="font-size:13px;font-weight:700;color:#f2f3f5;">12 Free Perks &amp; Certs Hub</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:3px;">Google Dev, ISC2, Cloudflare &amp; MS Labs</div>
            </td>
          </tr>
        </table>
      </td></tr>
      <tr><td style="padding:20px 24px 8px 24px;">
        <a href="${safeHref}/" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#1a73e8;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">Launch Learning Cloud →</a>
        <p style="margin:12px 0 0 0;font-size:13px;color:#cbd5e1;line-height:1.5;">Just click <strong style="color:#f8fafc;">Continue with Google</strong> using <strong>${safeEmail}</strong> — no password needed. Your track, checklists &amp; progress sync automatically across devices.</p>
      </td></tr>
      ${fallbackHtml}
      <tr><td style="padding:20px 24px 26px 24px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #1f2937;">
          <tr><td style="padding-top:14px;font-size:12px;line-height:1.6;color:#94a3b8;">
            Best Regards,<br/>
            <strong style="color:#f2f3f5;">Chinmay Dhok</strong> · Security Professional<br/>
            <a href="https://chinmaydhok.com/" style="color:#8ab4f8;text-decoration:none;">chinmaydhok.com</a> · <a href="${safeHref}/" style="color:#8ab4f8;text-decoration:none;">learning.chinmaydhok.com</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </td></tr>
</table>`;

  const textLines = [
    `Hi ${first},`,
    "",
    isReset
      ? "A fresh one-time sign-in code has been generated for your CyberSkills Learning Cloud account."
      : "Thank you for requesting to learn and grow with our cybersecurity, cloud & data engineering program — your personal invite to CyberSkills Learning Cloud is now active!",
    "",
    `Assigned scope: ${trackLabel}`,
    "What's unlocked:",
    "• 12-Week Security Path & Cloud Security C1–C4",
    "• ISC2 9-Cert Study Studio (56 domains, 137 Qs, 134 cards & 5 labs)",
    "• DataSkills Medallion DE (10 interactive modules)",
    "• 12 Free Developer & Security Perks Hub",
    "",
    "How to sign in (instant — no password needed):",
    `1. Open ${safeOrigin}/`,
    `2. Click "Continue with Google" using ${email}`,
  ];
  if (hasCode) {
    textLines.push("", "No Google account? Use this one-time fallback:", `• Invite Code: ${inviteCode}`, `• Magic Link: ${inviteUrl}`);
  }
  textLines.push("", "Best Regards,", "Chinmay Dhok", "Security Professional", "https://chinmaydhok.com/");

  return { subject, html, text: textLines.join("\n") };
}

export async function sendResendEmail(env, { to, subject, html, text, idempotencyKey }) {
  const apiKey = String(env?.RESEND_API_KEY || "").trim();
  if (!apiKey) {
    return { sent: false, skipped: true, reason: "Email sending is not configured." };
  }
  const recipient = String(to || "").trim().toLowerCase();
  if (!recipient || !recipient.includes("@")) {
    return { sent: false, skipped: true, reason: "Invalid recipient email." };
  }

  const from = String(env?.RESEND_FROM || DEFAULT_FROM).trim() || DEFAULT_FROM;
  const replyTo = String(env?.RESEND_REPLY_TO || DEFAULT_REPLY_TO).trim() || DEFAULT_REPLY_TO;
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
  if (idempotencyKey) {
    headers["Idempotency-Key"] = String(idempotencyKey).slice(0, 250);
  }

  try {
    const res = await fetch(RESEND_API_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: replyTo,
        subject,
        html,
        text,
      }),
      signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(8000) : undefined,
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        sent: false,
        status: res.status,
        error: String(payload?.message || `Email provider returned HTTP ${res.status}`),
      };
    }
    return { sent: true, id: payload?.id || "", from };
  } catch (err) {
    return { sent: false, error: err?.message || "Failed to reach email provider." };
  }
}

export async function sendLearningInviteEmail(env, opts) {
  const { subject, html, text } = buildLearningInviteEmail(opts);
  const keyMaterial = opts.inviteCode
    ? `code:${opts.inviteCode}`
    : `manual:${opts.email}:${Math.floor(Date.now() / 15000)}`;
  const keyHash = await sha256Hex(keyMaterial);
  return sendResendEmail(env, {
    to: opts.email,
    subject,
    html,
    text,
    idempotencyKey: `learning-invite-${keyHash.slice(0, 24)}`,
  });
}

export async function sendLearningAccessRequestAlert(env, { fullName, email, requestedTrack, requestedScopes, reason, origin }) {
  const to = String(env?.ADMIN_NOTIFY_EMAIL || "notification@chinmaydhok.com").trim().toLowerCase();
  const safeOrigin = /^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(String(origin || ""))
    ? String(origin)
    : DEFAULT_LEARNING_ORIGIN;
  const adminUrl = "https://app.chinmaydhok.com/?view=iam";
  const trackLabel = TRACK_LABELS[requestedTrack] || String(requestedTrack || "all");
  const scopeText = Array.isArray(requestedScopes) && requestedScopes.length
    ? `${trackLabel} (${requestedScopes.join(", ")})`
    : trackLabel;
  const subject = `Access Request — ${fullName} (Learning Cloud)`;
  const html = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4f6;padding:24px 12px;font-family:'Google Sans',Arial,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="580" cellspacing="0" cellpadding="0" style="max-width:580px;width:100%;background:#0d1117;border-radius:16px;overflow:hidden;border:1px solid #1f2937;">
      <tr><td style="height:4px;background:linear-gradient(90deg,#ea4335,#d93b7a,#8b3fe6,#4285f4);font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:24px;">
        <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#172554;border:1px solid #1d4ed8;color:#93c5fd;font-family:monospace;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">NEW LEARNING REQUEST</span>
        <h1 style="margin:12px 0 8px;font-size:20px;color:#f8fafc;">${escapeHtml(fullName)} requested access</h1>
        <p style="margin:0 0 12px;font-size:13.5px;color:#cbd5e1;line-height:1.6;">
          Email: <strong style="color:#f8fafc;">${escapeHtml(email)}</strong><br/>
          Track: <strong style="color:#81c995;">${escapeHtml(scopeText)}</strong>${reason ? `<br/>Note: ${escapeHtml(reason)}` : ""}
        </p>
        <a href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:10px 20px;border-radius:999px;background:#1a73e8;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;">Review in Learning Admin →</a>
      </td></tr>
    </table>
  </td></tr>
</table>`;
  const text = [
    `New Learning Cloud access request`,
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Track: ${scopeText}`,
    ...(reason ? [`Note: ${reason}`] : []),
    "",
    `Review & approve: ${adminUrl}`,
  ].join("\n");
  const keyHash = await sha256Hex(`learning-req-alert:${email}:${new Date().toISOString().slice(0, 10)}`);
  return sendResendEmail(env, {
    to,
    subject,
    html,
    text,
    idempotencyKey: `learning-req-${keyHash.slice(0, 24)}`,
  });
}
