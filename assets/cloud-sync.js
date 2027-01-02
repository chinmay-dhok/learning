/* ==========================================================================
   CyberSkills Personal Learning Cloud — Cross-Studio Sync & Account Bridge
   Lightweight, strict-CSP script included on CyberSkills, /isc2/, /data-engineering/, /account.html
   ========================================================================== */

(function () {
  "use strict";

  const THEME_KEYS = ["cyberskills_theme_v3", "theme"];

  function readUnifiedTheme() {
    try {
      for (const k of THEME_KEYS) {
        const v = localStorage.getItem(k);
        if (v === "light" || v === "dark") return v;
      }
      const iscRaw = localStorage.getItem("isc2_9cert_studio_v2");
      if (iscRaw) {
        const parsed = JSON.parse(iscRaw);
        if (parsed?.theme === "light" || parsed?.theme === "dark") return parsed.theme;
      }
    } catch {}
    return null;
  }

  function writeUnifiedTheme(mode) {
    if (mode !== "light" && mode !== "dark") return;
    try {
      for (const k of THEME_KEYS) localStorage.setItem(k, mode);
      const iscRaw = localStorage.getItem("isc2_9cert_studio_v2");
      if (iscRaw) {
        const parsed = JSON.parse(iscRaw);
        parsed.theme = mode;
        localStorage.setItem("isc2_9cert_studio_v2", JSON.stringify(parsed));
      }
    } catch {}
  }

  function syncThemeOnBoot() {
    const t = readUnifiedTheme();
    if (!t) return;
    document.documentElement.setAttribute("data-theme", t);
    writeUnifiedTheme(t);
  }
  syncThemeOnBoot();

  // Read unified local snapshot across all 3 studios
  function readLocalSnapshot() {
    const parseJson = (key, fallback) => {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch { return fallback; }
    };
    const iscRaw = parseJson("isc2_9cert_studio_v2", {});
    return {
      cyberskills: {
        done: parseJson("cyberskills_done_v3", []),
        checks: parseJson("cyberskills_checks_v3", {}),
        claimed: parseJson("cyberskills_claimed_v3", []),
        days: parseJson("cyberskills_days_v3", []),
        perks: parseJson("cyberskills_perks_v1", []),
        flowSteps: parseJson("cyberskills_flow_steps_v1", {}),
        mins: parseInt(localStorage.getItem("cyberskills_mins_v3") || "0", 10) || 0,
      },
      dataskills: {
        readModules: parseJson("dataskills_read_v1", []),
        quizzes: parseJson("dataskills_quizzes_v1", {}),
        sprintChecks: parseJson("dataskills_sprint_cb_v1", []),
      },
      isc2: {
        activeCert: iscRaw.activeCert || "cc",
        progress: iscRaw.progress || {},
      },
    };
  }

  function mergeAndWriteLocal(cloud) {
    if (!cloud || typeof cloud !== "object") return false;
    const local = readLocalSnapshot();
    let changed = false;

    const unionArr = (a, b) => [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])];

    // CyberSkills
    const cCs = cloud.cyberskills || {};
    const lCs = local.cyberskills;
    const done = unionArr(lCs.done, cCs.done);
    if (done.length !== lCs.done.length) changed = true;
    const claimed = unionArr(lCs.claimed, cCs.claimed);
    if (claimed.length !== lCs.claimed.length) changed = true;
    const days = unionArr(lCs.days, cCs.days);
    const perks = unionArr(lCs.perks, cCs.perks);
    const mins = Math.max(lCs.mins, Number(cCs.mins) || 0);
    const checks = { ...lCs.checks };
    for (const [pg, obj] of Object.entries(cCs.checks || {})) {
      checks[pg] = { ...(checks[pg] || {}), ...(obj || {}) };
    }
    const flowSteps = { ...(lCs.flowSteps || {}) };
    for (const [fk, arr] of Object.entries(cCs.flowSteps || {})) {
      flowSteps[fk] = unionArr(flowSteps[fk], arr);
    }
    try {
      localStorage.setItem("cyberskills_done_v3", JSON.stringify(done));
      localStorage.setItem("cyberskills_claimed_v3", JSON.stringify(claimed));
      localStorage.setItem("cyberskills_days_v3", JSON.stringify(days));
      localStorage.setItem("cyberskills_perks_v1", JSON.stringify(perks));
      localStorage.setItem("cyberskills_mins_v3", String(mins));
      localStorage.setItem("cyberskills_checks_v3", JSON.stringify(checks));
      localStorage.setItem("cyberskills_flow_steps_v1", JSON.stringify(flowSteps));
    } catch {}

    // DataSkills
    const cDe = cloud.dataskills || {};
    const lDe = local.dataskills;
    const deRead = unionArr(lDe.readModules, cDe.readModules);
    if (deRead.length !== lDe.readModules.length) changed = true;
    const deQuiz = { ...(cDe.quizzes || {}), ...(lDe.quizzes || {}) };
    const deSprint = Array.isArray(lDe.sprintChecks) && lDe.sprintChecks.length ? lDe.sprintChecks : (cDe.sprintChecks || []);
    try {
      localStorage.setItem("dataskills_read_v1", JSON.stringify(deRead));
      localStorage.setItem("dataskills_quizzes_v1", JSON.stringify(deQuiz));
      if (deSprint.length) localStorage.setItem("dataskills_sprint_cb_v1", JSON.stringify(deSprint));
    } catch {}

    // ISC2
    const cIsc = cloud.isc2 || {};
    const lIsc = local.isc2;
    const mergedProg = { ...(lIsc.progress || {}) };
    for (const [cid, cp] of Object.entries(cIsc.progress || {})) {
      const old = mergedProg[cid] || {};
      mergedProg[cid] = {
        answers: { ...(cp?.answers || {}), ...(old.answers || {}) },
        bookmarks: unionArr(old.bookmarks, cp?.bookmarks),
        missed: Array.isArray(old.missed) && old.missed.length ? old.missed : (cp?.missed || []),
        streak: Math.max(Number(old.streak) || 0, Number(cp?.streak) || 0),
        bestStreak: Math.max(Number(old.bestStreak) || 0, Number(cp?.bestStreak) || 0),
        fcMastered: unionArr(old.fcMastered, cp?.fcMastered),
        guideDomain: old.guideDomain || cp?.guideDomain || "all",
        quizDomain: old.quizDomain || cp?.quizDomain || "all",
        fcDomain: old.fcDomain || cp?.fcDomain || "all",
        fcOnlyUnmastered: Boolean(old.fcOnlyUnmastered ?? cp?.fcOnlyUnmastered),
      };
    }
    try {
      const existingIsc = JSON.parse(localStorage.getItem("isc2_9cert_studio_v2") || "{}");
      existingIsc.progress = mergedProg;
      if (!existingIsc.activeCert) existingIsc.activeCert = cIsc.activeCert || "cc";
      existingIsc.theme = readUnifiedTheme() || existingIsc.theme || "dark";
      localStorage.setItem("isc2_9cert_studio_v2", JSON.stringify(existingIsc));
    } catch {}

    return changed;
  }

  // Inject compact Account pill into header across studios
  function injectAccountPill(learner) {
    if (window.location.pathname.includes("account") || window.location.pathname.includes("access")) return;
    const existing = document.getElementById("cs-account-pill");
    const prefix = (window.location.pathname.includes("/isc2") || window.location.pathname.includes("/data-engineering")) ? "../" : "./";
    const href = `${prefix}account.html`;
    const initials = (learner?.displayName || learner?.email || "ME").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    const label = learner ? `${initials} · My Track` : "Sign In";

    const host = document.querySelector(".gs-header-right") || document.querySelector(".nav-actions");
    if (!host) return;

    if (existing) {
      existing.textContent = label;
      existing.href = href;
    } else {
      const a = document.createElement("a");
      a.id = "cs-account-pill";
      a.href = href;
      a.className = "cs-account-pill";
      a.textContent = label;
      a.setAttribute("title", learner ? `Signed in as ${learner.email}` : "Open personal account & tracks");
      host.insertAdjacentElement("afterbegin", a);
    }
  }

  // Keep track of theme mutations across pages
  const origSetAttr = Element.prototype.setAttribute;
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest("[data-theme-mode]") || t.closest("#theme-toggle")) {
      setTimeout(() => {
        const cur = document.documentElement.getAttribute("data-theme");
        if (cur === "light" || cur === "dark") writeUnifiedTheme(cur);
      }, 30);
    }
    if (t.closest(".mastery-cb, .quiz-opt, #fc-master-btn, #fc-review-btn, #hero-mint-btn, .action-btn, [data-action='mark-read']")) {
      schedulePush();
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t instanceof Element && (t.classList.contains("mastery-cb") || t.classList.contains("sprint-cb"))) {
      schedulePush();
    }
  });

  let signedInLearner = null;
  let pushTimer = null;

  async function pushProgress(useKeepalive = false) {
    if (!signedInLearner) return;
    try {
      const payload = JSON.stringify({ progress: readLocalSnapshot() });
      await fetch("/api/me/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: useKeepalive,
      });
    } catch {}
  }

  function schedulePush() {
    if (!signedInLearner) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => pushProgress(false), 900);
  }

  async function hydrate(opts) {
    const strict = Boolean(opts && opts.strict);
    const timeoutMs = (opts && opts.timeoutMs) || 8000;
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await fetch("/api/me", { signal: ctrl ? ctrl.signal : undefined, credentials: "same-origin" });
      if (res.status === 401 || res.status === 403) {
        injectAccountPill(null);
        return null;
      }
      if (!res.ok) {
        if (strict) throw new Error(`HTTP ${res.status}`);
        injectAccountPill(null);
        return null;
      }
      const data = await res.json();
      signedInLearner = data.learner;
      const hadNew = mergeAndWriteLocal(signedInLearner.progress);
      injectAccountPill(signedInLearner);
      if (hadNew && typeof window.updateProgressUI === "function") {
        window.updateProgressUI();
      }
      window.dispatchEvent(new CustomEvent("cs-cloud-ready", { detail: { learner: signedInLearner, portalMode: data.portalMode } }));
      // Push merged local state back if local had anything cloud lacked
      schedulePush();
      return data;
    } catch (err) {
      if (strict) throw err;
      return null;
    } finally {
      if (tid) clearTimeout(tid);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && signedInLearner) pushProgress(true);
  });

  // Expose API cleanly for account.js & dashboard
  window.CS_CLOUD = {
    readLocalSnapshot,
    mergeAndWriteLocal,
    pushProgress,
    schedulePush,
    hydrate,
    injectAccountPill,
    writeUnifiedTheme,
    readUnifiedTheme,
    getLearner: () => signedInLearner,
    setLearner: (l) => { signedInLearner = l; injectAccountPill(l); },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { if (!window.location.pathname.includes("account")) hydrate(); });
  } else if (!window.location.pathname.includes("account")) {
    hydrate();
  }
})();
