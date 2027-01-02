/* CyberSkills Invite-Only Gate — Strict CSP Logic */
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Theme sync
  function getTheme() {
    try { return localStorage.getItem("cyberskills_theme_v3") || localStorage.getItem("theme") || "dark"; }
    catch { return "dark"; }
  }
  function applyTheme(t) {
    const valid = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", valid);
    const meta = $("#meta-theme-color");
    if (meta) meta.setAttribute("content", valid === "light" ? "#f4f5f6" : "#0a0b0d");
    $("#icon-moon")?.classList.toggle("is-hidden", valid === "light");
    $("#icon-sun")?.classList.toggle("is-hidden", valid !== "light");
    try {
      localStorage.setItem("cyberskills_theme_v3", valid);
      localStorage.setItem("theme", valid);
    } catch {}
  }
  applyTheme(getTheme());
  $("#theme-toggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "light" ? "dark" : "light");
  });

  function showBanner(msg, kind = "info") {
    const b = $("#gate-banner");
    b.className = `banner is-${kind}`;
    b.textContent = msg;
  }
  function hideBanner() {
    const b = $("#gate-banner");
    b.className = "banner is-hidden";
    b.textContent = "";
  }
  function safeNext(raw) {
    const s = String(raw || "/").trim();
    return s && s.startsWith("/") && !s.startsWith("//") && !s.includes("\\") ? s : "/";
  }

  function switchTab(tab) {
    hideBanner();
    $$("[data-tab]").forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    $("#form-login").classList.toggle("is-hidden", tab !== "login");
    $("#form-request").classList.toggle("is-hidden", tab !== "request");
    $("#form-status").classList.toggle("is-hidden", tab !== "status");
  }
  $$("[data-tab]").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

  const params = new URLSearchParams(window.location.search);
  const nextUrl = safeNext(params.get("next") || "/");
  const ssoBtn = $("#cf-sso-btn");
  if (ssoBtn) ssoBtn.href = `/api/auth/cf-sso?next=${encodeURIComponent(nextUrl)}`;

  // Pre-fill invite code passed in URL fragment (#invite=CS-...) without leaking via Referer/logs
  const hashMatch = window.location.hash.match(/invite=([^&]+)/);
  if (hashMatch) {
    try {
      const code = decodeURIComponent(hashMatch[1]);
      const secretEl = $("#login-secret");
      if (secretEl) {
        secretEl.value = code;
        const det = $("#alt-login-details") || secretEl.closest("details");
        if (det) det.open = true;
      }
      showBanner("Invite code pre-filled. Enter your invited email to sign in.", "info");
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {}
  }

  const errParam = params.get("err");
  const preEmail = (params.get("email") || "").trim();
  if (preEmail && $("#req-email")) $("#req-email").value = preEmail;
  if (params.get("tab") === "request") {
    switchTab("request");
  }
  if (errParam === "invalid_invite") {
    showBanner("That invite link is invalid or has been rotated. Request a fresh invite below.", "error");
  } else if (errParam === "sso_unavailable") {
    showBanner("Google Sign-In is temporarily unavailable. Use your invite code below.", "info");
  } else if (errParam === "not_invited") {
    switchTab("request");
    showBanner("Google verified your email, but you don't have access yet. Submit the request below and the admin will review it.", "info");
  }

  // Sync "Everything" master checkbox + granular scope checkboxes + track dropdown
  const masterCb = $("#scope-all");
  const scopeCbs = $$("input[name='req-scope']");
  const trackSel = $("#req-track");

  function syncMasterFromChildren() {
    const allChecked = scopeCbs.length > 0 && scopeCbs.every((c) => c.checked);
    if (masterCb) masterCb.checked = allChecked;
    if (allChecked && trackSel) trackSel.value = "all";
  }

  masterCb?.addEventListener("change", () => {
    scopeCbs.forEach((c) => { c.checked = masterCb.checked; });
    if (masterCb.checked && trackSel) trackSel.value = "all";
    else if (!masterCb.checked && trackSel && trackSel.value === "all") trackSel.value = "custom";
  });

  scopeCbs.forEach((c) => c.addEventListener("change", () => {
    syncMasterFromChildren();
    if (!masterCb?.checked && trackSel && trackSel.value === "all") {
      const checked = scopeCbs.filter((x) => x.checked).map((x) => x.value);
      trackSel.value = checked.length === 1 && checked[0] !== "benefits" ? checked[0] : "custom";
    }
  }));

  trackSel?.addEventListener("change", () => {
    if (trackSel.value === "all") {
      if (masterCb) masterCb.checked = true;
      scopeCbs.forEach((c) => { c.checked = true; });
    }
  });

  // Login form (one-time invite code)
  $("#form-login").addEventListener("submit", async (e) => {
    e.preventDefault();
    hideBanner();
    const btn = $("#login-submit");
    const email = $("#login-email").value.trim();
    const secret = $("#login-secret").value.trim();
    if (!email || !secret) {
      showBanner("Please enter both your invited email and one-time invite code.", "error");
      return;
    }
    btn.disabled = true;
    btn.textContent = "Signing in…";
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, secret }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showBanner(data.error || "Sign-in failed. Check your email and invite code.", "error");
        return;
      }
      showBanner("Signed in! Opening your learning workspace…", "ok");
      window.location.href = nextUrl;
    } catch {
      showBanner("Network error. Please try again.", "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Sign In with Code";
    }
  });

  // Request Invite form
  $("#form-request").addEventListener("submit", async (e) => {
    e.preventDefault();
    hideBanner();
    const btn = $("#req-submit");
    const fullName = $("#req-name").value.trim();
    const email = $("#req-email").value.trim();
    const requestedTrack = $("#req-track").value;
    const reason = $("#req-reason").value.trim();
    const website = $("#req-website").value;
    const requestedScopes = scopeCbs.filter((c) => c.checked).map((c) => c.value);
    if (fullName.length < 2 || !email) {
      showBanner("Please enter your full name and a valid email address.", "error");
      return;
    }
    btn.disabled = true;
    btn.textContent = "Submitting…";
    try {
      const res = await fetch("/api/access/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, requestedTrack, requestedScopes, reason, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showBanner(data.error || "Could not submit your request.", "error");
        return;
      }
      showBanner(data.message || "Request received! You'll get an invite email once approved.", "ok");
      $("#form-request").reset();
      if (masterCb) masterCb.checked = true;
      scopeCbs.forEach((c) => { c.checked = true; });
      if (trackSel) trackSel.value = "all";
    } catch {
      showBanner("Network error. Please try again.", "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Submit Access Request";
    }
  });

  // Check Status form
  $("#form-status").addEventListener("submit", async (e) => {
    e.preventDefault();
    hideBanner();
    const btn = $("#status-submit");
    const email = $("#status-email").value.trim();
    if (!email) {
      showBanner("Enter the email address you used to request access.", "error");
      return;
    }
    btn.disabled = true;
    try {
      const res = await fetch(`/api/access/status?email=${encodeURIComponent(email)}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showBanner(data.error || "Unable to check status.", "error");
        return;
      }
      const kind = data.status === "approved" ? "ok" : data.status === "declined" ? "error" : "info";
      showBanner(data.message || `Status: ${data.status}`, kind);
    } catch {
      showBanner("Network error. Please try again.", "error");
    } finally {
      btn.disabled = false;
    }
  });
})();
