/* ==========================================================================
   CyberSkills — Authentic Google Skills (skills.google) Learning Engine
   Includes: 13 Full Activities/Courses, XP & Streak Gamification, Diamond
   Skill Badges, Slim Material 3 Rail, Deep Navy Lab Header & Light/Dark Toggle
   ========================================================================== */

window.ACADEMY_PAGES = [
  {
    id: "hub",
    step: 0,
    num: "00",
    kind: "Dashboard",
    featured: false,
    group: "Overview",
    title: "Dashboard & Learning Catalog",
    pace: "12 Modules + DE Track · 113+ Hours",
    hours: 2,
    xp: 200,
    desc: "Your central learning dashboard, study pace planner, skill badges, and full cybersecurity catalog.",
    href: "./index.html"
  },
  /* --- 12-WEEK HANDS-ON ENGINEERING PATH --- */
  {
    id: "phase-0a",
    step: 1,
    num: "0A",
    kind: "Lab",
    featured: true,
    group: "12-Week Engineering Path · Phase 0",
    title: "Git, GitHub & Secret Hygiene",
    pace: "6 hours · Week 1",
    hours: 6,
    xp: 500,
    desc: "Master version control snapshots, pull request diffs, branch protection rules, .gitignore secret prevention, and GitHub Actions CI.",
    href: "./phase-0a-git-github.html"
  },
  {
    id: "phase-0b",
    step: 2,
    num: "0B",
    kind: "Lab",
    featured: true,
    group: "12-Week Engineering Path · Phase 0",
    title: "Python APIs, HTTP & Negative Testing",
    pace: "6 hours 30 minutes · Week 2",
    hours: 6.5,
    xp: 500,
    desc: "Build a FastAPI service, trace untrusted HTTP requests from source to sink, and write automated positive and hostile-input pytest suites.",
    href: "./phase-0b-coding-testing.html"
  },
  {
    id: "phase-0c",
    step: 3,
    num: "0C",
    kind: "Lab",
    featured: false,
    group: "12-Week Engineering Path · Phase 0",
    title: "Cloud Primitives: IAM, VPC & Storage",
    pace: "6 hours 30 minutes · Week 3",
    hours: 6.5,
    xp: 500,
    desc: "Audit IaaS/PaaS/SaaS shared responsibility, public vs. private VPC subnets, CIDR blocks, and least-privilege IAM JSON policies.",
    href: "./phase-0c-cloud-basics.html"
  },
  {
    id: "track-1",
    step: 4,
    num: "T1",
    kind: "Path",
    featured: true,
    group: "12-Week Engineering Path · Core Tracks",
    title: "Application Security (OWASP & STRIDE)",
    pace: "13 hours · Weeks 4–5",
    hours: 13,
    xp: 900,
    desc: "Exploit and patch IDOR, SQL injection, XSS, CSRF, SSRF, and JWT pitfalls locally, backed by STRIDE threat modeling and regression tests.",
    href: "./track-1-appsec.html"
  },
  {
    id: "track-2",
    step: 5,
    num: "T2",
    kind: "Path",
    featured: true,
    group: "12-Week Engineering Path · Core Tracks",
    title: "Code Security & Secure SDLC Gates",
    pace: "13 hours · Weeks 6–7",
    hours: 13,
    xp: 900,
    desc: "Automate Gitleaks secret scans, Bandit/Semgrep SAST, and pip-audit SCA inside GitHub Actions, and triage alerts by reachability.",
    href: "./track-2-codesec.html"
  },
  {
    id: "track-3",
    step: 6,
    num: "T3",
    kind: "Path",
    featured: true,
    group: "12-Week Engineering Path · Core Tracks",
    title: "GRC, Risk Registers & Audit Automation",
    pace: "12 hours · Weeks 8–9",
    hours: 12,
    xp: 900,
    desc: "Score SaaS risks (Likelihood × Impact), map technical controls to NIST CSF 2.0, SOC 2 & ISO 27001, and script Python compliance checks.",
    href: "./track-3-grc-compliance.html"
  },
  {
    id: "track-4",
    step: 7,
    num: "T4",
    kind: "Path",
    featured: false,
    group: "12-Week Engineering Path · Core Tracks",
    title: "Cloud Security, Terraform IaC & SIEM",
    pace: "13 hours · Weeks 10–11",
    hours: 13,
    xp: 900,
    desc: "Block IAM privilege escalation, scan Terraform main.tf offline with Checkov, enforce KMS encryption, and monitor Cloud Audit Logs.",
    href: "./track-4-cloudsec.html"
  },
  {
    id: "capstone",
    step: 8,
    num: "12",
    kind: "Lab",
    featured: true,
    group: "12-Week Engineering Path · Graduation",
    title: "Capstone: Secure Notes SaaS & Interview",
    pace: "10 hours · Week 12",
    hours: 10,
    xp: 1200,
    desc: "Assemble an end-to-end portfolio repo uniting secure API routes, CI security gates, hardened Terraform, and GRC compliance evidence.",
    href: "./week-12-capstone.html"
  },
  /* --- COMPLETE 4-COURSE CLOUD CYBERSECURITY CERTIFICATE DEEP DIVES --- */
  {
    id: "course-1",
    step: 9,
    num: "C1",
    kind: "Course",
    featured: true,
    group: "Cloud Cybersecurity Deep-Dive Series",
    title: "Course 1: Security Principles in Cloud Computing",
    pace: "8 hours · 6 Deep-Dive Modules",
    hours: 8,
    xp: 800,
    desc: "5 layers of trusted cloud infrastructure, multi-tenant Zero Trust, serverless & storage classes, defense-in-depth, supply chain shield & Terraform lab.",
    href: "./course-1-cloud-security-principles.html"
  },
  {
    id: "course-2",
    step: 10,
    num: "C2",
    kind: "Course",
    featured: true,
    group: "Cloud Cybersecurity Deep-Dive Series",
    title: "Course 2: Cloud Risk Management, Hierarchy & SAIF",
    pace: "8 hours · 6 Deep-Dive Modules",
    hours: 8,
    xp: 800,
    desc: "Cloud resource hierarchy inheritance, Org Policy constraints, NIST 800-53 compliance gap exemplars, CSPM, digital sovereignty & Secure AI Framework (SAIF).",
    href: "./course-2-risk-compliance-governance.html"
  },
  {
    id: "course-3",
    step: 11,
    num: "C3",
    kind: "Course",
    featured: true,
    group: "Cloud Cybersecurity Deep-Dive Series",
    title: "Course 3: Identity, Zero Trust, Containers & Encryption",
    pace: "8 hours 30 minutes · 7 Modules",
    hours: 8.5,
    xp: 850,
    desc: "CIA/AAA, MFA fallback breaches, predefined IAM roles, Access Context Manager, ephemerality & rehydration, container audit exemplar, KMS envelope encryption & PII.",
    href: "./course-3-threats-identity-encryption.html"
  },
  {
    id: "course-4",
    step: 12,
    num: "C4",
    kind: "Course",
    featured: true,
    group: "Cloud Cybersecurity Deep-Dive Series",
    title: "Course 4: SecOps, YARA-L Hunting, Forensics & BCDR",
    pace: "8 hours 30 minutes · 7 Modules",
    hours: 8.5,
    xp: 850,
    desc: "4 IR phases, Cloud Audit & VPC Flow logs, Cyber Kill Chain, RegEx & YARA-L v2.0 rules, digital evidence write-blocking, SOAR playbooks, RTO/RPO & VM Backup/DR.",
    href: "./course-4-secops-incident-recovery.html"
  }
];

window.EXTERNAL_TRACKS = [
  {
    id: "dataskills-medallion",
    num: "DE",
    kind: "Track",
    title: "DataSkills: Risk & Claims Medallion Engineering (10 Modules)",
    pace: "10 interactive modules · API, PySpark & SQL",
    desc: "Companion Data Engineering track with live API request simulator, insurance risk math sliders, Bronze→Silver→Gold bug inspector, quick quizzes, and GCP↔Databricks Rosetta Stone.",
    href: "https://bootcamp.chinmaydhok.com/"
  }
];

window.SKILL_BADGES = [
  { id: "b_foundations", title: "Phase 0 Foundations", req: ["phase-0a", "phase-0b", "phase-0c"], bg: "#fef0c7", color: "#d97706", icon: "terminal" },
  { id: "b_appcode", title: "AppSec & SDLC Specialist", req: ["track-1", "track-2"], bg: "#e8f0fe", color: "#0b57d0", icon: "security" },
  { id: "b_grccloud", title: "GRC & IaC Architect", req: ["track-3", "track-4"], bg: "#f3e8fd", color: "#7627bb", icon: "policy" },
  { id: "b_cloudcert", title: "Cloud SecOps Master (C1–C4)", req: ["course-1", "course-2", "course-3", "course-4"], bg: "#e6f4ea", color: "#146c2e", icon: "cloud_done" }
];

window.CYBER_GLOSSARY = [
  { term: "Working Directory vs. Staging vs. Commit", cat: "Phase 0A · Git", analogy: "Desk → Packing Box → Sealed Snapshot", def: "Working directory holds edited files; Staging (`git add`) queues changes; Commit (`git commit`) saves an immutable snapshot in `.git`." },
  { term: "Branch Protection & Pull Request (PR)", cat: "Phase 0A · Git", analogy: "Peer & Automated Gate Before Production", def: "Requires ≥1 human review and green CI checks before merging into `main`—primary SOC 2 CC8.1 Change Management evidence." },
  { term: ".gitignore & Git History Persistence", cat: "Phase 0A · Secrets", analogy: "Deleting Today's File Leaves Yesterday's Archive Intact", def: "Deleting a leaked `.env` file in a new commit does NOT erase the key from earlier commits (`git log -p`). Always revoke and rotate leaked credentials immediately." },
  { term: "Negative Security Testing", cat: "Phase 0B · Pytest", analogy: "Testing Brakes & Airbags on Hostile Inputs", def: "Automated tests proving your API rejects missing tokens (`401`), unauthorized IDs (`403`), malformed payloads (`400/422`), and SQL metacharacters." },
  { term: "Shared Responsibility & Shared Fate", cat: "Phase 0C / C1", analogy: "Security OF the Cloud vs. Security IN the Cloud", def: "Providers secure physical racks & hypervisors; customers always secure data, IAM identities, access policies, and workload configurations." },
  { term: "Cloud Resource Hierarchy & Inheritance", cat: "Course 2 · Cloud", analogy: "Organization → Folders → Projects → Resources", def: "Policies and Org Policy Constraints set at the Organization or Folder node cascade downward automatically—preventing rogue projects from enabling public IPs or serial consoles." },
  { term: "Basic vs. Predefined vs. Custom IAM Roles", cat: "Course 3 · IAM", analogy: "Master Skeleton Keys vs. Job-Scoped Keycards", def: "Avoid broad legacy Basic roles (`Owner`, `Editor`, `Viewer`) in production; grant fine-grained Predefined roles (e.g. `compute.networkAdmin` vs `compute.securityAdmin`)." },
  { term: "Context-Aware Access (Zero Trust)", cat: "Course 3 · Zero Trust", analogy: "Checking Identity + Device Posture + IP Before Every Request", def: "Enforces dynamic access levels (e.g., corporate OS patch level, IP geolocation, mTLS certificate, user identity) rather than trusting internal network IPs." },
  { term: "IDOR (Broken Object Level Authorization)", cat: "Track 1 · OWASP #1", analogy: "Changing /orders/101 to /orders/102", def: "Occurs when an authenticated user accesses another user's record because the backend didn't verify `record.owner_id == current_user.id`." },
  { term: "SQL Injection & Parameterized Queries", cat: "Track 1 · OWASP", analogy: "Separating SQL Code Grammar from User Data", def: "Concatenating input into SQL strings lets `' OR 1=1--` hijack queries. Parameterized placeholders (`?`) bind input strictly as literal data." },
  { term: "STRIDE Threat Modeling", cat: "Track 1 · Design", analogy: "6 Architectural Threat Lenses", def: "Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege." },
  { term: "SAST vs. SCA vs. DAST", cat: "Track 2 · SDLC", analogy: "1st-Party Code Scan vs. Open-Source CVE Check vs. Live HTTP Scan", def: "SAST (Semgrep/Bandit) checks source code; SCA (`pip-audit`/`npm audit`/Trivy) checks dependency lockfiles; DAST (ZAP) probes running web apps." },
  { term: "Ephemerality, Immutability & Rehydration", cat: "Course 3 · CloudSec", analogy: "Replacing Sealed Containers Instead of Patching Live Servers", def: "Immutable workloads forbid manual SSH drift; to patch an OS CVE, CI builds a fresh hardened image and replaces ('rehydrates') running instances cleanly." },
  { term: "Symmetric vs. Asymmetric & Envelope Encryption", cat: "Course 3 · Crypto", analogy: "Fast Vault Lock (DEK) Wrapped Inside KMS Master Key (KEK)", def: "Data is encrypted locally with a fast AES-256 Data Encryption Key (DEK), and the DEK itself is encrypted by a KMS Key Encryption Key (KEK) with automatic rotation." },
  { term: "PII Tokenization vs. Masking vs. Redaction", cat: "Course 3 · Privacy", analogy: "Vault Claim Ticket vs. Partial Stars (***-1234) vs. Permanent Removal", def: "Tokenization swaps sensitive PII (like PAN/SSN) with a random surrogate token so analytics systems never touch raw PII." },
  { term: "Google Secure AI Framework (SAIF)", cat: "Course 2 · AI Sec", analogy: "6 Pillars for Securing ML/LLM Pipelines", def: "Expands security foundations, threat detection, automated defenses, platform controls, feedback loops, and business risk context to AI systems (prompt injection, data poisoning)." },
  { term: "Lockheed Martin Cyber Kill Chain", cat: "Course 4 · SecOps", analogy: "7 Stages of an Intrusion Campaign", def: "Reconnaissance → Weaponization → Delivery → Exploitation → Installation → Command & Control (C2) → Actions on Objectives." },
  { term: "Cloud Audit Logs (Admin vs. Data Access)", cat: "Course 4 · Logging", analogy: "Control-Plane Ledger vs. High-Volume Read/Write Ledger", def: "Admin Activity logs (always on) record config/IAM changes; Data Access logs record who read or modified bucket objects; Policy Denied logs flag blocked attempts." },
  { term: "YARA-L v2.0 & SIEM Threat Hunting", cat: "Course 4 · Detection", analogy: "Multi-Event Correlation Rule Language", def: "SIEM rule language for correlating events over time windows (always filter empty/zero values so `$e1.ip = $e2.ip` doesn't match two blank fields!)." },
  { term: "Digital Evidence: Write-Blocking & Volatility", cat: "Course 4 · Forensics", analogy: "Bit-for-Bit Clone + Chain of Custody", def: "Capture most volatile memory (RAM/network) first, create a cryptographic hash (`SHA-256`) of disk images, use write-blockers, and analyze only forensic copies." },
  { term: "SOAR: Orchestration vs. Automation", cat: "Course 4 · IR", analogy: "Connecting Multi-Vendor Tools vs. Running One Repeatable Action", def: "Orchestration coordinates SIEM, ticketing, IAM, and firewall APIs in one playbook; Automation executes deterministic tasks like revoking a compromised token." },
  { term: "BCDR: RTO vs. RPO", cat: "Course 4 · Recovery", analogy: "Max Tolerable Downtime vs. Max Tolerable Data Loss", def: "Recovery Time Objective (RTO) measures how fast service must be restored; Recovery Point Objective (RPO) dictates backup frequency (e.g. 15-min snapshots)." }
];

window.PROMPT_VAULT = [
  {
    tag: "Socratic Tutor",
    title: "Learn Any Concept Step-by-Step",
    desc: "Explain one concept at a time with a 5-minute verification exercise.",
    prompt: `Teach me [Git Branching / Pytest Negative Testing / Cloud IAM Inheritance / YARA-L Detection Rules] from scratch. Explain one concept at a time in plain language, give me a 5-minute workspace exercise, and wait for my answer before moving on.`
  },
  {
    tag: "Lab Builder (/plan)",
    title: "Scaffold a Safe Local Sandbox Lab Without Spoilers",
    desc: "Create a local vulnerable app, IAM JSON, or Terraform file to audit yourself.",
    prompt: `/plan Create a safe, 100% local-only lab in my workspace to practice [IDOR & SQLi / Bandit SAST triage / Terraform Checkov hardening / Container Dockerfile auditing]. Keep it minimal, plant 3 realistic security flaws, and wait for my audit before revealing fixes.`
  },
  {
    tag: "Mock Interview (/grill-me)",
    title: "Pressure-Test Your Security Engineering Reasoning",
    desc: "Practice clear, structured interview answers anchored in concrete examples.",
    prompt: `/grill-me Act as a Senior Security Engineer interviewing me on [this module's lab]. Ask 5 scenario questions one by one, probe how I handle edge cases or false positives, and score my reasoning out of 10.`
  },
  {
    tag: "GRC & Audit Mapper",
    title: "Map Technical Configs to NIST CSF 2.0, SOC 2 & ISO 27001",
    desc: "Translate GitHub, IAM, KMS, and logging controls into auditor-ready evidence.",
    prompt: `Map this technical security control — [describe your GitHub/IAM/Terraform/KMS setup] — to NIST CSF 2.0, NIST SP 800-53, SOC 2 Trust Services Criteria, and ISO 27001 Annex A, and list the exact timestamped evidence an auditor will request.`
  }
];

/* ---------- Persistence & Gamification ---------- */
const KEYS = {
  theme: "cyberskills_theme_v3",
  done: "cyberskills_done_v3",
  checks: "cyberskills_checks_v3",
  mins: "cyberskills_mins_v3",
  days: "cyberskills_days_v3",
  claimed: "cyberskills_claimed_v3"
};

function getCompletedPages() {
  try { return new Set(JSON.parse(localStorage.getItem(KEYS.done) || "[]")); }
  catch { return new Set(); }
}

function saveCompletedPages(s) {
  localStorage.setItem(KEYS.done, JSON.stringify([...s]));
  markTodayActive();
}

function getSavedChecks() {
  try { return JSON.parse(localStorage.getItem(KEYS.checks) || "{}"); }
  catch { return {}; }
}

function getClaimedBadges() {
  try { return new Set(JSON.parse(localStorage.getItem(KEYS.claimed) || "[]")); }
  catch { return new Set(); }
}

function getStudyMinutes() {
  return parseInt(localStorage.getItem(KEYS.mins) || "0", 10) || 0;
}

function addStudyMinutes(m) {
  localStorage.setItem(KEYS.mins, String(Math.max(0, getStudyMinutes() + m)));
  markTodayActive();
  updateProgressUI();
}

function getActiveWeekdays() {
  try { return new Set(JSON.parse(localStorage.getItem(KEYS.days) || "[]")); }
  catch { return new Set(); }
}

function markTodayActive() {
  const days = getActiveWeekdays();
  const jsDay = new Date().getDay(); // 0=Sun..6=Sat -> convert to Mon=0..Sun=6
  const monIdx = (jsDay + 6) % 7;
  days.add(monIdx);
  localStorage.setItem(KEYS.days, JSON.stringify([...days]));
}

function calcTotalXP() {
  const done = getCompletedPages();
  const checks = getSavedChecks();
  let xp = 0;
  window.ACADEMY_PAGES.forEach(p => { if (done.has(p.id)) xp += p.xp; });
  Object.values(checks).forEach(pageObj => {
    Object.values(pageObj || {}).forEach(v => { if (v) xp += 50; });
  });
  xp += getClaimedBadges().size * 300;
  return xp;
}

/* ---------- Theme (Explicit Light / Dark Segmented Toggle) ---------- */
function applySavedTheme() {
  const saved = localStorage.getItem(KEYS.theme) || "light";
  document.documentElement.setAttribute("data-theme", saved);
}
applySavedTheme();

window.setThemeMode = function (mode) {
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem(KEYS.theme, mode);
  document.getElementById("seg-light")?.classList.toggle("active", mode === "light");
  document.getElementById("seg-dark")?.classList.toggle("active", mode === "dark");
};

window.toggleTheme = function () {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  window.setThemeMode(cur === "light" ? "dark" : "light");
};

/* ---------- Shell Builder ---------- */
window.initAcademyPage = function (currentPageId) {
  window.CURRENT_PAGE_ID = currentPageId;

  buildSkillsShell(currentPageId);
  if (currentPageId !== "hub") {
    upgradeModuleHero(currentPageId);
  }
  renderFooterNav(currentPageId);
  injectModals();
  initChecklists(currentPageId);
  updateProgressUI();
  renderTimerDigits();
};

function buildSkillsShell(currentPageId) {
  if (document.getElementById("gs-global-header")) return;
  const curTheme = document.documentElement.getAttribute("data-theme") || "light";

  // 1. Global Header (with 4-Color Wordmark, Search Pill, XP Star, Streak, Timer & Light/Dark Toggle!)
  const header = document.createElement("header");
  header.id = "gs-global-header";
  header.className = "gs-header";
  header.innerHTML = `
    <div class="gs-header-left" style="display:flex;align-items:center;gap:10px;">
      <a class="gs-wordmark" href="./index.html">
        <span><span class="c-blue">C</span><span class="c-red">y</span><span class="c-yellow">b</span><span class="c-blue">e</span><span class="c-green">r</span></span>
        <span class="c-skills">Skills</span>
      </a>
      <a class="gs-stat-pill hide-xs" href="https://chinmaydhok.com/" title="Back to Chinmay Dhok Portfolio" style="text-decoration:none;font-size:12.5px;font-weight:600;">
        ← Portfolio
      </a>
    </div>

    <button class="gs-search-pill" onclick="openGlossaryModal()" type="button">
      <span>What do you want to learn today?</span>
      <span class="material-symbols-outlined" style="font-size:20px">search</span>
    </button>

    <div class="gs-header-right">
      <div class="gs-stat-pill" title="Experience points earned from labs, courses & checkpoints">
        <span class="material-symbols-outlined" style="font-size:18px;color:#f9ab00;font-variation-settings:'FILL' 1">star</span>
        <span id="hdr-xp-val">0</span>
      </div>

      <div class="gs-stat-pill hide-xs" title="Active study days this week">
        <span class="material-symbols-outlined" style="font-size:18px;color:#ea4335;font-variation-settings:'FILL' 1">local_fire_department</span>
        <span id="hdr-streak-val">0</span>
      </div>

      <div class="gs-timer-chip hide-xs" title="Focus sprint timer">
        <span class="material-symbols-outlined" style="font-size:16px;color:var(--g-green)">timer</span>
        <span id="study-timer-txt" class="gs-timer-digits">45:00</span>
        <button class="gs-icon-btn" id="study-timer-btn" onclick="toggleStudyTimer()" title="Start/Pause">
          <span class="material-symbols-outlined" style="font-size:17px">play_arrow</span>
        </button>
        <button class="gs-icon-btn" onclick="cycleTimerPreset()" title="Switch 25m / 45m / 60m">
          <span class="material-symbols-outlined" style="font-size:15px">refresh</span>
        </button>
      </div>

      <!-- Explicit Labeled Light / Dark Toggle -->
      <div class="theme-seg-toggle" role="group" aria-label="Color theme toggle">
        <button id="seg-light" class="theme-seg-opt ${curTheme === "light" ? "active" : ""}" onclick="setThemeMode('light')" type="button">
          <span class="material-symbols-outlined" style="font-size:15px">light_mode</span>
          <span class="hide-xs">Light</span>
        </button>
        <button id="seg-dark" class="theme-seg-opt ${curTheme === "dark" ? "active" : ""}" onclick="setThemeMode('dark')" type="button">
          <span class="material-symbols-outlined" style="font-size:15px">dark_mode</span>
          <span class="hide-xs">Dark</span>
        </button>
      </div>
    </div>
  `;
  document.body.insertAdjacentElement("afterbegin", header);

  // 2. Wrap page content inside Slim 84px Material 3 Navigation Rail (.gs-layout)
  const appShell = document.querySelector(".app-shell") || document.querySelector("main");
  if (appShell && !document.querySelector(".gs-layout")) {
    const layout = document.createElement("div");
    layout.className = "gs-layout";

    const isHub = currentPageId === "hub";
    const isCourse = currentPageId.startsWith("course-");
    const isPath = !isHub && !isCourse;

    const rail = document.createElement("nav");
    rail.className = "gs-nav-rail";
    rail.setAttribute("aria-label", "Primary navigation");
    rail.innerHTML = `
      <button class="gs-rail-fab" onclick="openGlossaryModal()" title="Search Glossary & Concepts" type="button">
        <span class="material-symbols-outlined">search</span>
      </button>

      <a class="gs-rail-item ${isHub ? "active" : ""}" href="./index.html">
        <span class="gs-rail-pill"><span class="material-symbols-outlined">grid_view</span></span>
        <span>Dashboard</span>
      </a>

      <a class="gs-rail-item ${isPath ? "active" : ""}" href="./index.html#catalog-section" onclick="if(window.switchDashTab)switchDashTab('path')">
        <span class="gs-rail-pill"><span class="material-symbols-outlined">route</span></span>
        <span>12-Wk Path</span>
      </a>

      <a class="gs-rail-item ${isCourse ? "active" : ""}" href="./course-1-cloud-security-principles.html">
        <span class="gs-rail-pill"><span class="material-symbols-outlined">cloud_done</span></span>
        <span>Cloud C1–C4</span>
      </a>

      <button class="gs-rail-item" onclick="openPromptModal()" type="button">
        <span class="gs-rail-pill"><span class="material-symbols-outlined">auto_awesome</span></span>
        <span>AI Prompts</span>
      </button>

      <button class="gs-rail-item hide-rail-sm" onclick="openGlossaryModal()" type="button">
        <span class="gs-rail-pill"><span class="material-symbols-outlined">menu_book</span></span>
        <span>Glossary</span>
      </button>

      <a class="gs-rail-item" href="https://chinmaydhok.com/" style="margin-top:auto;">
        <span class="gs-rail-pill"><span class="material-symbols-outlined">arrow_back</span></span>
        <span>Portfolio</span>
      </a>

      <a class="gs-rail-item hide-rail-sm" href="https://github.com/chinmay-dhok/learning" target="_blank" rel="noopener noreferrer">
        <span class="gs-rail-pill"><span class="material-symbols-outlined">code</span></span>
        <span>GitHub</span>
      </a>
    `;

    appShell.parentNode.insertBefore(layout, appShell);
    layout.appendChild(rail);
    layout.appendChild(appShell);
  }
}

/* ---------- Screenshot 3 Deep Navy Lab Header & Contents Dropdown ---------- */
function upgradeModuleHero(currentPageId) {
  const hero = document.querySelector(".module-hero");
  if (!hero) return;
  const page = window.ACADEMY_PAGES.find(p => p.id === currentPageId) || window.ACADEMY_PAGES[1];

  // Insert Breadcrumb + Floating-Label "Contents" Module Selector above Hero
  const topNav = document.createElement("div");
  topNav.className = "gs-lab-topbar";
  const optionsHtml = window.ACADEMY_PAGES.slice(1).map(p =>
    `<option value="${p.href}" ${p.id === currentPageId ? "selected" : ""}>${p.num} · ${p.title} (${p.pace.split("·")[0].trim()})</option>`
  ).join("");

  topNav.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted);">
      <a href="./index.html" style="color:var(--muted);display:inline-flex;align-items:center;"><span class="material-symbols-outlined" style="font-size:18px">home</span></a>
      <span class="material-symbols-outlined" style="font-size:16px">chevron_right</span>
      <a href="./index.html" style="color:var(--muted);font-weight:500;">${page.group}</a>
      <span class="material-symbols-outlined" style="font-size:16px">chevron_right</span>
      <span style="color:var(--text);font-weight:600;">${page.title}</span>
    </div>

    <div class="gs-contents-pill">
      <label for="gs-module-jumper">Contents</label>
      <select id="gs-module-jumper" onchange="if(this.value)window.location.href=this.value">
        ${optionsHtml}
      </select>
    </div>
  `;
  hero.insertAdjacentElement("beforebegin", topNav);

  // Add Mint-Sage Start/Complete Button + Progress Line inside Deep Navy Hero
  if (!hero.querySelector(".gs-hero-action-bar")) {
    const bar = document.createElement("div");
    bar.className = "gs-hero-action-bar";
    bar.innerHTML = `
      <button id="hero-mint-btn" class="action-btn mint" onclick="toggleModuleComplete('${currentPageId}')" type="button">
        <span class="material-symbols-outlined" style="font-size:19px">play_arrow</span>
        <span>Start Activity (+${page.xp} XP)</span>
      </button>
      <div class="gs-hero-progress-line">
        <div id="hero-mint-fill" class="gs-hero-progress-fill"></div>
      </div>
    `;
    hero.appendChild(bar);
  }

  // Add Soft Sparkle AI Support Notice underneath Hero (Screenshot 3!)
  const notice = document.createElement("div");
  notice.className = "gs-ai-notice";
  notice.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;">
      <span class="material-symbols-outlined" style="color:var(--g-blue);font-variation-settings:'FILL' 1">auto_awesome</span>
      <span>This module includes interactive simulators and active AI prompts (<code>/plan</code> &amp; <code>/grill-me</code>) to accelerate hands-on mastery.</span>
    </div>
    <button class="action-btn" style="height:30px;padding:0 12px;font-size:12px;" onclick="openPromptModal()" type="button">Open Prompts</button>
  `;
  hero.insertAdjacentElement("afterend", notice);
}

function renderFooterNav(currentPageId) {
  const footer = document.getElementById("module-footer-nav");
  if (!footer || currentPageId === "hub") return;

  const idx = window.ACADEMY_PAGES.findIndex(p => p.id === currentPageId);
  const prev = idx > 1 ? window.ACADEMY_PAGES[idx - 1] : window.ACADEMY_PAGES[0];
  const next = idx < window.ACADEMY_PAGES.length - 1 ? window.ACADEMY_PAGES[idx + 1] : null;
  const done = getCompletedPages().has(currentPageId);

  footer.innerHTML = `
    <a class="action-btn primary" href="${prev.href}">
      <span class="material-symbols-outlined" style="font-size:18px">chevron_left</span> Previous
    </a>
    <button class="action-btn ${done ? "success" : ""}" onclick="toggleModuleComplete('${currentPageId}')" type="button">
      <span class="material-symbols-outlined" style="font-size:18px">${done ? "check_circle" : "task_alt"}</span>
      <span>${done ? "Completed (+" + window.ACADEMY_PAGES[idx].xp + " XP)" : "Mark module complete"}</span>
    </button>
    ${next
      ? `<a class="action-btn primary" onclick="markDoneBeforeNav('${currentPageId}')" href="${next.href}">Next: ${next.num} <span class="material-symbols-outlined" style="font-size:18px">chevron_right</span></a>`
      : `<a class="action-btn primary" onclick="markDoneBeforeNav('${currentPageId}')" href="./index.html">Finish &amp; Claim Badges <span class="material-symbols-outlined" style="font-size:18px">emoji_events</span></a>`
    }
  `;
}

window.toggleModuleComplete = function (pageId) {
  const done = getCompletedPages();
  const page = window.ACADEMY_PAGES.find(p => p.id === pageId);
  if (done.has(pageId)) done.delete(pageId);
  else {
    done.add(pageId);
    if (page && getStudyMinutes() < 20) addStudyMinutes(Math.round(page.hours * 60));
  }
  saveCompletedPages(done);
  renderFooterNav(window.CURRENT_PAGE_ID);
  updateProgressUI();
};

window.markDoneBeforeNav = function (pageId) {
  const done = getCompletedPages();
  done.add(pageId);
  saveCompletedPages(done);
};

window.claimSkillBadge = function (badgeId) {
  const claimed = getClaimedBadges();
  claimed.add(badgeId);
  localStorage.setItem(KEYS.claimed, JSON.stringify([...claimed]));
  markTodayActive();
  updateProgressUI();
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
      localStorage.setItem(KEYS.checks, JSON.stringify(latest));
      cb.closest(".check-row")?.classList.toggle("checked", cb.checked);
      markTodayActive();

      const allTicked = [...boxes].length > 0 && [...boxes].every(b => b.checked);
      if (allTicked) {
        const done = getCompletedPages();
        done.add(pageId);
        saveCompletedPages(done);
        renderFooterNav(window.CURRENT_PAGE_ID);
      }
      updateProgressUI();
    });
  });
}

function updateProgressUI() {
  const done = getCompletedPages();
  const activeDays = getActiveWeekdays();
  const claimed = getClaimedBadges();

  // Header XP & Streak
  const xpEl = document.getElementById("hdr-xp-val");
  if (xpEl) xpEl.textContent = calcTotalXP().toLocaleString();
  const strEl = document.getElementById("hdr-streak-val");
  if (strEl) strEl.textContent = String(activeDays.size);

  // Module Hero Mint Button & Progress Bar
  if (window.CURRENT_PAGE_ID && window.CURRENT_PAGE_ID !== "hub") {
    const boxes = [...document.querySelectorAll(".mastery-cb")];
    const checkedCount = boxes.filter(b => b.checked).length;
    const isDone = done.has(window.CURRENT_PAGE_ID);
    const pct = isDone ? 100 : (boxes.length ? Math.max(12, Math.round((checkedCount / boxes.length) * 100)) : 18);

    const fill = document.getElementById("hero-mint-fill");
    if (fill) fill.style.width = `${pct}%`;

    const btn = document.getElementById("hero-mint-btn");
    const page = window.ACADEMY_PAGES.find(p => p.id === window.CURRENT_PAGE_ID);
    if (btn && page) {
      btn.innerHTML = isDone
        ? `<span class="material-symbols-outlined" style="font-size:19px">check_circle</span><span>Completed (+${page.xp} XP)</span>`
        : `<span class="material-symbols-outlined" style="font-size:19px">play_arrow</span><span>${checkedCount > 0 ? "In Progress" : "Start Activity"} (+${page.xp} XP)</span>`;
    }
  }

  // Dashboard UI updates (if on index.html)
  if (typeof window.renderDashboardState === "function") {
    window.renderDashboardState(done, activeDays, claimed);
  }
}

/* ---------- YouTube & Utilities ---------- */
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

/* ---------- Focus Timer ---------- */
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
    if (btn) btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:17px">play_arrow</span>`;
  } else {
    markTodayActive();
    updateProgressUI();
    if (btn) btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:17px">pause</span>`;
    timerHandle = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0 && secondsLeft % 60 === 0) addStudyMinutes(1);
      if (secondsLeft <= 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        addStudyMinutes(1);
        secondsLeft = TIMER_PRESETS[presetIdx] * 60;
        if (btn) btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:17px">play_arrow</span>`;
        alert("Study sprint complete! +45 mins logged. Run /grill-me to test your recall.");
      }
      renderTimerDigits();
    }, 1000);
  }
};

window.cycleTimerPreset = function () {
  if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  presetIdx = (presetIdx + 1) % TIMER_PRESETS.length;
  secondsLeft = TIMER_PRESETS[presetIdx] * 60;
  renderTimerDigits();
};

/* ---------- Searchable Catalog + Glossary Modal & Prompt Modal ---------- */
function injectModals() {
  if (document.getElementById("glossary-modal")) return;
  const modals = document.createElement("div");
  modals.innerHTML = `
    <div id="glossary-modal" class="modal-backdrop" onclick="if(event.target===this)closeGlossaryModal()">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 style="font-size:19px;font-weight:700;">Search Courses, Labs &amp; Security Glossary</h3>
            <p style="font-size:13px;color:var(--muted);">Jump to any module or search 20+ engineering, cloud, cryptographic, and SecOps concepts</p>
          </div>
          <button class="action-btn ghost" onclick="closeGlossaryModal()" type="button">Close</button>
        </div>
        <div style="padding:14px 24px;border-bottom:1px solid var(--border-subtle);background:var(--bg);">
          <input
            id="glossary-search-input"
            type="text"
            placeholder="Type a topic (e.g., Terraform, YARA-L, KMS, SAIF, IDOR, SAST, SOC 2, Forensics)..."
            oninput="filterGlossary(this.value)"
            class="sim-input"
            style="width:100%;font-family:'Inter',sans-serif;background:var(--surface);"
          />
        </div>
        <div id="glossary-list" class="modal-body"></div>
      </div>
    </div>

    <div id="prompt-modal" class="modal-backdrop" onclick="if(event.target===this)closePromptModal()">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 style="font-size:19px;font-weight:700;">Active-Learning AI Prompt Library</h3>
            <p style="font-size:13px;color:var(--muted);">Copy-paste Socratic, <code>/plan</code>, <code>/grill-me</code>, and compliance prompts</p>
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

  const matchedPages = needle
    ? window.ACADEMY_PAGES.slice(1).filter(p =>
        p.title.toLowerCase().includes(needle) || p.desc.toLowerCase().includes(needle)
      )
    : [];

  const matchedTerms = window.CYBER_GLOSSARY.filter(item =>
    !needle ||
    item.term.toLowerCase().includes(needle) ||
    item.cat.toLowerCase().includes(needle) ||
    item.analogy.toLowerCase().includes(needle) ||
    item.def.toLowerCase().includes(needle)
  );

  let html = "";
  if (matchedPages.length) {
    html += `<div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--g-blue);margin-bottom:8px;">Matching Courses &amp; Labs</div>`;
    html += matchedPages.map(p => `
      <a href="${p.href}" class="pdf-vault-item" style="margin-bottom:8px;background:var(--bg);">
        <div><strong>${p.num} · ${p.title}</strong><div style="font-size:12.5px;color:var(--muted);">${p.pace} — ${p.desc}</div></div>
        <span class="sky-arrow-btn" style="width:32px;height:32px;"><span class="material-symbols-outlined" style="font-size:18px">arrow_forward</span></span>
      </a>
    `).join("");
    html += `<div style="height:12px;"></div>`;
  }

  html += `<div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">Security &amp; Cloud Concepts (${matchedTerms.length})</div>`;
  html += matchedTerms.map(it => `
    <div style="padding:13px 0;border-bottom:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <strong style="font-size:14.5px;color:var(--text);">${it.term}</strong>
        <span class="badge badge-cyan">${it.cat}</span>
      </div>
      <div style="font-size:12.5px;color:var(--g-blue);font-weight:600;margin-bottom:4px;">Mental model: ${it.analogy}</div>
      <p style="font-size:13.5px;color:var(--text-secondary);margin:0;">${it.def}</p>
    </div>
  `).join("");

  list.innerHTML = html;
};

window.openPromptModal = function () {
  const modal = document.getElementById("prompt-modal");
  const list = document.getElementById("prompt-vault-list");
  modal.classList.add("open");
  list.innerHTML = window.PROMPT_VAULT.map((p, idx) => `
    <div class="card" style="margin-bottom:14px;padding:18px 20px;background:var(--bg);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
        <span class="badge badge-purple">${p.tag}</span>
        <button class="action-btn" style="height:30px;padding:0 12px;font-size:12px;" onclick="copyRawText(window.PROMPT_VAULT[${idx}].prompt, this)" type="button">Copy prompt</button>
      </div>
      <h4 style="font-size:15px;margin-bottom:4px;">${p.title}</h4>
      <p style="font-size:13px;color:var(--muted);margin-bottom:10px;">${p.desc}</p>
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
  if (e.key === "Escape") { closeGlossaryModal(); closePromptModal(); }
});
