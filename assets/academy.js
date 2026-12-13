/* ==========================================================================
   Cybersecurity Skills — Google Skills Style Learning Path Engine
   Zero-clutter Material 3 UI, Codelabs Step Rail, Lab Timer & Glossary
   ========================================================================== */

window.ACADEMY_PAGES = [
  {
    id: "hub",
    step: 1,
    num: "00",
    type: "Overview",
    group: "Learning Path",
    title: "Path Overview & Lab Setup",
    pace: "Orientation · 2 hours",
    hours: 2,
    skills: ["Workspace Safety", "Study Cadence", "Prompt Workflows"],
    summary: "Configure your sandboxed local lab, explore the skill dependency graph, and customize your 12-week study pace.",
    href: "./index.html"
  },
  {
    id: "phase-0a",
    step: 2,
    num: "0A",
    type: "Course + Lab",
    group: "Phase 0 · Foundations",
    title: "Git & GitHub Basics",
    pace: "Week 1 · 6 hours",
    hours: 6,
    skills: ["Git Commits & Diffs", "Branch Protection", ".gitignore", "GitHub Actions"],
    summary: "Master branching, pull request reviews, preventing secret leaks in Git history, and automated CI checks.",
    href: "./phase-0a-git-github.html"
  },
  {
    id: "phase-0b",
    step: 3,
    num: "0B",
    type: "Course + Lab",
    group: "Phase 0 · Foundations",
    title: "Coding & Negative Testing",
    pace: "Week 2 · 6.5 hours",
    hours: 6.5,
    skills: ["Python & FastAPI", "HTTP Status Codes", "Pytest", "Negative Testing"],
    summary: "Trace untrusted HTTP inputs through backend routes and write automated positive and hostile-input test suites.",
    href: "./phase-0b-coding-testing.html"
  },
  {
    id: "phase-0c",
    step: 4,
    num: "0C",
    type: "Course + Lab",
    group: "Phase 0 · Foundations",
    title: "Cloud Basics (IAM & VPC)",
    pace: "Week 3 · 6.5 hours",
    hours: 6.5,
    skills: ["Shared Responsibility", "VPC & CIDR", "IAM Policies", "Least Privilege"],
    summary: "Understand IaaS/PaaS/SaaS boundaries, public vs. private subnets, and least-privilege IAM JSON policies.",
    href: "./phase-0c-cloud-basics.html"
  },
  {
    id: "track-1",
    step: 5,
    num: "T1",
    type: "Security Track",
    group: "Core Security Tracks",
    title: "Application Security (AppSec)",
    pace: "Weeks 4–5 · 13 hours",
    hours: 13,
    skills: ["OWASP Top 10", "IDOR & SQLi", "AuthN / JWT", "STRIDE Threat Modeling"],
    summary: "Reproduce IDOR, SQL injection, XSS, and SSRF locally, model threats with STRIDE, and verify fixes with regression tests.",
    href: "./track-1-appsec.html"
  },
  {
    id: "track-2",
    step: 6,
    num: "T2",
    type: "Security Track",
    group: "Core Security Tracks",
    title: "Code Security (Secure SDLC)",
    pace: "Weeks 6–7 · 13 hours",
    hours: 13,
    skills: ["SAST (Semgrep/Bandit)", "SCA (pip-audit)", "Gitleaks", "Alert Triage"],
    summary: "Build automated PR security gates and separate exploitable true positives from unreached false positives.",
    href: "./track-2-codesec.html"
  },
  {
    id: "track-3",
    step: 7,
    num: "T3",
    type: "Security Track",
    group: "Core Security Tracks",
    title: "GRC & Compliance Engineering",
    pace: "Weeks 8–9 · 12 hours",
    hours: 12,
    skills: ["Risk Register", "NIST CSF 2.0", "SOC 2 & ISO 27001", "Compliance-as-Code"],
    summary: "Quantify cyber risk, map engineering controls to NIST CSF 2.0 and SOC 2, and script automated audit evidence checks.",
    href: "./track-3-grc-compliance.html"
  },
  {
    id: "track-4",
    step: 8,
    num: "T4",
    type: "Security Track",
    group: "Core Security Tracks",
    title: "Cloud Security, IaC & SecOps",
    pace: "Weeks 10–11 · 13 hours",
    hours: 13,
    skills: ["IAM Escalation", "Terraform & Checkov", "KMS Encryption", "Cloud Audit Logs"],
    summary: "Eliminate wildcard IAM escalation paths, scan Terraform offline with Checkov, and wire Cloud Audit Logs into SIEM detection.",
    href: "./track-4-cloudsec.html"
  },
  {
    id: "capstone",
    step: 9,
    num: "12",
    type: "Capstone Lab",
    group: "Portfolio Graduation",
    title: "Capstone: Secure Notes SaaS",
    pace: "Week 12 · 10 hours",
    hours: 10,
    skills: ["End-to-End Portfolio", "CI Security Gate", "Hardened IaC", "Mock Interview"],
    summary: "Combine secure API code, negative tests, CI scanners, hardened Terraform, and GRC compliance docs in one showcase repo.",
    href: "./week-12-capstone.html"
  }
];

window.CYBER_GLOSSARY = [
  { term: "Working Directory vs. Staging Area vs. Commit", cat: "Phase 0A · Git", analogy: "Desk → Packing Box → Sealed Crate", def: "Working directory holds files you are editing; Staging (`git add`) selects changes for the next snapshot; Commit (`git commit`) records an immutable snapshot in Git history." },
  { term: "Pull Request (PR) & Branch Protection", cat: "Phase 0A · Git", analogy: "Engineering Peer Inspection Gate", def: "A PR proposes merging a feature branch into `main`. Branch Protection enforces passing CI checks and peer review before merge—primary evidence for SOC 2 Change Management." },
  { term: ".gitignore & Git History Persistence", cat: "Phase 0A · Secrets", analogy: "Shredding Today's Copy Doesn't Erase Yesterday's Archive", def: "`.gitignore` prevents untracked `.env` files from being staged. Once a secret is committed, deleting it in a later commit does NOT remove it from `.git` history—rotate the credential immediately." },
  { term: "GitHub Actions (CI/CD)", cat: "Phase 0A/T2 · CI", analogy: "Automated Quality & Security Runner", def: "YAML workflows in `.github/workflows/` that boot a clean cloud runner on every `push` or `pull_request` to run unit tests, secret scans, SAST, and SCA." },
  { term: "HTTP Methods & Status Codes", cat: "Phase 0B · Web", analogy: "Request Verbs + 3-Digit Outcomes", def: "`GET` reads, `POST` creates/computes, `PUT` updates, `DELETE` removes. `200` OK, `400` Bad Input, `401` Unauthenticated, `403` Authenticated but Forbidden, `404` Missing, `500` Server Error." },
  { term: "Negative Security Testing", cat: "Phase 0B · Testing", analogy: "Crash-Testing Safety Controls Under Bad Inputs", def: "Automated `pytest` assertions verifying the API safely rejects empty tokens, negative IDs, oversized payloads, SQL metacharacters, and unauthorized callers." },
  { term: "Shared Responsibility Model (IaaS / PaaS / SaaS)", cat: "Phase 0C · Cloud", analogy: "Plot of Land vs. Managed Apartment vs. Hotel", def: "Cloud providers secure physical data centers ('Security OF the Cloud'). Customers always own data, IAM identities, and access rules ('Security IN the Cloud')." },
  { term: "VPC, Subnets & CIDR (0.0.0.0/0)", cat: "Phase 0C · Cloud", analogy: "Private Campus with Public Lobby & Internal Vault", def: "A VPC isolates cloud networking. Public subnets hold load balancers; private subnets isolate databases. `10.0.0.0/16` is private; `0.0.0.0/0` matches every IP on the internet." },
  { term: "IAM Least Privilege & Temporary Roles", cat: "Phase 0C/T4 · IAM", analogy: "Time-Boxed Visitor Badge vs. Permanent Master Key", def: "Grant only exact actions on specific resource ARNs (never `*:*`), using short-lived IAM Roles / Workload Identity instead of long-lived static API keys." },
  { term: "CIA Triad & AAA", cat: "Cloud Security", analogy: "Core Data Properties + Access Pillars", def: "Confidentiality, Integrity, Availability. AAA = Authentication (identity), Authorization (permissions), Auditing (tamper-evident logs)." },
  { term: "Trust Boundary", cat: "Architecture", analogy: "Security Checkpoint Between Untrusted & Trusted Zones", def: "Any boundary where execution or data crosses from lower trust (internet/browser) to higher trust (API service/private DB). Every boundary requires strict validation and auth." },
  { term: "AuthN vs. AuthZ", cat: "Track 1 · AppSec", analogy: "Identity Verification vs. Permission Enforcement", def: "Authentication (AuthN) verifies who you are (Argon2 password, MFA, SSO). Authorization (AuthZ) enforces what resources you may read or modify (`403 Forbidden`)." },
  { term: "IDOR (Insecure Direct Object Reference)", cat: "Track 1 · OWASP #1", analogy: "Changing Record #101 to #102 Without Ownership Check", def: "Broken Object Level Authorization where changing `/orders/101` to `/orders/102` leaks another user's data because the server failed to verify `order.owner_id == current_user.id`." },
  { term: "SQL Injection (SQLi)", cat: "Track 1 · OWASP", analogy: "Untrusted Data Interpreted as Database Commands", def: "Concatenating user strings into SQL queries allows attackers to alter query logic (`' OR 1=1--`). Eliminated by parameterized queries / prepared statements." },
  { term: "XSS, CSRF & SSRF", cat: "Track 1 · OWASP", analogy: "Script Injection / Forged Browser Request / Internal Server Fetch", def: "XSS executes attacker JS in victim browsers; CSRF tricks authenticated browsers into state changes (`SameSite` cookies mitigate it); SSRF tricks the server into calling internal URLs (`169.254.169.254`)." },
  { term: "JWT Security Pitfalls", cat: "Track 1 · Auth", analogy: "Signed Stateless Claims Token", def: "JSON Web Tokens must enforce strict signature verification, algorithm allowlists (reject `alg: none`), and short expiration (`exp`)." },
  { term: "STRIDE Threat Modeling", cat: "Track 1 · Design", analogy: "Structured Design Review Before Writing Code", def: "Six threat categories: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege." },
  { term: "SAST vs. SCA vs. DAST", cat: "Track 2 · CodeSec", analogy: "Source Analysis vs. Dependency Audit vs. Runtime Scan", def: "SAST (Semgrep/Bandit) inspects first-party code; SCA (`pip-audit`/`npm audit`/Trivy) checks open-source lockfiles for CVEs; DAST (ZAP) tests a running web app externally." },
  { term: "True Positive vs. False Positive", cat: "Track 2 · Triage", analogy: "Exploitable Path vs. Unreachable Pattern Match", def: "Triage traces whether untrusted input actually reaches a flagged sink. Dummy test strings or allowlisted variables are false positives; reachable `shell=True` inputs are critical true positives." },
  { term: "Risk = Likelihood × Impact", cat: "Track 3 · GRC", analogy: "Probability × Business Harm", def: "Core risk formula driven by Asset, Threat, and Vulnerability. Treatments: Mitigate, Accept, Transfer, or Avoid." },
  { term: "Policy vs. Standard vs. Procedure vs. Evidence", cat: "Track 3 · GRC", analogy: "Mandate → Specific Baseline → Runbook → Audit Proof", def: "Policy states high-level intent; Standard defines measurable criteria; Procedure documents engineer steps; Evidence provides timestamped verification." },
  { term: "NIST CSF 2.0, SOC 2 & ISO 27001", cat: "Track 3 · Frameworks", analogy: "Blueprint (NIST) · SaaS Attestation (SOC 2) · ISMS Cert (ISO)", def: "NIST CSF 2.0 spans Govern, Identify, Protect, Detect, Respond, Recover. SOC 2 Type II audits control effectiveness over 3–12 months. ISO 27001 certifies an ISMS + Annex A controls." },
  { term: "IaC Security (Terraform + Checkov)", cat: "Track 4 · CloudSec", analogy: "Pre-Deployment Cloud Blueprint Auditing", def: "Infrastructure as Code defines cloud resources in `.tf` files so Checkov/Trivy can block public buckets or `0.0.0.0/0` SSH rules inside Pull Requests." },
  { term: "CSPM, Cloud Audit Logs & SIEM", cat: "Track 4 · SecOps", analogy: "Continuous Configuration Monitor + Immutable Flight Recorder", def: "CSPM detects live cloud misconfigurations; CloudTrail / Cloud Audit Logs feed a SIEM to answer who performed what action, when, and from where." }
];

window.PROMPT_VAULT = [
  {
    tag: "Socratic Tutor",
    title: "Learn Any Module Step-by-Step",
    desc: "Explain one concept at a time and verify understanding with a 5-minute workspace exercise.",
    prompt: `Teach me [Git & GitHub / Python Pytest / Cloud IAM / OWASP IDOR & SQLi] from scratch. Explain one concept at a time in plain language, give me a 5-minute hands-on exercise in my workspace, and wait for my answer before moving on.`
  },
  {
    tag: "Lab Scaffolding (/plan)",
    title: "Build a Safe Local Sandbox Lab Without Spoilers",
    desc: "Generate a minimal local app or Terraform file with intentional flaws to hunt down yourself.",
    prompt: `/plan Create a safe, 100% local-only lab in my workspace to practice [IDOR & SQLi / SAST triage / Terraform main.tf hardening]. Keep it under 80 lines, include intentional security flaws for me to find first, and do not reveal the fixes until I inspect the code.`
  },
  {
    tag: "Mock Interview (/grill-me)",
    title: "Pressure-Test Your Technical Reasoning",
    desc: "Use during your weekly review session to practice clear security engineering communication.",
    prompt: `/grill-me Act as a Senior Security Engineer reviewing my [FastAPI tests / IAM JSON policy / Semgrep triage table / SOC 2 control mapping]. Ask me 5 practical scenario questions one by one and grade my reasoning.`
  },
  {
    tag: "Tech-to-GRC Mapping",
    title: "Translate Engineering Controls to Audit Evidence",
    desc: "Connect GitHub and cloud configurations directly to NIST CSF 2.0, SOC 2, and ISO 27001.",
    prompt: `Here is a technical security control: [GitHub branch protection requiring 1 PR approval + passing Bandit/pip-audit CI checks + least-privilege IAM role]. Map it to NIST CSF 2.0, SOC 2 Trust Services Criteria, and ISO 27001 Annex A, and list the exact evidence an auditor would request.`
  }
];

/* ---------- Storage ---------- */
const STORAGE_KEYS = {
  theme: "cybersec_academy_theme_v1",
  completedPages: "cybersec_academy_done_pages_v1",
  checklists: "cybersec_academy_checks_v1",
  studyMinutes: "cybersec_academy_minutes_v1"
};

function getCompletedPages() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.completedPages) || "[]")); }
  catch { return new Set(); }
}

function saveCompletedPages(setObj) {
  localStorage.setItem(STORAGE_KEYS.completedPages, JSON.stringify([...setObj]));
}

function getSavedChecks() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.checklists) || "{}"); }
  catch { return {}; }
}

function getStudyMinutes() {
  return parseInt(localStorage.getItem(STORAGE_KEYS.studyMinutes) || "0", 10) || 0;
}

function addStudyMinutes(mins) {
  const next = Math.max(0, getStudyMinutes() + mins);
  localStorage.setItem(STORAGE_KEYS.studyMinutes, String(next));
  updateProgressUI();
}

/* ---------- Theme (Google Skills Clean Light Default, Optional Dark) ---------- */
function applySavedTheme() {
  const saved = localStorage.getItem("cybersec_gs_theme_v2") || "light";
  document.documentElement.setAttribute("data-theme", saved);
}
applySavedTheme();

window.toggleTheme = function () {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  const next = cur === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("cybersec_gs_theme_v2", next);
  const icon = document.getElementById("theme-icon");
  if (icon) icon.textContent = next === "dark" ? "light_mode" : "dark_mode";
};

/* ---------- Page Initialization ---------- */
window.initAcademyPage = function (currentPageId) {
  window.CURRENT_PAGE_ID = currentPageId;

  injectGlobalHeader(currentPageId);
  renderSidebar(currentPageId);
  renderFooterNav(currentPageId);
  injectModals();
  initChecklists(currentPageId);
  updateProgressUI();
  renderTimerDigits();
};

function injectGlobalHeader(currentPageId) {
  // Remove legacy inner topbar if present
  const oldTopbar = document.getElementById("topbar");
  if (oldTopbar) oldTopbar.style.display = "none";

  if (document.getElementById("gs-global-header")) return;
  const page = window.ACADEMY_PAGES.find(p => p.id === currentPageId) || window.ACADEMY_PAGES[0];
  const curTheme = document.documentElement.getAttribute("data-theme") || "light";
  const isHub = currentPageId === "hub";

  const header = document.createElement("header");
  header.id = "gs-global-header";
  header.className = "gs-header";
  header.innerHTML = `
    <div class="gs-header-left">
      ${!isHub ? `<button class="mobile-menu-btn" onclick="toggleMobileSidebar()" aria-label="Open course outline"><span class="material-symbols-outlined">menu</span></button>` : ``}
      <a class="gs-brand" href="./index.html">
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M14 2L4 6.5V13.5C4 19.8 8.26 25.56 14 27C19.74 25.56 24 19.8 24 13.5V6.5L14 2Z" fill="#E8F0FE" stroke="#1A73E8" stroke-width="2"/>
          <circle cx="10.5" cy="12" r="2" fill="#EA4335"/>
          <circle cx="17.5" cy="12" r="2" fill="#FBBC04"/>
          <circle cx="14" cy="17.5" r="2" fill="#34A853"/>
          <path d="M10.5 12L17.5 12L14 17.5Z" stroke="#1A73E8" stroke-width="1.4"/>
        </svg>
        <span class="gs-brand-title">Cybersecurity <span>Skills</span></span>
      </a>
      <span class="gs-divider"></span>
      <span class="gs-path-crumb">${isHub ? "Learning Path · 12-Week Curriculum" : `Activity ${page.step} of ${window.ACADEMY_PAGES.length} · ${page.title}`}</span>
    </div>

    <button class="gs-search-trigger" onclick="openGlossaryModal()" type="button">
      <span class="material-symbols-outlined" style="font-size:19px">search</span>
      <span>Search glossary, concepts, or tools...</span>
    </button>

    <div class="gs-header-right">
      <div class="gs-timer-chip" title="Lab focus timer — automatically logs study hours">
        <span class="material-symbols-outlined" style="font-size:17px;color:var(--g-green-ink)">timer</span>
        <span id="study-timer-txt" class="gs-timer-digits">45:00</span>
        <button class="gs-icon-btn" id="study-timer-btn" onclick="toggleStudyTimer()" title="Start or pause timer">
          <span class="material-symbols-outlined" style="font-size:18px">play_arrow</span>
        </button>
        <button class="gs-icon-btn hide-xs" onclick="cycleTimerPreset()" title="Switch 25m / 45m / 60m / 120m">
          <span class="material-symbols-outlined" style="font-size:16px">refresh</span>
        </button>
      </div>

      <button class="action-btn ghost" onclick="openPromptModal()" type="button">
        <span class="material-symbols-outlined" style="font-size:19px">terminal</span>
        <span class="hide-xs">Prompts</span>
      </button>

      <button class="gs-icon-btn" onclick="toggleTheme()" aria-label="Toggle color theme" style="width:36px;height:36px;">
        <span id="theme-icon" class="material-symbols-outlined">${curTheme === "dark" ? "light_mode" : "dark_mode"}</span>
      </button>

      <a class="action-btn hide-xs" href="https://github.com/chinmay-dhok/learning" target="_blank" rel="noopener">
        <span class="material-symbols-outlined" style="font-size:18px">code</span>
        <span>GitHub</span>
      </a>
    </div>
  `;
  document.body.insertAdjacentElement("afterbegin", header);
}

function renderSidebar(currentPageId) {
  const host = document.getElementById("sidebar");
  if (!host) return;
  if (currentPageId === "hub") {
    host.style.display = "none";
    document.querySelector(".app-shell")?.classList.add("hub-layout");
    return;
  }

  const done = getCompletedPages();
  let lastGroup = "";
  let navHtml = "";

  window.ACADEMY_PAGES.forEach(p => {
    if (p.group !== lastGroup) {
      lastGroup = p.group;
      navHtml += `<div class="nav-section-label">${p.group}</div>`;
    }
    const isAct = p.id === currentPageId ? "active" : "";
    const isDone = done.has(p.id) ? "completed" : "";
    const stepIndicator = done.has(p.id)
      ? `<span class="material-symbols-outlined" style="font-size:16px">check</span>`
      : p.step;

    navHtml += `
      <a class="nav-item ${isAct} ${isDone}" href="${p.href}">
        <span class="nav-step-circle">${stepIndicator}</span>
        <span class="nav-meta">
          <span class="nav-title">${p.title}</span>
          <span class="nav-pace">${p.pace}</span>
        </span>
      </a>
    `;
  });

  host.innerHTML = `
    <div class="sidebar-progress-box">
      <div class="sidebar-progress-top">
        <span>Learning path progress</span>
        <span id="sidebar-pct-txt" class="mono">0%</span>
      </div>
      <div class="progress-track">
        <div id="sidebar-pct-fill" class="progress-fill"></div>
      </div>
      <div class="sidebar-progress-sub">
        <span id="sidebar-mod-count">0 of 9 completed</span>
        <span id="sidebar-hrs-logged">0.0 / 80h</span>
      </div>
    </div>
    <nav class="nav-list">${navHtml}</nav>
    <div class="sidebar-footer">
      <a href="./index.html" style="font-weight:500;display:inline-flex;align-items:center;gap:4px;">
        <span class="material-symbols-outlined" style="font-size:16px">arrow_back</span> All activities
      </a>
      <span>5–7 hrs/wk</span>
    </div>
  `;
}

function renderFooterNav(currentPageId) {
  const footer = document.getElementById("module-footer-nav");
  if (!footer || currentPageId === "hub") return;

  const idx = window.ACADEMY_PAGES.findIndex(p => p.id === currentPageId);
  const prev = idx > 0 ? window.ACADEMY_PAGES[idx - 1] : null;
  const next = idx < window.ACADEMY_PAGES.length - 1 ? window.ACADEMY_PAGES[idx + 1] : null;
  const done = getCompletedPages().has(currentPageId);

  const prevHtml = prev
    ? `<a class="action-btn" href="${prev.href}"><span class="material-symbols-outlined" style="font-size:18px">arrow_back</span> ${prev.title}</a>`
    : `<span></span>`;

  const completeBtn = `
    <button class="action-btn ${done ? "success" : ""}" onclick="toggleModuleComplete('${currentPageId}')" type="button">
      <span class="material-symbols-outlined" style="font-size:18px">${done ? "check_circle" : "radio_button_unchecked"}</span>
      <span>${done ? "Completed" : "Mark as complete"}</span>
    </button>
  `;

  const nextHtml = next
    ? `<a class="action-btn primary" onclick="markDoneBeforeNav('${currentPageId}')" href="${next.href}">Next: ${next.title} <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span></a>`
    : `<button class="action-btn primary" onclick="toggleModuleComplete('${currentPageId}')" type="button"><span class="material-symbols-outlined" style="font-size:18px">workspace_premium</span> ${done ? "Learning path completed" : "Complete learning path"}</button>`;

  footer.innerHTML = `
    ${prevHtml}
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      ${completeBtn}
      ${nextHtml}
    </div>
  `;
}

window.toggleModuleComplete = function (pageId) {
  const done = getCompletedPages();
  const page = window.ACADEMY_PAGES.find(p => p.id === pageId);
  if (done.has(pageId)) done.delete(pageId);
  else {
    done.add(pageId);
    if (page && getStudyMinutes() < 30) addStudyMinutes(Math.round(page.hours * 60));
  }
  saveCompletedPages(done);
  renderSidebar(window.CURRENT_PAGE_ID);
  renderFooterNav(window.CURRENT_PAGE_ID);
  updateProgressUI();
};

window.markDoneBeforeNav = function (pageId) {
  const done = getCompletedPages();
  done.add(pageId);
  saveCompletedPages(done);
};

/* ---------- Checklists ---------- */
function initChecklists(pageId) {
  const savedAll = getSavedChecks();
  const pageChecks = savedAll[pageId] || {};
  const boxes = document.querySelectorAll(".mastery-cb");

  boxes.forEach((cb, i) => {
    const key = cb.dataset.checkId || `cb_${i}`;
    cb.checked = !!pageChecks[key];
    cb.closest(".check-row")?.classList.toggle("checked", cb.checked);

    cb.addEventListener("change", () => {
      const latest = getSavedChecks();
      latest[pageId] = latest[pageId] || {};
      latest[pageId][key] = cb.checked;
      localStorage.setItem(STORAGE_KEYS.checklists, JSON.stringify(latest));
      cb.closest(".check-row")?.classList.toggle("checked", cb.checked);

      const allTicked = [...boxes].length > 0 && [...boxes].every(b => b.checked);
      if (allTicked) {
        const done = getCompletedPages();
        done.add(pageId);
        saveCompletedPages(done);
        renderSidebar(window.CURRENT_PAGE_ID);
        renderFooterNav(window.CURRENT_PAGE_ID);
      }
      updateProgressUI();
    });
  });
}

function updateProgressUI() {
  const done = getCompletedPages();
  const totalMods = window.ACADEMY_PAGES.length;
  const pct = Math.round((done.size / totalMods) * 100);

  let completedHrs = 0;
  window.ACADEMY_PAGES.forEach(p => { if (done.has(p.id)) completedHrs += p.hours; });
  const shownHrs = Math.max(completedHrs, getStudyMinutes() / 60).toFixed(1);

  const fill = document.getElementById("sidebar-pct-fill");
  const txt = document.getElementById("sidebar-pct-txt");
  const count = document.getElementById("sidebar-mod-count");
  const hrs = document.getElementById("sidebar-hrs-logged");

  if (fill) fill.style.width = `${pct}%`;
  if (txt) txt.textContent = `${pct}%`;
  if (count) count.textContent = `${done.size} of ${totalMods} completed`;
  if (hrs) hrs.textContent = `${shownHrs} / 80h`;

  // Hub elements
  const hubPct = document.getElementById("hub-progress-pct");
  if (hubPct) hubPct.textContent = `${pct}%`;
  const hubBar = document.getElementById("hub-progress-bar");
  if (hubBar) hubBar.style.width = `${pct}%`;
  const hubDone = document.getElementById("hub-modules-done");
  if (hubDone) hubDone.textContent = `${done.size} of ${totalMods} activities`;
  const hubHrs = document.getElementById("hub-hours-done");
  if (hubHrs) hubHrs.textContent = `${shownHrs} / 80 hrs`;

  // Primary CTA resume link on index.html
  const primaryCta = document.getElementById("lp-primary-cta");
  if (primaryCta) {
    const nextIncomplete = window.ACADEMY_PAGES.slice(1).find(p => !done.has(p.id)) || window.ACADEMY_PAGES[1];
    primaryCta.href = nextIncomplete.href;
    primaryCta.innerHTML = done.size > 0
      ? `Continue path: ${nextIncomplete.num} <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span>`
      : `Start learning path <span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span>`;
  }

  // Timeline cards on index.html
  document.querySelectorAll("[data-step-card]").forEach(card => {
    const pid = card.getAttribute("data-step-card");
    const numNode = card.querySelector(".lp-step-num");
    const ctaNode = card.querySelector(".lp-step-cta");
    if (done.has(pid)) {
      card.classList.add("is-done");
      if (numNode) numNode.innerHTML = `<span class="material-symbols-outlined" style="font-size:20px">check</span>`;
      if (ctaNode) {
        ctaNode.textContent = "Completed";
        ctaNode.className = "action-btn success lp-step-cta";
      }
    }
  });
}

/* ---------- Mobile Sidebar ---------- */
window.toggleMobileSidebar = function () {
  document.getElementById("sidebar")?.classList.toggle("mobile-open");
  document.getElementById("sidebar-backdrop")?.classList.toggle("open");
};

/* ---------- YouTube Embed ---------- */
window.playYouTube = function (videoId, posterEl) {
  const stage = posterEl.closest(".video-stage");
  if (!stage) return;
  stage.innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0"
      title="Video lesson player"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen>
    </iframe>
  `;
};

/* ---------- Copy & Accordions ---------- */
window.copyCode = function (btn) {
  const pre = btn.closest(".code-wrap")?.querySelector("pre");
  if (!pre) return;
  navigator.clipboard.writeText(pre.innerText).then(() => {
    const orig = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => { btn.textContent = orig; }, 1400);
  });
};

window.copyRawText = function (text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => { btn.textContent = orig; }, 1400);
  });
};

window.toggleAcc = function (btn) {
  btn.closest(".accordion")?.classList.toggle("open");
};

/* ---------- Lab Focus Timer ---------- */
const TIMER_PRESETS = [25, 45, 60, 120];
let presetIdx = 1;
let secondsLeft = TIMER_PRESETS[presetIdx] * 60;
let timerHandle = null;

function renderTimerDigits() {
  const el = document.getElementById("study-timer-txt");
  if (!el) return;
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  el.textContent = `${m}:${s}`;
}

window.toggleStudyTimer = function () {
  const btn = document.getElementById("study-timer-btn");
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
    if (btn) btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:18px">play_arrow</span>`;
  } else {
    if (btn) btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:18px">pause</span>`;
    timerHandle = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0 && secondsLeft % 60 === 0) addStudyMinutes(1);
      if (secondsLeft <= 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        addStudyMinutes(1);
        secondsLeft = TIMER_PRESETS[presetIdx] * 60;
        if (btn) btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:18px">play_arrow</span>`;
        alert("Study sprint complete. Take a 5-minute break, then run /grill-me to review what you built.");
      }
      renderTimerDigits();
    }, 1000);
  }
};

window.cycleTimerPreset = function () {
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
    const btn = document.getElementById("study-timer-btn");
    if (btn) btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:18px">play_arrow</span>`;
  }
  presetIdx = (presetIdx + 1) % TIMER_PRESETS.length;
  secondsLeft = TIMER_PRESETS[presetIdx] * 60;
  renderTimerDigits();
};

/* ---------- Dialogs ---------- */
function injectModals() {
  if (document.getElementById("glossary-modal")) return;
  const modals = document.createElement("div");
  modals.innerHTML = `
    <div id="glossary-modal" class="modal-backdrop" onclick="if(event.target===this)closeGlossaryModal()">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 style="font-size:18px;font-weight:600;">Cybersecurity &amp; Cloud Glossary</h3>
            <p style="font-size:13px;color:var(--text-secondary);">Plain-language definitions and mental models across Git, AppSec, SDLC, GRC, and Cloud</p>
          </div>
          <button class="action-btn ghost" onclick="closeGlossaryModal()" type="button">Close</button>
        </div>
        <div style="padding:12px 24px;border-bottom:1px solid var(--border-subtle);background:var(--bg);">
          <input
            id="glossary-search-input"
            type="text"
            placeholder="Filter terms (e.g., IDOR, SAST, CIDR, Least Privilege, SOC 2, JWT)..."
            oninput="filterGlossary(this.value)"
            class="sim-input"
            style="width:100%;font-family:'Inter',sans-serif;"
          />
        </div>
        <div id="glossary-list" class="modal-body"></div>
      </div>
    </div>

    <div id="prompt-modal" class="modal-backdrop" onclick="if(event.target===this)closePromptModal()">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 style="font-size:18px;font-weight:600;">Active-Learning Prompt Library</h3>
            <p style="font-size:13px;color:var(--text-secondary);">Copy-paste Socratic, <code>/plan</code>, <code>/grill-me</code>, and compliance-mapping prompts</p>
          </div>
          <button class="action-btn ghost" onclick="closePromptModal()" type="button">Close</button>
        </div>
        <div id="prompt-vault-list" class="modal-body"></div>
      </div>
    </div>
  `;
  document.body.appendChild(modals);
}

window.openGlossaryModal = function () {
  document.getElementById("glossary-modal").classList.add("open");
  filterGlossary("");
  setTimeout(() => document.getElementById("glossary-search-input")?.focus(), 50);
};

window.closeGlossaryModal = function () {
  document.getElementById("glossary-modal").classList.remove("open");
};

window.filterGlossary = function (q) {
  const needle = (q || "").trim().toLowerCase();
  const list = document.getElementById("glossary-list");
  if (!list) return;
  const items = window.CYBER_GLOSSARY.filter(item =>
    !needle ||
    item.term.toLowerCase().includes(needle) ||
    item.cat.toLowerCase().includes(needle) ||
    item.analogy.toLowerCase().includes(needle) ||
    item.def.toLowerCase().includes(needle)
  );
  list.innerHTML = items.map(it => `
    <div style="padding:14px 0;border-bottom:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <strong style="font-size:15px;color:var(--text);">${it.term}</strong>
        <span class="badge badge-cyan">${it.cat}</span>
      </div>
      <div style="font-size:12.5px;color:var(--g-blue-ink);font-weight:500;margin-bottom:4px;">Mental model: ${it.analogy}</div>
      <p style="font-size:13.5px;color:var(--text-secondary);margin:0;">${it.def}</p>
    </div>
  `).join("") || `<p style="color:var(--muted);padding:16px 0;">No matching terms found.</p>`;
};

window.openPromptModal = function () {
  const modal = document.getElementById("prompt-modal");
  const list = document.getElementById("prompt-vault-list");
  modal.classList.add("open");
  list.innerHTML = window.PROMPT_VAULT.map((p, idx) => `
    <div class="card" style="margin-bottom:14px;padding:16px 18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
        <span class="badge badge-cyan">${p.tag}</span>
        <button class="action-btn" style="height:30px;padding:0 12px;font-size:12px;" onclick="copyRawText(window.PROMPT_VAULT[${idx}].prompt, this)" type="button">Copy prompt</button>
      </div>
      <h4 style="font-size:15px;margin-bottom:4px;">${p.title}</h4>
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${p.desc}</p>
      <div class="code-wrap" style="margin:0;">
        <pre class="code-body" style="white-space:pre-wrap;">${p.prompt}</pre>
      </div>
    </div>
  `).join("");
};

window.closePromptModal = function () {
  document.getElementById("prompt-modal").classList.remove("open");
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeGlossaryModal();
    closePromptModal();
  }
});
