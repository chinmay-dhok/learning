/* ==========================================================================
   CyberSkills Personal Account, Track Hub & Admin Console (Strict CSP)
   Zero innerHTML, zero inline event handlers, zero inline style attributes.
   ========================================================================== */

(function () {
  "use strict";

  // 23-item cross-portal catalog (12 CyberSkills + 9 ISC2 certs + DataSkills + Free Perks)
  const CATALOG = [
    // CyberSkills Core 12-Week Path (8)
    { id: "phase-0a", group: "CyberSkills Core", num: "0A", title: "Git, GitHub & Secret Hygiene", kind: "Lab", hours: 6, xp: 500, href: "./phase-0a-git-github.html", prereq: [], desc: "Version control, PR diffs, branch protection, .gitignore & CI." },
    { id: "phase-0b", group: "CyberSkills Core", num: "0B", title: "Python APIs, HTTP & Negative Testing", kind: "Lab", hours: 6.5, xp: 500, href: "./phase-0b-coding-testing.html", prereq: ["phase-0a"], desc: "FastAPI routes, request flow tracing & hostile-input pytest suites." },
    { id: "phase-0c", group: "CyberSkills Core", num: "0C", title: "Cloud Primitives: IAM, VPC & Storage", kind: "Lab", hours: 6.5, xp: 500, href: "./phase-0c-cloud-basics.html", prereq: ["phase-0a"], desc: "Shared responsibility, public/private subnets & least-privilege IAM." },
    { id: "track-1", group: "CyberSkills Core", num: "T1", title: "Application Security (OWASP & STRIDE)", kind: "Path", hours: 13, xp: 900, href: "./track-1-appsec.html", prereq: ["phase-0b"], desc: "Exploit/patch IDOR, SQLi, XSS, CSRF, SSRF & JWT locally." },
    { id: "track-2", group: "CyberSkills Core", num: "T2", title: "Code Security & Secure SDLC Gates", kind: "Path", hours: 13, xp: 900, href: "./track-2-codesec.html", prereq: ["phase-0a", "phase-0b"], desc: "Gitleaks, Bandit/Semgrep SAST & pip-audit SCA in GitHub Actions." },
    { id: "track-3", group: "CyberSkills Core", num: "T3", title: "GRC, Risk Registers & Audit Automation", kind: "Path", hours: 12, xp: 900, href: "./track-3-grc-compliance.html", prereq: ["phase-0c"], desc: "NIST CSF 2.0, SOC 2, ISO 27001 & Python compliance checks." },
    { id: "track-4", group: "CyberSkills Core", num: "T4", title: "Cloud Security, Terraform IaC & SIEM", kind: "Path", hours: 13, xp: 900, href: "./track-4-cloudsec.html", prereq: ["phase-0c"], desc: "IAM escalation blocks, Checkov Terraform scans, KMS & logs." },
    { id: "capstone", group: "CyberSkills Core", num: "12", title: "Capstone: Secure Notes SaaS & Interview", kind: "Lab", hours: 10, xp: 1200, href: "./week-12-capstone.html", prereq: ["track-1", "track-2", "track-3", "track-4"], desc: "End-to-end portfolio repo & 6-card mock interview deck." },

    // Cloud Security C1-C4 (4)
    { id: "course-1", group: "Cloud Security C1–C4", num: "C1", title: "Security Principles in Cloud Computing", kind: "Course", hours: 8, xp: 800, href: "./course-1-cloud-security-principles.html", prereq: ["phase-0c"], desc: "5 trusted layers, multi-tenant Zero Trust & Terraform lab." },
    { id: "course-2", group: "Cloud Security C1–C4", num: "C2", title: "Cloud Risk Management, Hierarchy & SAIF", kind: "Course", hours: 8, xp: 800, href: "./course-2-risk-compliance-governance.html", prereq: ["course-1"], desc: "Resource hierarchy, Org Policy, CSPM & Google SAIF." },
    { id: "course-3", group: "Cloud Security C1–C4", num: "C3", title: "Identity, Zero Trust, Containers & Encryption", kind: "Course", hours: 8.5, xp: 850, href: "./course-3-threats-identity-encryption.html", prereq: ["course-1"], desc: "Predefined IAM, Context-Aware Access, containers & KMS." },
    { id: "course-4", group: "Cloud Security C1–C4", num: "C4", title: "SecOps, YARA-L Hunting, Forensics & BCDR", kind: "Course", hours: 8.5, xp: 850, href: "./course-4-secops-incident-recovery.html", prereq: ["course-3"], desc: "Audit logs, Kill Chain, YARA-L v2.0, SOAR & RTO/RPO." },

    // ISC2 9-Certification Studio (9)
    { id: "isc2-cc", group: "ISC2 9-Cert Studio", num: "CC", title: "ISC2 CC — Certified in Cybersecurity", kind: "Cert", hours: 10, xp: 400, href: "./isc2/", certId: "cc", qs: 35, fc: 35, domains: 5, linkLab: "course-1", desc: "Entry-level 5-domain blueprint with 35 Qs & 35 flashcards." },
    { id: "isc2-sscp", group: "ISC2 9-Cert Studio", num: "SSCP", title: "ISC2 SSCP — Systems Security Practitioner", kind: "Cert", hours: 12, xp: 450, href: "./isc2/", certId: "sscp", qs: 14, fc: 13, domains: 7, linkLab: "course-3", desc: "7-domain hands-on operational security blueprint." },
    { id: "isc2-cissp", group: "ISC2 9-Cert Studio", num: "CISSP", title: "ISC2 CISSP — Security Professional", kind: "Cert", hours: 18, xp: 600, href: "./isc2/", certId: "cissp", qs: 16, fc: 14, domains: 8, linkLab: "track-3", desc: "8-domain executive security architecture & risk blueprint." },
    { id: "isc2-ccsp", group: "ISC2 9-Cert Studio", num: "CCSP", title: "ISC2 CCSP — Cloud Security Professional", kind: "Cert", hours: 14, xp: 500, href: "./isc2/", certId: "ccsp", qs: 12, fc: 12, domains: 6, linkLab: "track-4", desc: "6-domain cloud architecture, data, platform & GRC blueprint." },
    { id: "isc2-cgrc", group: "ISC2 9-Cert Studio", num: "CGRC", title: "ISC2 CGRC — Governance, Risk & Compliance", kind: "Cert", hours: 12, xp: 450, href: "./isc2/", certId: "cgrc", qs: 12, fc: 12, domains: 7, linkLab: "track-3", desc: "7-domain NIST RMF, control assessment & ATO blueprint." },
    { id: "isc2-csslp", group: "ISC2 9-Cert Studio", num: "CSSLP", title: "ISC2 CSSLP — Secure Software Lifecycle", kind: "Cert", hours: 12, xp: 450, href: "./isc2/", certId: "csslp", qs: 12, fc: 12, domains: 8, linkLab: "track-2", desc: "8-domain SDLC, coding, testing & supply-chain blueprint." },
    { id: "isc2-issap", group: "ISC2 9-Cert Studio", num: "ISSAP", title: "ISC2 ISSAP — Security Architecture", kind: "Cert", hours: 12, xp: 450, href: "./isc2/", certId: "issap", qs: 12, fc: 12, domains: 4, linkLab: "course-2", desc: "4-domain architecture modeling, infra & IAM concentration." },
    { id: "isc2-issep", group: "ISC2 9-Cert Studio", num: "ISSEP", title: "ISC2 ISSEP — Security Engineering", kind: "Cert", hours: 12, xp: 450, href: "./isc2/", certId: "issep", qs: 12, fc: 12, domains: 5, linkLab: "track-4", desc: "5-domain systems security engineering & V&V concentration." },
    { id: "isc2-issmp", group: "ISC2 9-Cert Studio", num: "ISSMP", title: "ISC2 ISSMP — Security Management", kind: "Cert", hours: 12, xp: 450, href: "./isc2/", certId: "issmp", qs: 12, fc: 12, domains: 6, linkLab: "course-4", desc: "6-domain leadership, SecOps & contingency concentration." },

    // Companion Studios & Benefits (2)
    { id: "dataskills-track", group: "Companion Studios", num: "DE", title: "DataSkills: Risk & Claims Medallion DE", kind: "Track", hours: 20, xp: 1000, href: "./data-engineering/", desc: "10 interactive modules: API simulator, PySpark, SQL & GCP/Databricks." },
    { id: "benefits-claimed", group: "Companion Studios", num: "₹0", title: "Free Developer & Security Perks Stack", kind: "Perks", hours: 2, xp: 200, href: "./benefits.html", desc: "Claim at least 3 verified free certs, labs, credits & badges." },
  ];

  const TRACK_PRESETS = [
    {
      id: "all",
      title: "Everything — Full Ecosystem",
      desc: "All 23 units: CyberSkills 12-Wk, Cloud C1–C4, ISC2 9-Certs, DataSkills DE & Free Perks.",
      items: CATALOG.map((c) => c.id),
      tone: "b-green",
    },
    {
      id: "fullstack-sec",
      title: "Full-Stack Security (12-Wk)",
      desc: "Git, Python pytest, OWASP, SAST/SCA, GRC, Terraform & Capstone.",
      items: ["phase-0a", "phase-0b", "phase-0c", "track-1", "track-2", "track-3", "track-4", "capstone", "benefits-claimed"],
      tone: "b-blue",
    },
    {
      id: "cloud-specialist",
      title: "Cloud Security (C1–C4)",
      desc: "Cloud primitives, Terraform IaC & all 4 Cloud Security certificate courses.",
      items: ["phase-0c", "track-4", "course-1", "course-2", "course-3", "course-4", "isc2-ccsp", "benefits-claimed"],
      tone: "b-green",
    },
    {
      id: "isc2-cert",
      title: "ISC2 9-Cert Studio",
      desc: "All 9 public ISC2 certification blueprints paired with GRC & Cloud labs.",
      items: ["isc2-cc", "isc2-sscp", "isc2-cissp", "isc2-ccsp", "isc2-cgrc", "isc2-csslp", "isc2-issap", "isc2-issep", "isc2-issmp", "benefits-claimed"],
      tone: "b-purple",
    },
    {
      id: "data-sec",
      title: "DataSkills DE Track",
      desc: "Medallion Risk & Claims Data Engineering + Cloud/Python foundations.",
      items: ["phase-0a", "phase-0b", "phase-0c", "dataskills-track", "benefits-claimed"],
      tone: "b-gold",
    },
    {
      id: "custom",
      title: "My Individual Track",
      desc: "Hand-picked modules from across CyberSkills, ISC2 & DataSkills.",
      items: [], // dynamic from learner.customTrack
      tone: "b-blue",
    },
  ];

  const SKILL_BADGES = [
    { id: "b_foundations", title: "Phase 0 Foundations", req: ["phase-0a", "phase-0b", "phase-0c"] },
    { id: "b_appcode", title: "AppSec & SDLC Specialist", req: ["track-1", "track-2"] },
    { id: "b_grccloud", title: "GRC & IaC Architect", req: ["track-3", "track-4"] },
    { id: "b_cloudcert", title: "Cloud SecOps Master (C1–C4)", req: ["course-1", "course-2", "course-3", "course-4"] },
    { id: "b_capstone", title: "Capstone & Studio Finisher", req: ["capstone", "dataskills-track"] },
  ];

  const state = {
    learner: null,
    portalMode: "invite_only",
    adminOverview: null,
    ledgerFilter: "pending",
    ledgerScope: "track",
    lastInviteMsg: "",
    customDraft: new Set(),
  };

  /* ---------- Safe DOM helpers (Zero innerHTML) ---------- */
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
        else if (k.startsWith("data-")) node.setAttribute(k, String(v));
        else if (k in node && k !== "list" && k !== "form") node[k] = v;
        else node.setAttribute(k, String(v));
      }
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2800);
  }

  function applyTheme(mode) {
    const m = mode === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", m);
    document.getElementById("icon-moon")?.classList.toggle("is-hidden", m === "light");
    document.getElementById("icon-sun")?.classList.toggle("is-hidden", m === "dark");
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", m === "light" ? "#f4f5f6" : "#0a0b0d");
    window.CS_CLOUD?.writeUnifiedTheme(m);
  }

  function readPerksClaimedCount() {
    try {
      const arr = JSON.parse(localStorage.getItem("cyberskills_perks_v1") || "[]");
      return Array.isArray(arr) ? arr.length : 0;
    } catch { return 0; }
  }

  function getProgressStatus(item, prog) {
    const csDone = new Set(prog?.cyberskills?.done || []);
    const csChecks = prog?.cyberskills?.checks || {};
    const deRead = new Set(prog?.dataskills?.readModules || []);
    const iscProg = prog?.isc2?.progress || {};

    if (item.group === "CyberSkills Core" || item.group === "Cloud Security C1–C4") {
      if (csDone.has(item.id)) return { done: true, pct: 100, detail: "Completed" };
      const cMap = csChecks[item.id] || {};
      const ticked = Object.values(cMap).filter(Boolean).length;
      if (ticked > 0) return { done: false, pct: Math.min(85, ticked * 20), detail: `${ticked} checkpoints ticked` };
      return { done: false, pct: 0, detail: "Not started" };
    }
    if (item.certId) {
      const cp = iscProg[item.certId] || {};
      const ans = Object.values(cp.answers || {});
      const answered = ans.length;
      const correct = ans.filter((a) => a && a.correct).length;
      const fc = (cp.fcMastered || []).length;
      const totalItems = (item.qs || 12) + (item.fc || 12);
      const doneItems = Math.min(item.qs || 12, answered) + Math.min(item.fc || 12, fc);
      const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
      const passed = answered >= Math.min(6, item.qs || 12) && answered > 0 && correct / answered >= 0.7;
      return {
        done: pct >= 70 && passed,
        pct,
        answered,
        correct,
        fc,
        accuracy: answered ? Math.round((correct / answered) * 100) : null,
        detail: answered || fc ? `${correct}/${answered} Qs right · ${fc}/${item.fc} cards` : "Not started",
      };
    }
    if (item.id === "dataskills-track") {
      const cnt = deRead.size;
      const pct = Math.min(100, Math.round((cnt / 10) * 100));
      return { done: cnt >= 10, pct, detail: `${cnt}/10 modules read` };
    }
    if (item.id === "benefits-claimed") {
      const claimed = readPerksClaimedCount();
      const pct = Math.min(100, Math.round((claimed / 3) * 100));
      return { done: claimed >= 3, pct, detail: `${claimed}/12 perks claimed` };
    }
    return { done: false, pct: 0, detail: "Not started" };
  }

  function getActiveTrackItems(learner) {
    const tId = learner?.activeTrack || "all";
    if (tId === "all") return CATALOG;
    if (tId === "custom") {
      const pins = Array.isArray(learner?.customTrack) ? learner.customTrack : [];
      if (pins.length) return CATALOG.filter((c) => pins.includes(c.id));
    }
    const preset = TRACK_PRESETS.find((t) => t.id === tId) || TRACK_PRESETS[0];
    return CATALOG.filter((c) => preset.items.includes(c.id));
  }

  function buildRecommendations(learner, prog) {
    const recs = [];
    const byId = Object.fromEntries(CATALOG.map((c) => [c.id, c]));
    const statusMap = {};
    CATALOG.forEach((c) => { statusMap[c.id] = getProgressStatus(c, prog); });
    const trackItems = getActiveTrackItems(learner);

    // 1. Continue highest in-progress item
    const inProg = trackItems
      .filter((c) => !statusMap[c.id].done && statusMap[c.id].pct > 0)
      .sort((a, b) => statusMap[b.id].pct - statusMap[a.id].pct);
    if (inProg.length) {
      const top = inProg[0];
      recs.push({
        tag: "CONTINUE",
        tone: "b-blue",
        title: `${top.num} · ${top.title}`,
        reason: `You're ${statusMap[top.id].pct}% in (${statusMap[top.id].detail}). Finish this next to lock in momentum and XP.`,
        href: top.href,
        cta: "Resume →",
      });
    }

    // 2. Weak ISC2 cert (<70% accuracy after >=2 attempts) -> cross-link to CyberSkills lab
    const iscItems = CATALOG.filter((c) => c.certId);
    for (const ic of iscItems) {
      const st = statusMap[ic.id];
      if (st.answered >= 2 && st.accuracy !== null && st.accuracy < 70 && ic.linkLab && byId[ic.linkLab]) {
        const lab = byId[ic.linkLab];
        recs.push({
          tag: "BOOST WEAK AREA",
          tone: "b-red",
          title: `Pair ${ic.num} (${st.accuracy}% acc) with ${lab.num}`,
          reason: `Strengthen ${ic.num} exam concepts with hands-on practice in "${lab.title}".`,
          href: lab.href,
          cta: "Open Lab →",
        });
        break;
      }
    }

    // 3. First unmet prerequisite in active track
    const unmetPrereq = trackItems.find((c) => !statusMap[c.id].done && (c.prereq || []).some((p) => !statusMap[p]?.done));
    if (unmetPrereq) {
      const needId = unmetPrereq.prereq.find((p) => !statusMap[p]?.done);
      const need = byId[needId];
      if (need && !recs.some((r) => r.href === need.href)) {
        recs.push({
          tag: "PREREQUISITE",
          tone: "b-gold",
          title: `Start ${need.num} · ${need.title}`,
          reason: `Foundation for "${unmetPrereq.title}" in your active track (${need.hours}h · +${need.xp} XP).`,
          href: need.href,
          cta: "Start Module →",
        });
      }
    }

    // 4. Badge proximity (1 module away)
    const claimed = new Set(prog?.cyberskills?.claimed || []);
    for (const b of SKILL_BADGES) {
      if (claimed.has(b.id)) continue;
      const missing = b.req.filter((id) => !statusMap[id]?.done);
      if (missing.length === 1 && byId[missing[0]]) {
        const m = byId[missing[0]];
        if (!recs.some((r) => r.href === m.href)) {
          recs.push({
            tag: "BADGE UNLOCK",
            tone: "b-purple",
            title: `1 step from "${b.title}"`,
            reason: `Complete "${m.title}" to unlock +300 bonus badge XP.`,
            href: m.href,
            cta: "Unlock Badge →",
          });
          break;
        }
      }
    }

    // 5. Free Perks reminder if <3 claimed
    if (readPerksClaimedCount() < 3) {
      recs.push({
        tag: "FREE PERKS",
        tone: "b-green",
        title: "Claim your ₹0.00 Developer & Cert Stack",
        reason: "Unlock ISC2 Candidate Year 1, Google Developer Program, Cloudflare Zero Trust & Microsoft Applied Skills.",
        href: "./benefits.html",
        cta: "Explore Perks →",
      });
    }

    // 6. Fill up to 3 recommendations with next pending track item
    for (const c of trackItems) {
      if (recs.length >= 4) break;
      if (!statusMap[c.id].done && !recs.some((r) => r.href === c.href)) {
        recs.push({
          tag: "UP NEXT",
          tone: "b-blue",
          title: `${c.num} · ${c.title}`,
          reason: `${c.desc} (${c.hours}h · +${c.xp} XP).`,
          href: c.href,
          cta: "Open →",
        });
      }
    }

    return recs.slice(0, 4);
  }

  function renderProfileAndKpis() {
    const l = state.learner;
    if (!l) return;
    const prog = l.progress || {};
    const initials = (l.displayName || l.email || "CS").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    document.getElementById("profile-initials").textContent = initials;
    document.getElementById("profile-name").textContent = l.displayName || l.email;
    document.getElementById("profile-email").textContent = l.email;
    document.getElementById("profile-role-eyebrow").textContent =
      l.role === "admin" ? "OWNER & ADMIN ACCOUNT" : "PERSONAL LEARNER ACCOUNT";

    const inpName = document.getElementById("input-display-name");
    const inpEmail = document.getElementById("input-email-ro");
    if (inpName) inpName.value = l.displayName || "";
    if (inpEmail) inpEmail.value = l.email || "";

    const trackItems = getActiveTrackItems(l);
    const trackDone = trackItems.filter((c) => getProgressStatus(c, prog).done).length;
    const allDone = CATALOG.filter((c) => getProgressStatus(c, prog).done).length;

    document.getElementById("kpi-xp").textContent = (Number(l.xp) || 0).toLocaleString();
    document.getElementById("kpi-track-done").textContent = `${trackDone} / ${trackItems.length}`;
    document.getElementById("kpi-track-pending").textContent = String(Math.max(0, trackItems.length - trackDone));
    document.getElementById("kpi-portal-done").textContent = `${allDone} / ${CATALOG.length}`;
  }

  function renderDashboard() {
    const l = state.learner;
    if (!l) return;
    const prog = l.progress || {};

    // Track selector cards
    const grid = document.getElementById("track-selector-grid");
    grid.replaceChildren(...TRACK_PRESETS.map((preset) => {
      const active = l.activeTrack === preset.id;
      const items = preset.id === "custom"
        ? CATALOG.filter((c) => (l.customTrack || []).includes(c.id))
        : CATALOG.filter((c) => preset.items.includes(c.id));
      const doneCnt = items.filter((c) => getProgressStatus(c, prog).done).length;
      const card = el("button", {
        type: "button",
        class: `track-card${active ? " is-active" : ""}`,
        "data-select-track": preset.id,
      },
        el("span", { class: `badge-pill ${preset.tone}`, text: active ? "ACTIVE TRACK" : "PRESET" }),
        el("h3", { text: preset.title }),
        el("p", { text: preset.desc }),
        el("span", { class: "track-card-meta", text: items.length ? `${doneCnt} / ${items.length} done` : "Click to pin modules" })
      );
      return card;
    }));

    // Recommendations
    const recs = buildRecommendations(l, prog);
    const recGrid = document.getElementById("recommendations-grid");
    recGrid.replaceChildren(...recs.map((r) =>
      el("article", { class: "rec-card" },
        el("div", {}, el("span", { class: `badge-pill ${r.tone}`, text: r.tag })),
        el("h3", { text: r.title }),
        el("p", { text: r.reason }),
        el("div", { class: "rec-foot" },
          el("a", { class: "btn-primary btn-sm", href: r.href, text: r.cta })
        )
      )
    ));

    // 3-studio snapshot
    const csIds = CATALOG.filter((c) => c.group === "CyberSkills Core" || c.group === "Cloud Security C1–C4");
    const csDone = csIds.filter((c) => getProgressStatus(c, prog).done).length;
    const csPct = Math.round((csDone / csIds.length) * 100);

    const iscIds = CATALOG.filter((c) => c.certId);
    let iscAns = 0;
    let iscFc = 0;
    iscIds.forEach((ic) => {
      const st = getProgressStatus(ic, prog);
      iscAns += st.answered || 0;
      iscFc += st.fc || 0;
    });
    const iscPct = Math.min(100, Math.round(((iscAns + iscFc) / (137 + 134)) * 100));

    const deSt = getProgressStatus(CATALOG.find((c) => c.id === "dataskills-track"), prog);

    const studios = [
      { name: "CyberSkills & Cloud C1–C4", meta: `${csDone} / ${csIds.length} modules done`, pct: csPct, href: "./", btn: "Open CyberSkills" },
      { name: "ISC2 9-Cert Study Studio", meta: `${iscAns}/137 Qs · ${iscFc}/134 cards`, pct: iscPct, href: "./isc2/", btn: "Open ISC2 Studio" },
      { name: "DataSkills Medallion DE", meta: deSt.detail, pct: deSt.pct, href: "./data-engineering/", btn: "Open DataSkills" },
    ];
    document.getElementById("studio-snapshot-grid").replaceChildren(...studios.map((s) =>
      el("article", { class: "studio-card" },
        el("h3", { text: s.name }),
        el("p", { text: s.meta }),
        el("div", { class: "prog-track" }, el("div", { class: "prog-fill", style: { width: `${s.pct}%` } })),
        el("a", { class: "btn-secondary btn-sm", href: s.href, text: s.btn })
      )
    ));
  }

  function renderCustomPicker() {
    const groups = [...new Set(CATALOG.map((c) => c.group))];
    const host = document.getElementById("custom-track-picker");
    host.replaceChildren(...groups.map((grp) => {
      const items = CATALOG.filter((c) => c.group === grp);
      return el("section", { class: "picker-card" },
        el("p", { class: "eyebrow", text: grp.toUpperCase() }),
        el("h3", { text: `${items.length} items` }),
        el("div", { class: "picker-grid" },
          items.map((it) => {
            const cb = el("input", {
              type: "checkbox",
              checked: state.customDraft.has(it.id),
              "data-pin-id": it.id,
            });
            cb.addEventListener("change", () => {
              if (cb.checked) state.customDraft.add(it.id);
              else state.customDraft.delete(it.id);
            });
            return el("label", { class: "pin-item" }, cb, el("span", { text: `${it.num} · ${it.title}` }));
          })
        )
      );
    }));
  }

  function renderLedger() {
    const l = state.learner;
    if (!l) return;
    const prog = l.progress || {};
    const base = state.ledgerScope === "track" ? getActiveTrackItems(l) : CATALOG;
    const rows = base
      .map((item) => ({ item, st: getProgressStatus(item, prog) }))
      .filter(({ st }) => {
        if (state.ledgerFilter === "pending") return !st.done;
        if (state.ledgerFilter === "completed") return st.done;
        return true;
      });

    const host = document.getElementById("ledger-list");
    if (!rows.length) {
      host.replaceChildren(el("p", { class: "empty-note", text: state.ledgerFilter === "pending" ? "All items in this view are completed!" : "No completed items yet in this view." }));
      return;
    }

    host.replaceChildren(...rows.map(({ item, st }) =>
      el("article", { class: "ledger-row" },
        el("div", { class: "ledger-row-left" },
          el("div", { class: "ledger-row-title" },
            el("span", { class: `badge-pill ${st.done ? "b-green" : (st.pct > 0 ? "b-gold" : "b-blue")}`, text: st.done ? "DONE" : (st.pct > 0 ? `${st.pct}%` : "PENDING") }),
            el("span", { text: `${item.num} · ${item.title}` })
          ),
          el("div", { class: "ledger-row-sub", text: `${item.group} · ${st.detail} · ${item.hours}h · +${item.xp} XP` })
        ),
        el("a", { class: st.done ? "btn-secondary btn-sm" : "btn-primary btn-sm", href: item.href, text: st.done ? "Review" : "Open →" })
      )
    ));
  }

  function switchTab(tabId) {
    document.querySelectorAll(".w-tab").forEach((b) => {
      const active = b.getAttribute("data-wtab") === tabId;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    ["dashboard", "track", "ledger", "security"].forEach((id) => {
      document.getElementById(`panel-${id}`)?.classList.toggle("is-hidden", id !== tabId);
    });
  }

  async function saveAccountUpdate(patch, msg) {
    const syncEl = document.getElementById("sync-status");
    if (syncEl) syncEl.textContent = "Syncing…";
    try {
      const res = await fetch("/api/me/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...patch, progress: window.CS_CLOUD.readLocalSnapshot() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sync failed");
      state.learner = data.learner;
      window.CS_CLOUD.setLearner(data.learner);
      window.CS_CLOUD.mergeAndWriteLocal(data.learner.progress);
      state.customDraft = new Set(data.learner.customTrack || []);
      renderProfileAndKpis();
      renderDashboard();
      renderLedger();
      renderCustomPicker();
      if (syncEl) syncEl.textContent = "Cloud synced ✓";
      if (msg) showToast(msg);
    } catch (err) {
      if (syncEl) syncEl.textContent = "Sync error";
      showToast(err.message || "Could not sync account.");
    }
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(cur);
    });
    document.getElementById("logout-btn")?.addEventListener("click", async () => {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "./access.html";
    });
    document.getElementById("btn-sync-now")?.addEventListener("click", () => saveAccountUpdate({}, "Progress synced to cloud ✓"));

    document.querySelectorAll(".w-tab").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.getAttribute("data-wtab")));
    });

    document.getElementById("track-selector-grid")?.addEventListener("click", (e) => {
      const btn = e.target instanceof Element ? e.target.closest("[data-select-track]") : null;
      if (!btn) return;
      const trackId = btn.getAttribute("data-select-track");
      if (trackId === "custom" && !(state.learner?.customTrack || []).length) {
        switchTab("track");
        showToast("Pin at least one module to build your custom track.");
        return;
      }
      saveAccountUpdate({ activeTrack: trackId }, "Active track updated ✓");
    });

    document.getElementById("btn-clear-custom")?.addEventListener("click", () => {
      state.customDraft.clear();
      renderCustomPicker();
    });
    document.getElementById("btn-save-custom")?.addEventListener("click", () => {
      const list = [...state.customDraft];
      if (!list.length) {
        showToast("Select at least one module first.");
        return;
      }
      saveAccountUpdate({ activeTrack: "custom", customTrack: list }, `Saved ${list.length} pinned items to your track ✓`);
    });

    document.querySelectorAll("[data-ledger-filter]").forEach((b) => {
      b.addEventListener("click", () => {
        state.ledgerFilter = b.getAttribute("data-ledger-filter");
        document.querySelectorAll("[data-ledger-filter]").forEach((x) => x.classList.toggle("is-active", x === b));
        renderLedger();
      });
    });
    document.querySelectorAll("[data-ledger-scope]").forEach((b) => {
      b.addEventListener("click", () => {
        state.ledgerScope = b.getAttribute("data-ledger-scope");
        document.querySelectorAll("[data-ledger-scope]").forEach((x) => x.classList.toggle("is-active", x === b));
        renderLedger();
      });
    });

    document.getElementById("profile-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("input-display-name").value.trim();
      const msg = document.getElementById("profile-msg");
      if (!name) return;
      await saveAccountUpdate({ displayName: name }, "Display name updated ✓");
      if (msg) { msg.className = "inline-msg"; msg.textContent = "Saved."; }
    });
  }

  async function boot() {
    applyTheme(window.CS_CLOUD?.readUnifiedTheme() || "dark");
    bindEvents();
    const syncEl = document.getElementById("sync-status");
    try {
      let data;
      try {
        data = await window.CS_CLOUD.hydrate({ strict: true, timeoutMs: 8000 });
      } catch {
        // Retry once on transient abort/network hiccup before surfacing offline state
        await new Promise((r) => setTimeout(r, 700));
        data = await window.CS_CLOUD.hydrate({ strict: true, timeoutMs: 10000 });
      }
      if (!data?.learner) {
        window.location.href = "./access.html?next=%2Faccount.html";
        return;
      }
      state.learner = data.learner;
      state.portalMode = data.portalMode;
      state.customDraft = new Set(data.learner.customTrack || []);
      if (syncEl) syncEl.textContent = "Cloud synced ✓";
      renderProfileAndKpis();
      renderDashboard();
      renderCustomPicker();
      renderLedger();
      const deniedTrack = new URLSearchParams(window.location.search).get("denied");
      if (deniedTrack) {
        showToast(`Access to "${deniedTrack}" isn't enabled on your account yet. Contact the admin to request it.`);
      }
    } catch {
      if (syncEl) syncEl.textContent = "Offline · Retry";
      showToast("Temporary network issue loading account — please refresh.");
    }
  }

  boot();
})();