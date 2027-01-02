/* ==========================================================================
   ISC2 9-Certification Interactive Study Studio — Strict-CSP Engine
   Zero innerHTML · Zero inline handlers · Per-cert localStorage tracking
   ========================================================================== */

(function () {
  "use strict";

  const CC_RAW = window.CC_DATA;
  const EXTRA = window.ISC2_CERTS_EXTRA || {};

  // Unified catalog of all 9 ISC2 certifications
  const CERTS = {
    cc: {
      id: "cc",
      code: "CC",
      name: "Certified in Cybersecurity",
      shortName: "CC",
      tier: "Foundation",
      format: "CAT · 2h",
      items: "100–125 Qs",
      pass: "700 / 1000",
      outlineNote: "Updated 2026 5-domain blueprint with AI fundamentals woven across every domain.",
      url: "https://www.isc2.org/certifications/cc",
      lead: "Original scenario quizzes, deep-dive domain guides, spaced-review flashcards, and hands-on security labs — aligned to the updated 5-domain blueprint with AI concepts across every topic.",
      strategy: [
        "Safety & ethics first: Protect human life before data, systems, or profit. Always follow the 4 ISC2 Canons.",
        "Manager/policy lens over gadget tweaking: Distinguish FIRST vs. BEST vs. MOST cost-effective carefully.",
        "You cannot go back in CAT: Read each stem twice, eliminate two weak distractors immediately, and pace ~55–65 seconds per question.",
        "AI across all 5 domains: Expect questions on data poisoning, shadow-AI governance, model privacy, and human-in-the-loop oversight."
      ],
      domains: CC_RAW.domains,
      questions: CC_RAW.questions,
      flashcards: CC_RAW.flashcards,
      cheatSheets: CC_RAW.cheatSheets
    },
    ...EXTRA
  };

  const CERT_ORDER = ["cc", "sscp", "cissp", "ccsp", "cgrc", "csslp", "issap", "issep", "issmp"];
  const STORAGE_KEY = "isc2_9cert_studio_v2";
  const LEGACY_CC_KEY = "cc_studio_state_v1";

  function emptyCertProgress() {
    return { answers: {}, bookmarks: [], missed: [], streak: 0, bestStreak: 0, fcMastered: [], guideDomain: "all", quizDomain: "all", fcDomain: "all", fcOnlyUnmastered: false };
  }

  function loadGlobalState() {
    const sharedTheme = (() => {
      try {
        return localStorage.getItem("cyberskills_theme_v3") || localStorage.getItem("theme");
      } catch { return null; }
    })();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.progress) parsed.progress = {};
        if (sharedTheme === "light" || sharedTheme === "dark") parsed.theme = sharedTheme;
        return Object.assign({ theme: "dark", view: "overview", activeCert: "cc", quizMode: "practice", progress: {} }, parsed);
      }
      // Migrate legacy CC v1 progress if present
      const legacyRaw = localStorage.getItem(LEGACY_CC_KEY);
      const base = { theme: sharedTheme === "light" ? "light" : "dark", view: "overview", activeCert: "cc", quizMode: "practice", progress: {} };
      if (legacyRaw) {
        const leg = JSON.parse(legacyRaw);
        if (!sharedTheme && leg.theme) base.theme = leg.theme;
        base.progress.cc = Object.assign(emptyCertProgress(), {
          answers: leg.answers || {},
          bookmarks: leg.bookmarks || [],
          missed: leg.missed || [],
          streak: leg.streak || 0,
          bestStreak: leg.bestStreak || 0,
          fcMastered: leg.fcMastered || []
        });
      }
      return base;
    } catch {
      return { theme: sharedTheme === "light" ? "light" : "dark", view: "overview", activeCert: "cc", quizMode: "practice", progress: {} };
    }
  }

  let gState = loadGlobalState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(gState)); } catch {}
  }

  function currentCert() { return CERTS[gState.activeCert] || CERTS.cc; }
  function certProg(certId = gState.activeCert) {
    if (!gState.progress[certId]) gState.progress[certId] = emptyCertProgress();
    return gState.progress[certId];
  }

  // Runtime state
  let guideQuery = "";
  let quizSession = { active: false, list: [], idx: 0, picks: {}, timer: null, secsLeft: 1500, finished: false };
  let fcDeck = [];
  let fcIdx = 0;
  let ctrlIdx = 0, ctrlScore = 0, ctrlCat = null, ctrlFn = null;
  let matchState = { leftPick: null, rightPick: null, matched: new Set(), rightOrder: [] };
  let toastTimer = null;
  let labsReady = false;

  // DOM helpers (Strict CSP — NEVER innerHTML or setAttribute("style"))
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "styleObj" && typeof v === "object") Object.assign(node.style, v);
        else if (k === "hidden") node.hidden = Boolean(v);
        else if (k === "disabled") node.disabled = Boolean(v);
        else node.setAttribute(k, v === true ? "" : String(v));
      }
    }
    for (const c of children) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.from(document.querySelectorAll(sel)); }

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2300);
  }

  function domainById(cert, id) { return cert.domains.find((d) => d.id === Number(id)) || cert.domains[0]; }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Theme (synced across CyberSkills & Portfolio)
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", gState.theme);
    const metaTheme = $("#meta-theme-color");
    if (metaTheme) metaTheme.setAttribute("content", gState.theme === "light" ? "#f4f5f6" : "#0a0b0d");
    const isLight = gState.theme === "light";
    $("#theme-icon-moon").classList.toggle("is-hidden", isLight);
    $("#theme-icon-sun").classList.toggle("is-hidden", !isLight);
  }

  // Progress Stats
  function certStats(certId) {
    const cert = CERTS[certId];
    const p = certProg(certId);
    const ansIds = Object.keys(p.answers);
    const answered = ansIds.length;
    const correct = ansIds.filter((id) => p.answers[id].correct).length;
    const quizAcc = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const quizCov = cert.questions.length ? Math.round((correct / cert.questions.length) * 100) : 0;
    const cardCov = cert.flashcards.length ? Math.round((p.fcMastered.length / cert.flashcards.length) * 100) : 0;
    const readiness = Math.round(quizCov * 0.6 + cardCov * 0.4);
    return { answered, correct, quizAcc, quizCov, cardCov, readiness };
  }

  function domainMastery(cert, p, domainId) {
    const qs = cert.questions.filter((q) => q.domain === domainId);
    const qCorrect = qs.filter((q) => p.answers[q.id]?.correct).length;
    const fcs = cert.flashcards.filter((f) => f.domain === domainId);
    const fMaster = fcs.filter((f) => p.fcMastered.includes(f.id)).length;
    const parts = [];
    if (qs.length) parts.push({ w: 0.6, v: qCorrect / qs.length });
    if (fcs.length) parts.push({ w: 0.4, v: fMaster / fcs.length });
    const wSum = parts.reduce((acc, x) => acc + x.w, 0);
    const pct = wSum ? Math.round((parts.reduce((acc, x) => acc + x.w * x.v, 0) / wSum) * 100) : 0;
    return { qCorrect, qTotal: qs.length, fMaster, fTotal: fcs.length, pct };
  }

  // Render 9-Cert Switcher
  function renderCertSwitcher() {
    const strip = $("#cert-switcher");
    strip.replaceChildren(...CERT_ORDER.map((id) => {
      const c = CERTS[id];
      const st = certStats(id);
      const active = gState.activeCert === id;
      return el("button", {
        type: "button",
        role: "tab",
        "aria-selected": active ? "true" : "false",
        class: `cert-pill${active ? " is-active" : ""}`,
        "data-select-cert": id,
        "data-tip": c.name
      },
        el("span", { class: "cert-pill-dot", "aria-hidden": "true" }),
        el("span", { text: c.code }),
        el("span", { class: "cert-pill-pct", text: `${st.readiness}%` })
      );
    }));
  }

  // Build dynamic conic-gradient ring for 4..8 domains
  function renderHeroAndKPIs() {
    const cert = currentCert();
    const p = certProg();
    const s = certStats(cert.id);

    renderCertSwitcher();

    $("#hero-eyebrow").textContent = `ISC2 ${cert.code} · ${cert.tier.toUpperCase()}`;
    const titleEl = $("#hero-title");
    titleEl.replaceChildren(
      "Master the ",
      el("span", { class: "aaa-ring-text", text: `${cert.code} exam` }),
      " with interactive practice."
    );
    $("#hero-lead").textContent = cert.lead;
    $("#hero-meta-note").textContent = `${cert.outlineNote} Progress saves locally per certification.`;
    $("#ring-badge").textContent = cert.format;
    $("#ring-readiness-pct").textContent = `${s.readiness}%`;
    $("#nav-readiness-text").textContent = `${cert.code} · ${s.readiness}%`;

    // Conic gradient stops
    let acc = 0;
    const totalW = cert.domains.reduce((sum, d) => sum + d.weight, 0) || 100;
    const stops = cert.domains.map((d) => {
      const start = acc;
      acc += (d.weight / totalW) * 100;
      return `${d.colorHex} ${start.toFixed(1)}% ${acc.toFixed(1)}%`;
    });
    $("#hero-conic-ring").style.background = `conic-gradient(${stops.join(", ")})`;

    // Legend
    $("#hero-ring-legend").replaceChildren(...cert.domains.map((d) =>
      el("li", null,
        el("span", { class: "legend-swatch", styleObj: { backgroundColor: d.colorHex } }),
        el("span", { text: `${d.code} · ${d.short}` }),
        el("span", { class: "legend-weight", text: `${d.weight}%` })
      )
    ));

    // Ledger
    $("#ledger-format").textContent = `${cert.items} · ${cert.format.split("·")[1].trim()}`;
    $("#ledger-format-desc").textContent = cert.format.startsWith("CAT")
      ? "Computerized Adaptive Testing (CAT)"
      : "Linear exam format at Pearson VUE";
    $("#ledger-pass").textContent = cert.pass;
    $("#ledger-pass-desc").textContent = `Scaled score across ${cert.domains.length} weighted domains`;
    const exploreBtn = $("#hero-explore-btn");
    if (exploreBtn) exploreBtn.textContent = `Explore ${cert.domains.length} Domains`;
    const ledgerBand = $("#ledger-band");
    if (ledgerBand) ledgerBand.setAttribute("aria-label", `${cert.code} exam quick facts`);

    $("#kpi-quiz-score").textContent = `${s.correct} / ${cert.questions.length}`;
    $("#kpi-quiz-acc").textContent = s.answered
      ? `${s.quizAcc}% accuracy (${s.answered} answered)`
      : "No questions answered yet";
    $("#kpi-cards-mastered").textContent = `${p.fcMastered.length} / ${cert.flashcards.length}`;
    $("#kpi-streak").textContent = `Streak: ${p.streak} (best ${p.bestStreak})`;
    $("#qa-quiz-meta").textContent = `${cert.questions.length} original scenario questions (${cert.code})`;
    $("#qa-cards-meta").textContent = `${cert.flashcards.length} high-yield flashcards (${cert.code})`;
    $("#official-outline-link").href = cert.url;
    $("#official-outline-link").textContent = `Official ${cert.code} Outline ↗`;
  }

  function selectCert(certId) {
    if (!CERTS[certId] || certId === gState.activeCert) return;
    gState.activeCert = certId;
    guideQuery = "";
    const gs = $("#guide-search");
    if (gs) gs.value = "";
    stopTimer();
    quizSession.active = false;
    saveState();
    renderHeroAndKPIs();
    populateQuizDomainSelect();

    if (gState.view === "overview") renderOverview();
    if (gState.view === "guide") renderGuide();
    if (gState.view === "quiz") startQuizSession();
    if (gState.view === "flashcards") { buildFcDeck(); renderFlashcard(); }
    if (gState.view === "cheatsheet") renderCheatSheet();
    showToast(`Switched to ${CERTS[certId].code}`);
  }

  // View Router
  function switchView(viewName, scrollToMain = false) {
    gState.view = viewName;
    saveState();

    $$(".nav-tab").forEach((btn) => {
      const active = btn.dataset.navView === viewName;
      btn.classList.toggle("is-active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    $$(".view-panel").forEach((panel) => {
      const active = panel.dataset.view === viewName;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    if (viewName === "overview") renderOverview();
    if (viewName === "guide") renderGuide();
    if (viewName === "quiz") { populateQuizDomainSelect(); if (!quizSession.active) startQuizSession(); }
    if (viewName === "flashcards") { buildFcDeck(); renderFlashcard(); }
    if (viewName === "labs") renderLabsOnce();
    if (viewName === "cheatsheet") renderCheatSheet();

    if (scrollToMain) $(".workspace-shell").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ==================== OVERVIEW ====================
  function renderOverview() {
    const cert = currentCert();
    const p = certProg();
    $("#overview-title").textContent = `Your ${cert.code} ${cert.domains.length}-domain mastery tracker`;
    $("#overview-strategy-badge").textContent = `${cert.tier}`;
    $("#overview-strategy-title").textContent = `How to think like the ${cert.code} exam`;
    $("#overview-strategy-list").replaceChildren(...cert.strategy.map((tip) => el("li", { text: tip })));

    const grid = $("#overview-domain-grid");
    grid.replaceChildren(...cert.domains.map((d) => {
      const m = domainMastery(cert, p, d.id);
      return el("button", { type: "button", class: "domain-card", "data-open-domain": d.id },
        el("div", { class: "dc-top" },
          el("span", { class: `badge-pill ${d.badgeClass}`, text: `${d.code} · ${d.weight}%` }),
          el("span", { class: "mono-kicker", text: `${m.pct}%` })
        ),
        el("h3", { class: "dc-title", text: d.title }),
        el("p", { class: "dc-desc", text: d.summary }),
        el("div", { class: "progress-track" },
          el("div", { class: "progress-fill", styleObj: { width: `${m.pct}%`, backgroundColor: d.colorHex } })
        ),
        el("div", { class: "dc-meta" },
          el("span", { text: `Quiz ${m.qCorrect}/${m.qTotal}` }),
          el("span", { text: `Cards ${m.fMaster}/${m.fTotal}` })
        )
      );
    }));
  }

  // ==================== STUDY GUIDE ====================
  function renderGuideNav() {
    const cert = currentCert();
    const p = certProg();
    const items = [
      { id: "all", label: `All ${cert.domains.length} Domains`, badge: "100%" },
      ...cert.domains.map((d) => ({ id: String(d.id), label: `${d.code} · ${d.short}`, badge: `${d.weight}%` }))
    ];
    $("#guide-domain-nav").replaceChildren(...items.map((item) =>
      el("button", {
        type: "button",
        role: "tab",
        "aria-selected": p.guideDomain === item.id ? "true" : "false",
        class: `domain-nav-btn${p.guideDomain === item.id ? " is-active" : ""}`,
        "data-guide-domain": item.id
      },
        el("span", { text: item.label }),
        el("span", { class: "badge-pill", text: item.badge })
      )
    ));
  }

  function renderGuide() {
    const cert = currentCert();
    const p = certProg();
    renderGuideNav();

    const wrap = $("#guide-content");
    const q = guideQuery.trim().toLowerCase();
    const domains = p.guideDomain === "all"
      ? cert.domains
      : cert.domains.filter((d) => String(d.id) === p.guideDomain);

    const nodes = [];
    domains.forEach((d) => {
      const matched = d.concepts.filter((c) => {
        if (!q) return true;
        const hay = [d.title, d.summary, c.title, c.summary, c.tag, ...c.bullets, c.example || "", c.trap || "", c.ai || ""].join(" ").toLowerCase();
        return hay.includes(q);
      });
      if (!matched.length) return;

      nodes.push(el("div", { class: "domain-banner" },
        el("span", { class: `badge-pill ${d.badgeClass}`, text: `${cert.code} · DOMAIN ${d.id} · ${d.weight}%` }),
        el("h3", { text: d.title }),
        el("p", { text: d.summary })
      ));

      matched.forEach((c, idx) => {
        const startOpen = Boolean(q) || (p.guideDomain !== "all" && idx === 0) || (d.id === 1 && idx === 0);
        const bodyId = `acc-body-${c.id}`;
        const body = el("div", { class: "acc-body", id: bodyId, hidden: !startOpen },
          el("p", { class: "acc-summary", text: c.summary }),
          el("ul", { class: "acc-bullets" },
            ...c.bullets.map((b) => {
              const splitIdx = b.indexOf(":");
              if (splitIdx > 0 && splitIdx < 34) {
                return el("li", null, el("strong", { text: b.slice(0, splitIdx + 1) }), b.slice(splitIdx + 1));
              }
              return el("li", { text: b });
            })
          ),
          c.example ? el("div", { class: "callout callout-example" },
            el("span", { class: "callout-label", text: "Real-World Example" }),
            el("span", { text: c.example })
          ) : null,
          c.trap ? el("div", { class: "callout callout-trap" },
            el("span", { class: "callout-label", text: "Exam Trap" }),
            el("span", { text: c.trap })
          ) : null,
          c.ai ? el("div", { class: "callout callout-ai" },
            el("span", { class: "callout-label", text: "AI Era Tie-In" }),
            el("span", { text: c.ai })
          ) : null
        );

        const trigger = el("button", {
          type: "button", class: "acc-trigger",
          "aria-expanded": startOpen ? "true" : "false",
          "aria-controls": bodyId, "data-acc-toggle": c.id
        },
          el("span", { class: "acc-trigger-left" },
            el("span", { text: c.title }),
            el("span", { class: `badge-pill ${d.badgeClass}`, text: c.tag })
          ),
          el("span", { class: "acc-chevron", "aria-hidden": "true", text: "›" })
        );
        nodes.push(el("article", { class: `acc-item${startOpen ? " is-open" : ""}` }, trigger, body));
      });
    });

    if (!nodes.length) {
      nodes.push(el("div", { class: "empty-state" }, el("p", { text: `No ${cert.code} concepts matched "${guideQuery}".` })));
    }
    wrap.replaceChildren(...nodes);
  }

  // ==================== QUIZ ENGINE ====================
  function populateQuizDomainSelect() {
    const cert = currentCert();
    const p = certProg();
    const sel = $("#quiz-domain-filter");
    sel.replaceChildren(
      el("option", { value: "all", text: `All ${cert.domains.length} ${cert.code} Domains` }),
      ...cert.domains.map((d) => el("option", { value: String(d.id), text: `${d.code} · ${d.short} (${d.weight}%)` }))
    );
    sel.value = p.quizDomain || "all";
  }

  function stopTimer() {
    if (quizSession.timer) { clearInterval(quizSession.timer); quizSession.timer = null; }
    $("#quiz-timer").classList.add("is-hidden");
  }

  function updateTimerDisplay() {
    const chip = $("#quiz-timer");
    const m = String(Math.floor(quizSession.secsLeft / 60)).padStart(2, "0");
    const s = String(quizSession.secsLeft % 60).padStart(2, "0");
    chip.textContent = `${m}:${s}`;
    chip.classList.toggle("is-urgent", quizSession.secsLeft <= 120);
  }

  function startQuizSession(overrideMode) {
    const cert = currentCert();
    const p = certProg();
    if (overrideMode) { gState.quizMode = overrideMode; saveState(); }
    $$("[data-quiz-mode]").forEach((b) => b.classList.toggle("is-active", b.dataset.quizMode === gState.quizMode));
    populateQuizDomainSelect();
    stopTimer();

    let pool = cert.questions.slice();
    if (p.quizDomain !== "all" && gState.quizMode !== "mock") {
      pool = pool.filter((q) => String(q.domain) === p.quizDomain);
    }
    if (gState.quizMode === "missed") pool = cert.questions.filter((q) => p.missed.includes(q.id));
    else if (gState.quizMode === "bookmarked") pool = cert.questions.filter((q) => p.bookmarks.includes(q.id));

    pool = shuffle(pool);
    if (gState.quizMode === "mock") {
      pool = pool.slice(0, Math.min(20, pool.length));
    }

    const mockSecs = Math.max(60 * 5, pool.length * 75);
    quizSession = { active: true, list: pool, idx: 0, picks: {}, timer: null, secsLeft: mockSecs, finished: false };

    if (gState.quizMode === "mock" && pool.length) {
      $("#quiz-timer").classList.remove("is-hidden");
      updateTimerDisplay();
      quizSession.timer = setInterval(() => {
        quizSession.secsLeft -= 1;
        updateTimerDisplay();
        if (quizSession.secsLeft <= 0) { stopTimer(); finishQuiz(); }
      }, 1000);
    }
    renderQuiz();
  }

  function pickQuizAnswer(optIdx) {
    const p = certProg();
    const q = quizSession.list[quizSession.idx];
    if (!q || quizSession.picks[q.id] !== undefined) return;

    const isCorrect = optIdx === q.answer;
    quizSession.picks[q.id] = optIdx;
    p.answers[q.id] = { chosen: optIdx, correct: isCorrect };

    if (isCorrect) {
      p.streak += 1;
      p.bestStreak = Math.max(p.bestStreak, p.streak);
      p.missed = p.missed.filter((id) => id !== q.id);
    } else {
      p.streak = 0;
      if (!p.missed.includes(q.id)) p.missed.push(q.id);
    }
    saveState();
    renderHeroAndKPIs();
    renderQuiz();
  }

  function finishQuiz() {
    stopTimer();
    quizSession.finished = true;
    renderQuiz();
  }

  function renderQuiz() {
    const cert = currentCert();
    const p = certProg();
    const stage = $("#quiz-stage");

    if (!quizSession.list.length) {
      const msg = gState.quizMode === "missed"
        ? `Zero missed questions in your ${cert.code} queue!`
        : gState.quizMode === "bookmarked"
          ? `No bookmarked ${cert.code} questions yet.`
          : "No questions match this filter.";
      stage.replaceChildren(el("div", { class: "empty-state" },
        el("p", { text: msg }),
        el("button", { type: "button", class: "btn btn-primary btn-sm", "data-quiz-reset-all": "true", text: `Practice All ${cert.code} Questions` })
      ));
      return;
    }

    if (quizSession.finished) {
      const total = quizSession.list.length;
      const right = quizSession.list.filter((q) => quizSession.picks[q.id] === q.answer).length;
      const pct = Math.round((right / total) * 100);
      const scaled = Math.round(500 + (pct / 100) * 500);
      const passed = pct >= 70;

      const breakdownRows = cert.domains.map((d) => {
        const dqs = quizSession.list.filter((q) => q.domain === d.id);
        if (!dqs.length) return null;
        const dr = dqs.filter((q) => quizSession.picks[q.id] === q.answer).length;
        const dp = Math.round((dr / dqs.length) * 100);
        return el("div", { class: "sb-row" },
          el("span", { text: `${d.code} · ${d.short}` }),
          el("div", { class: "progress-track" },
            el("div", { class: "progress-fill", styleObj: { width: `${dp}%`, backgroundColor: d.colorHex } })
          ),
          el("span", { class: "sb-pct", text: `${dr}/${dqs.length}` })
        );
      }).filter(Boolean);

      stage.replaceChildren(el("div", { class: "quiz-summary" },
        el("span", { class: `badge-pill ${passed ? "badge-code" : "badge-app"}`, text: passed ? "PASS THRESHOLD MET (≥70%)" : "KEEP REVIEWING (<70%)" }),
        el("div", { class: "summary-score", text: `${pct}%` }),
        el("p", { text: `${cert.code}: ${right} of ${total} right · Estimated pace score: ~${scaled}/1000 (not an official ISC2 scaled score).` }),
        el("div", { class: "summary-breakdown" }, ...breakdownRows),
        el("div", { class: "hero-cta-row cta-row-center" },
          el("button", { type: "button", class: "btn btn-primary", id: "quiz-retry-btn", text: "Start New Session" }),
          p.missed.length ? el("button", { type: "button", class: "btn btn-secondary", "data-quiz-go-missed": "true", text: `Review Missed (${p.missed.length})` }) : null
        )
      ));
      return;
    }

    const q = quizSession.list[quizSession.idx];
    const dom = domainById(cert, q.domain);
    const chosen = quizSession.picks[q.id];
    const answered = chosen !== undefined;
    const isSaved = p.bookmarks.includes(q.id);
    const progressPct = Math.round(((quizSession.idx + (answered ? 1 : 0)) / quizSession.list.length) * 100);
    const keys = ["A", "B", "C", "D"];

    const opts = q.options.map((optText, idx) => {
      let cls = "quiz-opt";
      if (answered) {
        if (idx === q.answer) cls += " is-correct";
        else if (idx === chosen) cls += " is-wrong";
      }
      return el("button", { type: "button", class: cls, disabled: answered, "data-quiz-opt": idx },
        el("span", { class: "opt-key", text: keys[idx] }),
        el("span", { text: optText })
      );
    });

    const rationale = answered
      ? el("div", { class: "rationale-box" },
          el("span", {
            class: `badge-pill ${chosen === q.answer ? "badge-code" : "badge-app"}`,
            text: chosen === q.answer ? "CORRECT" : `INCORRECT — ANSWER: ${keys[q.answer]}`
          }),
          el("p", null, el("strong", { text: "Why: " }), q.rationale)
        )
      : null;

    const isLast = quizSession.idx === quizSession.list.length - 1;
    stage.replaceChildren(el("article", { class: "quiz-card" },
      el("div", { class: "quiz-top" },
        el("div", { class: "quiz-top-meta" },
          el("span", { class: `badge-pill ${dom.badgeClass}`, text: `${cert.code} · ${dom.code} · ${dom.short}` }),
          el("span", { class: "badge-pill", text: q.tag })
        ),
        el("span", { class: "mono-kicker", text: `Question ${quizSession.idx + 1} / ${quizSession.list.length}` })
      ),
      el("div", { class: "progress-track quiz-progress-bar" },
        el("div", { class: "progress-fill", styleObj: { width: `${progressPct}%`, backgroundColor: dom.colorHex } })
      ),
      el("h3", { class: "quiz-question", text: q.stem }),
      el("div", { class: "quiz-options" }, ...opts),
      rationale,
      el("div", { class: "quiz-foot" },
        el("button", {
          type: "button",
          class: `btn btn-ghost btn-sm bookmark-btn${isSaved ? " is-saved" : ""}`,
          "data-quiz-bookmark": q.id,
          text: isSaved ? "★ Bookmarked" : "☆ Bookmark"
        }),
        el("div", { class: "control-bar-right" },
          quizSession.idx > 0 && gState.quizMode !== "mock"
            ? el("button", { type: "button", class: "btn btn-ghost btn-sm", id: "quiz-prev-btn", text: "← Prev" })
            : null,
          el("button", {
            type: "button", class: "btn btn-primary btn-sm", id: "quiz-next-btn",
            disabled: !answered, text: isLast ? "Finish & Score" : "Next Question →"
          })
        )
      )
    ));
  }

  // ==================== FLASHCARDS ====================
  function buildFcDeck(doShuffle = false) {
    const cert = currentCert();
    const p = certProg();
    let deck = cert.flashcards.slice();
    if (p.fcDomain !== "all") deck = deck.filter((f) => String(f.domain) === p.fcDomain);
    if (p.fcOnlyUnmastered) deck = deck.filter((f) => !p.fcMastered.includes(f.id));
    if (doShuffle) deck = shuffle(deck);
    fcDeck = deck;
    fcIdx = 0;

    const opts = [{ id: "all", label: "All" }, ...cert.domains.map((d) => ({ id: String(d.id), label: d.code }))];
    $("#fc-domain-chips").replaceChildren(...opts.map((o) =>
      el("button", {
        type: "button",
        class: `chip-btn${p.fcDomain === o.id ? " is-active" : ""}`,
        "data-fc-domain": o.id, text: o.label
      })
    ));
    $("#fc-only-unmastered").classList.toggle("is-active", p.fcOnlyUnmastered);
  }

  function renderFlashcard() {
    const cert = currentCert();
    const p = certProg();
    $("#fc-mastered-pill").textContent = `${p.fcMastered.length} / ${cert.flashcards.length} Mastered`;
    $("#flashcard-el").classList.remove("is-flipped");

    if (!fcDeck.length) {
      $("#fc-count-pill").textContent = "0 / 0";
      $("#fc-front-domain").textContent = `${cert.code} · COMPLETE`;
      $("#fc-front-tag").textContent = "Done";
      $("#fc-front-term").textContent = "All cards mastered here!";
      $("#fc-front-prompt").textContent = "Switch domain or turn off 'Review Unmastered' to revisit.";
      $("#fc-back-def").textContent = "You cleared every card in this filter.";
      $("#fc-back-example").textContent = "Try switching to Quiz or another certification!";
      return;
    }

    const c = fcDeck[fcIdx];
    const dom = domainById(cert, c.domain);
    const mastered = p.fcMastered.includes(c.id);

    $("#fc-count-pill").textContent = `${fcIdx + 1} / ${fcDeck.length}`;
    $("#fc-front-domain").textContent = `${cert.code} · ${dom.code} · ${dom.short.toUpperCase()}`;
    $("#fc-front-tag").textContent = mastered ? "Mastered ✓" : c.tag;
    $("#fc-front-term").textContent = c.term;
    $("#fc-front-prompt").textContent = c.prompt;
    $("#fc-back-status").textContent = mastered ? "Mastered ✓" : "Active Review";
    $("#fc-back-def").textContent = c.def;
    $("#fc-back-example").textContent = c.example;
  }

  function markCard(mastered) {
    if (!fcDeck.length) return;
    const p = certProg();
    const c = fcDeck[fcIdx];
    if (mastered) {
      if (!p.fcMastered.includes(c.id)) p.fcMastered.push(c.id);
      showToast("Marked mastered ✓");
    } else {
      p.fcMastered = p.fcMastered.filter((id) => id !== c.id);
      showToast("Kept in review queue");
    }
    saveState();
    renderHeroAndKPIs();
    fcIdx = (fcIdx + 1) % fcDeck.length;
    renderFlashcard();
  }

  // Lab 05: FIPS 199 High-Water Mark & ROSI Executive Calculator
  let fipsState = { c: 2, i: 1, a: 3 };
  function updateFips() {
    const names = { 1: "LOW", 2: "MODERATE", 3: "HIGH" };
    const top = Math.max(fipsState.c, fipsState.i, fipsState.a);
    const box = $("#fips-result");
    if (!box) return;
    box.classList.remove("is-low", "is-mod", "is-high");
    box.classList.add(top === 1 ? "is-low" : top === 2 ? "is-mod" : "is-high");
    $("#fips-overall").textContent = names[top];
    $("#fips-tuple").textContent = `SC = {(C, ${names[fipsState.c]}), (I, ${names[fipsState.i]}), (A, ${names[fipsState.a]})}`;
  }
  function updateRosi() {
    const ale1El = $("#rosi-ale1");
    if (!ale1El) return;
    const ale1 = Number(ale1El.value);
    const mit = Number($("#rosi-mit").value) / 100;
    const cost = Number($("#rosi-cost").value);
    const avoided = ale1 * mit;
    const net = avoided - cost;
    const pct = cost > 0 ? Math.round((net / cost) * 100) : 0;
    $("#rosi-ale1-val").textContent = fmtMoney(ale1);
    $("#rosi-mit-val").textContent = `${Math.round(mit * 100)}%`;
    $("#rosi-cost-val").textContent = fmtMoney(cost);
    $("#rosi-avoided").textContent = fmtMoney(avoided);
    $("#rosi-net").textContent = `${net >= 0 ? "+" : "−"}${fmtMoney(Math.abs(net))}`;
    $("#rosi-pct").textContent = `${pct >= 0 ? "+" : ""}${pct}%`;
  }

  // ==================== LABS (Shared across all 9 certs) ====================
  function renderLabsOnce() {
    if (labsReady) return;
    labsReady = true;
    updateAleCalc();
    renderSrm("onprem");
    renderControlGame();
    resetMatcher();
    updateFips();
    updateRosi();
  }

  function fmtMoney(n) { return "$" + Math.round(n).toLocaleString("en-US"); }

  function updateAleCalc() {
    const av = Number($("#calc-av").value);
    const ef = Number($("#calc-ef").value) / 100;
    const aro = Number($("#calc-aro").value);
    const post = Number($("#calc-post").value);
    const cost = Number($("#calc-cost").value);

    const sle = av * ef;
    const ale = sle * aro;
    const benefit = (ale - post) - cost;

    $("#calc-av-val").textContent = fmtMoney(av);
    $("#calc-ef-val").textContent = `${Math.round(ef * 100)}%`;
    $("#calc-aro-val").textContent = `${aro.toFixed(1)} / yr`;
    $("#calc-post-val").textContent = fmtMoney(post);
    $("#calc-cost-val").textContent = fmtMoney(cost);
    $("#out-sle").textContent = fmtMoney(sle);
    $("#out-ale").textContent = fmtMoney(ale);
    $("#out-benefit").textContent = `${benefit >= 0 ? "+" : "−"}${fmtMoney(Math.abs(benefit))} / yr`;

    const verdict = $("#out-verdict");
    verdict.classList.remove("is-good", "is-bad");
    if (benefit > 0) {
      verdict.classList.add("is-good");
      verdict.textContent = `Cost-effective: buying this control saves ${fmtMoney(benefit)}/yr net over accepting the risk.`;
    } else if (benefit === 0) {
      verdict.textContent = "Break-even: consider regulatory obligations, reputation, or safety benefits.";
    } else {
      verdict.classList.add("is-bad");
      verdict.textContent = `Too expensive quantitatively: safeguard costs ${fmtMoney(Math.abs(benefit))}/yr MORE than the risk it reduces.`;
    }
  }

  function renderSrm(modelKey) {
    $$("[data-srm]").forEach((b) => b.classList.toggle("is-active", b.dataset.srm === modelKey));
    const labels = { customer: "Customer", shared: "Shared", provider: "Cloud Provider" };
    $("#srm-stack").replaceChildren(...CC_RAW.srmModels[modelKey].map((row) =>
      el("div", { class: `srm-row is-${row.owner}` },
        el("span", { text: row.layer }),
        el("span", { class: "srm-owner", text: labels[row.owner] })
      )
    ));
  }

  function renderControlGame() {
    const item = CC_RAW.controlsGame[ctrlIdx];
    $("#ctrl-progress").textContent = `Item ${ctrlIdx + 1} / ${CC_RAW.controlsGame.length}`;
    $("#ctrl-scenario").textContent = item.text;
    $("#ctrl-score").textContent = `Score: ${ctrlScore}`;
    $("#ctrl-feedback").textContent = "";
    ctrlCat = null; ctrlFn = null;
    $$("[data-ctrl-cat], [data-ctrl-fn]").forEach((b) => b.classList.remove("is-active"));
  }

  function checkControlAnswer() {
    if (!ctrlCat || !ctrlFn) { $("#ctrl-feedback").textContent = "Select BOTH a Category and a Function first."; return; }
    const item = CC_RAW.controlsGame[ctrlIdx];
    const ok = ctrlCat === item.cat && ctrlFn === item.fn;
    if (ok) ctrlScore += 1;
    $("#ctrl-score").textContent = `Score: ${ctrlScore}`;
    $("#ctrl-feedback").textContent = ok
      ? `Exact match! (${item.cat} + ${item.fn}) — ${item.note}`
      : `Close — best answer is ${item.cat} + ${item.fn}. ${item.note}`;
  }

  function resetMatcher() {
    matchState = { leftPick: null, rightPick: null, matched: new Set(), rightOrder: shuffle(CC_RAW.portPairs.map((_, i) => i)) };
    renderMatcher();
  }

  function renderMatcher() {
    $("#matcher-left").replaceChildren(...CC_RAW.portPairs.map((p, i) =>
      el("button", {
        type: "button",
        class: `match-tile${matchState.matched.has(i) ? " is-matched" : matchState.leftPick === i ? " is-picked" : ""}`,
        disabled: matchState.matched.has(i), "data-match-left": i, text: p.proto
      })
    ));
    $("#matcher-right").replaceChildren(...matchState.rightOrder.map((origIdx) =>
      el("button", {
        type: "button",
        class: `match-tile${matchState.matched.has(origIdx) ? " is-matched" : matchState.rightPick === origIdx ? " is-picked" : ""}`,
        disabled: matchState.matched.has(origIdx), "data-match-right": origIdx, text: CC_RAW.portPairs[origIdx].port
      })
    ));
    $("#matcher-status").textContent = matchState.matched.size === CC_RAW.portPairs.length
      ? "All 8 matched! Great recall ✓"
      : `Matched: ${matchState.matched.size} / ${CC_RAW.portPairs.length}`;
  }

  function checkMatch() {
    if (matchState.leftPick === null || matchState.rightPick === null) return;
    if (matchState.leftPick === matchState.rightPick) {
      matchState.matched.add(matchState.leftPick);
      matchState.leftPick = null; matchState.rightPick = null;
      renderMatcher();
      if (matchState.matched.size === CC_RAW.portPairs.length) showToast("All ports matched!");
    } else {
      $(`[data-match-left="${matchState.leftPick}"]`)?.classList.add("is-wrong");
      $(`[data-match-right="${matchState.rightPick}"]`)?.classList.add("is-wrong");
      setTimeout(() => { matchState.leftPick = null; matchState.rightPick = null; renderMatcher(); }, 420);
    }
  }

  // ==================== CHEAT SHEET ====================
  function renderCheatSheet() {
    const cert = currentCert();
    const sheets = cert.id === "cc" ? cert.cheatSheets : [...cert.cheatSheets, CC_RAW.cheatSheets[0], CC_RAW.cheatSheets[1]];
    $("#cheat-grid").replaceChildren(...sheets.map((s) =>
      el("article", { class: "surface-card" },
        el("span", { class: "mono-kicker", text: s.kicker }),
        el("h3", { text: s.title, class: "mt-xs" }),
        el("table", { class: "cheat-table" },
          el("thead", null, el("tr", null, ...s.headers.map((h) => el("th", { text: h })))),
          el("tbody", null, ...s.rows.map((r) =>
            el("tr", null, el("td", null, el("code", { text: r[0] })), el("td", { text: r[1] }))
          ))
        )
      )
    ));
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener("click", (e) => {
    const t = e.target;

    const certBtn = t.closest("[data-select-cert]");
    if (certBtn) { selectCert(certBtn.dataset.selectCert); return; }

    const navBtn = t.closest("[data-nav-view]");
    if (navBtn) { switchView(navBtn.dataset.navView, true); return; }

    const brandJump = t.closest("[data-view-jump]");
    if (brandJump) { e.preventDefault(); switchView(brandJump.dataset.viewJump, false); window.scrollTo({ top: 0, behavior: "smooth" }); return; }

    if (t.closest("[data-start-mock]")) { switchView("quiz", true); startQuizSession("mock"); return; }

    const domCard = t.closest("[data-open-domain]");
    if (domCard) { certProg().guideDomain = domCard.dataset.openDomain; saveState(); switchView("guide", true); return; }

    const guideDomBtn = t.closest("[data-guide-domain]");
    if (guideDomBtn) { certProg().guideDomain = guideDomBtn.dataset.guideDomain; saveState(); renderGuide(); return; }

    const accBtn = t.closest("[data-acc-toggle]");
    if (accBtn) {
      const item = accBtn.closest(".acc-item");
      const open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      accBtn.setAttribute("aria-expanded", open ? "true" : "false");
      const body = document.getElementById(accBtn.getAttribute("aria-controls"));
      if (body) body.hidden = !open;
      return;
    }

    const qModeBtn = t.closest("[data-quiz-mode]");
    if (qModeBtn) { startQuizSession(qModeBtn.dataset.quizMode); return; }

    const qOpt = t.closest("[data-quiz-opt]");
    if (qOpt && !qOpt.disabled) { pickQuizAnswer(Number(qOpt.dataset.quizOpt)); return; }

    const qBm = t.closest("[data-quiz-bookmark]");
    if (qBm) {
      const p = certProg();
      const id = qBm.dataset.quizBookmark;
      if (p.bookmarks.includes(id)) { p.bookmarks = p.bookmarks.filter((x) => x !== id); showToast("Bookmark removed"); }
      else { p.bookmarks.push(id); showToast("Question bookmarked ★"); }
      saveState(); renderQuiz(); return;
    }

    if (t.closest("[data-quiz-reset-all]")) { certProg().quizDomain = "all"; saveState(); startQuizSession("practice"); return; }
    if (t.closest("[data-quiz-go-missed]")) { startQuizSession("missed"); return; }
    if (t.id === "quiz-start-btn" || t.id === "quiz-retry-btn") { startQuizSession(); return; }
    if (t.id === "quiz-prev-btn") { if (quizSession.idx > 0) { quizSession.idx -= 1; renderQuiz(); } return; }
    if (t.id === "quiz-next-btn") {
      if (quizSession.idx < quizSession.list.length - 1) { quizSession.idx += 1; renderQuiz(); }
      else finishQuiz();
      return;
    }

    const fcDom = t.closest("[data-fc-domain]");
    if (fcDom) { certProg().fcDomain = fcDom.dataset.fcDomain; saveState(); buildFcDeck(); renderFlashcard(); return; }
    if (t.closest("#flashcard-el")) { $("#flashcard-el").classList.toggle("is-flipped"); return; }

    const srmBtn = t.closest("[data-srm]");
    if (srmBtn) { renderSrm(srmBtn.dataset.srm); return; }

    const ccBtn = t.closest("[data-ctrl-cat]");
    if (ccBtn) { ctrlCat = ccBtn.dataset.ctrlCat; $$("[data-ctrl-cat]").forEach((b) => b.classList.toggle("is-active", b === ccBtn)); return; }
    const cfBtn = t.closest("[data-ctrl-fn]");
    if (cfBtn) { ctrlFn = cfBtn.dataset.ctrlFn; $$("[data-ctrl-fn]").forEach((b) => b.classList.toggle("is-active", b === cfBtn)); return; }

    const ml = t.closest("[data-match-left]");
    if (ml && !ml.disabled) { matchState.leftPick = Number(ml.dataset.matchLeft); renderMatcher(); checkMatch(); return; }
    const mr = t.closest("[data-match-right]");
    if (mr && !mr.disabled) { matchState.rightPick = Number(mr.dataset.matchRight); renderMatcher(); checkMatch(); return; }

    const fipsC = t.closest("[data-fips-c]");
    if (fipsC) { fipsState.c = Number(fipsC.dataset.fipsC); $$("[data-fips-c]").forEach((b) => b.classList.toggle("is-active", b === fipsC)); updateFips(); return; }
    const fipsI = t.closest("[data-fips-i]");
    if (fipsI) { fipsState.i = Number(fipsI.dataset.fipsI); $$("[data-fips-i]").forEach((b) => b.classList.toggle("is-active", b === fipsI)); updateFips(); return; }
    const fipsA = t.closest("[data-fips-a]");
    if (fipsA) { fipsState.a = Number(fipsA.dataset.fipsA); $$("[data-fips-a]").forEach((b) => b.classList.toggle("is-active", b === fipsA)); updateFips(); return; }
  });

  // Direct listeners
  $("#theme-toggle").addEventListener("click", () => {
    gState.theme = gState.theme === "dark" ? "light" : "dark";
    saveState();
    try {
      localStorage.setItem("cyberskills_theme_v3", gState.theme);
      localStorage.setItem("theme", gState.theme);
    } catch {}
    applyTheme();
  });

  $("#reset-progress-btn").addEventListener("click", () => {
    gState.progress[gState.activeCert] = emptyCertProgress();
    saveState(); quizSession.active = false;
    renderHeroAndKPIs(); renderOverview();
    showToast(`Reset ${currentCert().code} progress`);
  });

  let searchTimer = null;
  $("#guide-search").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { guideQuery = e.target.value; renderGuide(); }, 180);
  });

  $("#guide-expand-all").addEventListener("click", () => {
    $$("#guide-content .acc-item").forEach((item) => {
      item.classList.add("is-open");
      item.querySelector(".acc-trigger")?.setAttribute("aria-expanded", "true");
      const b = item.querySelector(".acc-body"); if (b) b.hidden = false;
    });
  });

  $("#guide-collapse-all").addEventListener("click", () => {
    $$("#guide-content .acc-item").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".acc-trigger")?.setAttribute("aria-expanded", "false");
      const b = item.querySelector(".acc-body"); if (b) b.hidden = true;
    });
  });

  $("#quiz-domain-filter").addEventListener("change", (e) => {
    certProg().quizDomain = e.target.value; saveState();
    if (gState.quizMode !== "mock") startQuizSession();
  });

  $("#fc-prev-btn").addEventListener("click", () => { if (!fcDeck.length) return; fcIdx = (fcIdx - 1 + fcDeck.length) % fcDeck.length; renderFlashcard(); });
  $("#fc-next-btn").addEventListener("click", () => { if (!fcDeck.length) return; fcIdx = (fcIdx + 1) % fcDeck.length; renderFlashcard(); });
  $("#fc-shuffle-btn").addEventListener("click", () => { buildFcDeck(true); renderFlashcard(); showToast("Deck shuffled"); });
  $("#fc-only-unmastered").addEventListener("click", () => {
    const p = certProg(); p.fcOnlyUnmastered = !p.fcOnlyUnmastered; saveState();
    buildFcDeck(); renderFlashcard();
  });
  $("#fc-master-btn").addEventListener("click", () => markCard(true));
  $("#fc-review-btn").addEventListener("click", () => markCard(false));

  ["calc-av", "calc-ef", "calc-aro", "calc-post", "calc-cost"].forEach((id) => $(`#${id}`).addEventListener("input", updateAleCalc));
  ["rosi-ale1", "rosi-mit", "rosi-cost"].forEach((id) => $(`#${id}`)?.addEventListener("input", updateRosi));
  $("#ctrl-check-btn").addEventListener("click", checkControlAnswer);
  $("#ctrl-next-btn").addEventListener("click", () => { ctrlIdx = (ctrlIdx + 1) % CC_RAW.controlsGame.length; renderControlGame(); });
  $("#matcher-reset-btn").addEventListener("click", resetMatcher);
  $("#print-sheet-btn").addEventListener("click", () => window.print());

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;

    if (gState.view === "quiz" && quizSession.active && !quizSession.finished && quizSession.list.length) {
      const num = Number(e.key);
      if (num >= 1 && num <= 4) { pickQuizAnswer(num - 1); return; }
      if (e.key === "ArrowRight" || e.key === "Enter") {
        const q = quizSession.list[quizSession.idx];
        if (quizSession.picks[q.id] !== undefined) {
          if (quizSession.idx < quizSession.list.length - 1) { quizSession.idx += 1; renderQuiz(); }
          else finishQuiz();
        }
        return;
      }
      if (e.key.toLowerCase() === "b") {
        const p = certProg(); const q = quizSession.list[quizSession.idx];
        if (p.bookmarks.includes(q.id)) p.bookmarks = p.bookmarks.filter((x) => x !== q.id);
        else p.bookmarks.push(q.id);
        saveState(); renderQuiz();
      }
    }

    if (gState.view === "flashcards") {
      if (e.code === "Space") { e.preventDefault(); $("#flashcard-el").classList.toggle("is-flipped"); }
      if (e.key === "ArrowRight") $("#fc-next-btn").click();
      if (e.key === "ArrowLeft") $("#fc-prev-btn").click();
      if (e.key.toLowerCase() === "g") markCard(true);
      if (e.key.toLowerCase() === "r") markCard(false);
    }
  });

  // Boot
  applyTheme();
  renderHeroAndKPIs();
  populateQuizDomainSelect();
  const hashInit = String(window.location.hash || "");
  const initialView = hashInit.includes("flow=isc2-") ? "labs" : (gState.view || "overview");
  switchView(initialView, false);
  window.CS_FLOW_ENGINE?.mountById?.("isc2-protocol-workbench", "isc2-protocols");
})();
