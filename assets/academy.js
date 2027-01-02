function setSafeHtml(el, html) {
  if (!el) return;
  const ALLOWED_TAGS = new Set([
    "a", "button", "code", "div", "h2", "h3", "h4", "iframe",
    "input", "label", "option", "p", "pre", "section", "select", "span", "strong",
  ]);
  const isSafeUrl = (raw) => {
    const v = String(raw || "").trim();
    if (!v) return true;
    const low = v.toLowerCase();
    if (low.startsWith("javascript:") || low.startsWith("data:") || low.startsWith("vbscript:") || low.startsWith("//")) return false;
    return v.startsWith("/") || v.startsWith("./") || v.startsWith("../") || v.startsWith("#") || low.startsWith("https://") || low.startsWith("mailto:");
  };
  const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
  if (!doc.body) return;
  doc.body.querySelectorAll("*").forEach((n) => {
    const tag = n.tagName.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) {
      n.remove();
      return;
    }
    if (tag === "iframe") {
      const src = String(n.getAttribute("src") || "");
      if (!src.startsWith("https://www.youtube-nocookie.com/embed/")) {
        n.remove();
        return;
      }
    }
    for (const attr of [...n.attributes]) {
      const name = attr.name.toLowerCase();
      if (name.startsWith("on")) {
        n.removeAttribute(attr.name);
      } else if ((name === "href" || name === "src" || name === "action") && !isSafeUrl(attr.value)) {
        n.removeAttribute(attr.name);
      }
    }
  });
  el.replaceChildren(...Array.from(doc.body.childNodes));
}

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
    logo: "github",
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
    logo: "python",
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
    logo: "googleCloud",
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
    logo: "owasp",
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
    logo: "github",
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
    logo: "compliance",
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
    logo: "terraform",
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
    logo: "docker",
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
    logo: "googleCloud",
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
    logo: "gemini",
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
    logo: "microsoft",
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
    logo: "cloudflare",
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
    id: "awareness-24-lab",
    num: "24-LAB",
    kind: "Interactive Lab",
    logo: "owasp",
    title: "Cyber Awareness & Incident Lab",
    pace: "24 practitioner scenarios · 6 videos · 4 playbooks",
    desc: "Evidence-backed incident lab with live email headers, OAuth scopes, ClickFix/APK payloads, curated video briefings & downloadable Markdown runbooks.",
    href: "./awareness/"
  },
  {
    id: "isc2-9cert-studio",
    num: "9-CERT",
    kind: "Studio",
    logo: "isc2",
    title: "ISC2 9-Certification Study Studio",
    pace: "56 domains · 137 Qs · 134 cards · 5 labs",
    desc: "Original interactive exam studio for CC, SSCP, CISSP, CCSP, CGRC, CSSLP, ISSAP, ISSEP & ISSMP with conic domain rings, timed mocks, 3D flashcards & 30 cheat sheets.",
    href: "./isc2/"
  },
  {
    id: "dataskills-medallion",
    num: "DE",
    kind: "Track",
    logo: "spark",
    title: "DataSkills: Risk & Claims Medallion DE",
    pace: "10 modules · API, PySpark & SQL",
    desc: "Companion Data Engineering track with live API simulator, insurance risk math sliders, Bronze→Silver→Gold bug inspector, quizzes & GCP↔Databricks Rosetta Stone.",
    href: "./data-engineering/"
  },
  {
    id: "benefits-claimed",
    num: "₹0",
    kind: "Perks",
    logo: "googleCloud",
    title: "Free Developer & Security Perks Hub",
    pace: "12 verified programs · ₹0.00 / mo",
    desc: "Claim free GCP/Cloudflare Zero Trust tiers, Google Developer Program, ISC2 Candidate Year 1 + Volunteer badge, Microsoft Applied Skills, PortSwigger & CISA labs.",
    href: "./benefits.html"
  }
];

window.SKILL_BADGES = [
  { id: "b_foundations", title: "Phase 0 Foundations", req: ["phase-0a", "phase-0b", "phase-0c"], bg: "#fef0c7", color: "#b06000", icon: "terminal" },
  { id: "b_appcode", title: "AppSec & SDLC Specialist", req: ["track-1", "track-2"], bg: "#e8f0fe", color: "#0b57d0", icon: "security" },
  { id: "b_grccloud", title: "GRC & IaC Architect", req: ["track-3", "track-4"], bg: "#f3e8fd", color: "#7627bb", icon: "policy" },
  { id: "b_cloudcert", title: "Cloud SecOps Master (C1–C4)", req: ["course-1", "course-2", "course-3", "course-4"], bg: "#e6f4ea", color: "#146c2e", icon: "cloud_done" },
  { id: "b_capstone", title: "Capstone & Studio Finisher", req: ["capstone", "dataskills-track"], bg: "#fce8e6", color: "#c5221f", icon: "emoji_events" }
];

window.isBadgeReqDone = function (reqId, doneSet) {
  if (reqId === "dataskills-track") {
    try {
      const read = JSON.parse(localStorage.getItem("dataskills_read_v1") || "[]");
      return Array.isArray(read) && read.length >= 10;
    } catch { return false; }
  }
  return doneSet.has(reqId);
};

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
  const unified = window.CS_CLOUD?.readUnifiedTheme?.();
  const saved = unified || localStorage.getItem(KEYS.theme) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
}
applySavedTheme();

window.setThemeMode = function (mode) {
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem(KEYS.theme, mode);
  window.CS_CLOUD?.writeUnifiedTheme?.(mode);
  document.getElementById("seg-light")?.classList.toggle("active", mode === "light");
  document.getElementById("seg-dark")?.classList.toggle("active", mode === "dark");
};

let csToastTimer = null;
window.showCsToast = function (msg) {
  let t = document.getElementById("cs-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "cs-toast";
    t.className = "cs-toast";
    t.setAttribute("role", "status");
    t.setAttribute("aria-live", "polite");
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("is-show");
  clearTimeout(csToastTimer);
  csToastTimer = setTimeout(() => t.classList.remove("is-show"), 3200);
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
    mountLessonFlowWorkbench(currentPageId);
    organizeLessonStudio(currentPageId);
  }
  renderFooterNav(currentPageId);
  injectModals();
  initChecklists(currentPageId);
  updateProgressUI();
  renderTimerDigits();
  window.CS_PORTAL_UX?.enhanceHeaders?.();
};

function mountLessonFlowWorkbench(currentPageId) {
  if (!window.CS_FLOW_ENGINE || !window.CS_FLOW_CATALOG || !window.CS_FLOW_CATALOG[currentPageId]) return;
  if (document.getElementById("cs-lesson-workbench-host")) return;
  const anchor = document.querySelector(".module-hero");
  if (!anchor) return;
  const host = document.createElement("div");
  host.id = "cs-lesson-workbench-host";
  anchor.insertAdjacentElement("afterend", host);
  window.CS_FLOW_ENGINE.mountById(host, currentPageId);
}

function organizeLessonStudio(currentPageId) {
  if (document.getElementById("ls-studio-tabs")) return;
  const main = document.getElementById("main-content");
  const hero = main?.querySelector(".module-hero");
  if (!main || !hero) return;

  const wbHost = document.getElementById("cs-lesson-workbench-host");
  const footerNav = document.getElementById("module-footer-nav");

  // Collect direct content nodes inside <main> after .module-hero (excluding workbench & footer)
  const nodes = [];
  let cur = hero.nextElementSibling;
  while (cur) {
    const next = cur.nextElementSibling;
    if (cur !== wbHost && cur !== footerNav && cur.id !== "ls-studio-tabs" && cur.id !== "ls-studio-panes") {
      nodes.push(cur);
    }
    cur = next;
  }
  if (!nodes.length) return;

  const buckets = { flow: [], concepts: [], lab: [], check: [] };
  if (wbHost) buckets.flow.push(wbHost);

  nodes.forEach((node) => {
    if (node.querySelector(".checklist-card") || node.classList.contains("checklist-card")) {
      buckets.check.push(node);
      return;
    }
    if (node.classList.contains("time-budget-card")) {
      const det = document.createElement("details");
      det.className = "ls-schedule-details";
      const sum = document.createElement("summary");
      sum.className = "ls-schedule-summary";
      const sumTxt = document.createElement("span");
      sumTxt.textContent = "Study Schedule & Time Breakdown";
      const sumHint = document.createElement("span");
      sumHint.className = "ls-schedule-hint";
      sumHint.textContent = "Expand ▾";
      sum.append(sumTxt, sumHint);
      det.append(sum, node);
      buckets.concepts.push(det);
      return;
    }
    if (node.classList.contains("analogy-box")) {
      buckets.concepts.push(node);
      return;
    }
    const titleTxt = (node.querySelector(".section-title")?.textContent || "").toLowerCase();
    const hasVideo = Boolean(node.querySelector(".video-grid"));
    const hasRepo = Boolean(node.querySelector(".repo-grid"));
    const isHandsOnLab =
      hasVideo ||
      hasRepo ||
      /\b(antigravity|hands-on lab|mock interview|starter code|authorized labs|lab loop)\b/i.test(titleTxt);

    if (isHandsOnLab) buckets.lab.push(node);
    else buckets.concepts.push(node);
  });

  // Add subtle AI Prompts action bar inside the Hands-On Lab stage
  const aiRow = document.createElement("div");
  aiRow.className = "ls-ai-quiet-bar";
  const aiText = document.createElement("span");
  aiText.textContent = "Practice with Socratic /plan and /grill-me prompts while building this lab.";
  const aiBtn = document.createElement("button");
  aiBtn.type = "button";
  aiBtn.className = "action-btn gs-btn-compact";
  aiBtn.setAttribute("data-cs-action", "open-prompts");
  aiBtn.textContent = "Open AI Prompts";
  aiRow.append(aiText, aiBtn);
  buckets.lab.push(aiRow);

  const stages = [
    { id: "flow", num: "1", label: "Interactive Flow", next: "concepts", nextLabel: "Continue to 2. Concepts & Deep Dive →" },
    { id: "concepts", num: "2", label: "Concepts", next: "lab", nextLabel: "Continue to 3. Videos & Hands-On Lab →" },
    { id: "lab", num: "3", label: "Videos & Lab", next: "check", nextLabel: "Continue to 4. Mastery Check →" },
    { id: "check", num: "4", label: "Mastery Check", next: null, nextLabel: null },
  ].filter((s) => s.id === "check" || buckets[s.id].length > 0);

  const tabBar = document.createElement("nav");
  tabBar.id = "ls-studio-tabs";
  tabBar.className = "ls-studio-tabs";
  tabBar.setAttribute("role", "tablist");
  tabBar.setAttribute("aria-label", "Lesson learning stages");

  const panesWrap = document.createElement("div");
  panesWrap.id = "ls-studio-panes";
  panesWrap.className = "ls-studio-panes";

  const paneEls = {};
  const tabBtns = {};

  function switchStage(stageId, scrollTop = false) {
    stages.forEach((s) => {
      const on = s.id === stageId;
      if (paneEls[s.id]) paneEls[s.id].hidden = !on;
      if (tabBtns[s.id]) {
        tabBtns[s.id].classList.toggle("is-active", on);
        tabBtns[s.id].setAttribute("aria-selected", String(on));
      }
    });
    if (scrollTop) {
      tabBar.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  stages.forEach((st) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ls-stage-tab";
    btn.setAttribute("role", "tab");
    btn.setAttribute("data-ls-stage", st.id);
    const numSpan = document.createElement("span");
    numSpan.className = "ls-stage-num";
    numSpan.textContent = st.num;
    const lblSpan = document.createElement("span");
    lblSpan.textContent = st.label;
    const badgeSpan = document.createElement("span");
    badgeSpan.className = "ls-stage-meta";
    badgeSpan.id = `ls-stage-meta-${st.id}`;
    btn.append(numSpan, lblSpan, badgeSpan);
    btn.addEventListener("click", () => switchStage(st.id, false));
    tabBtns[st.id] = btn;
    tabBar.appendChild(btn);

    const pane = document.createElement("div");
    pane.className = "ls-stage-pane";
    pane.id = `ls-pane-${st.id}`;
    buckets[st.id].forEach((n) => pane.appendChild(n));

    if (st.next && paneEls) {
      const nudge = document.createElement("div");
      nudge.className = "ls-stage-nudge";
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "action-btn primary";
      nextBtn.textContent = st.nextLabel;
      nextBtn.addEventListener("click", () => switchStage(st.next, true));
      nudge.appendChild(nextBtn);
      pane.appendChild(nudge);
    }

    if (st.id === "check" && footerNav) {
      pane.appendChild(footerNav);
    }

    paneEls[st.id] = pane;
    panesWrap.appendChild(pane);
  });

  hero.insertAdjacentElement("afterend", tabBar);
  tabBar.insertAdjacentElement("afterend", panesWrap);

  // Default to Interactive Flow (or Concepts if no flow exists)
  switchStage(stages[0].id, false);
  window.switchLessonStage = switchStage;

  // Keep stage progress badges updated live
  const refreshStageBadges = () => {
    const flowMap = window.CS_FLOW_ENGINE?.readProgressMap?.() || {};
    const visited = Array.isArray(flowMap[currentPageId]) ? flowMap[currentPageId].length : 0;
    const totalFlow = window.CS_FLOW_SUMMARIES?.[currentPageId]?.steps?.length || 0;
    const fMeta = document.getElementById("ls-stage-meta-flow");
    if (fMeta && totalFlow) fMeta.textContent = visited >= totalFlow ? "✓" : `${visited}/${totalFlow}`;

    const boxes = [...document.querySelectorAll(".mastery-cb")];
    const doneBox = boxes.filter((b) => b.checked).length;
    const cMeta = document.getElementById("ls-stage-meta-check");
    if (cMeta && boxes.length) cMeta.textContent = doneBox >= boxes.length ? "✓" : `${doneBox}/${boxes.length}`;
  };
  window.addEventListener("cs-flow-progress", refreshStageBadges);
  document.addEventListener("change", (e) => {
    if (e.target instanceof Element && e.target.classList.contains("mastery-cb")) refreshStageBadges();
  });
  setTimeout(refreshStageBadges, 60);
}

function buildSkillsShell(currentPageId) {
  if (document.getElementById("gs-global-header")) return;
  const curTheme = document.documentElement.getAttribute("data-theme") || "light";

  // 1. Global Header (with 4-Color Wordmark, Search Pill, XP Star, Streak, Timer & Light/Dark Toggle!)
  const header = document.createElement("header");
  header.id = "gs-global-header";
  header.className = "gs-header";
  setSafeHtml(header, `
    <div class="gs-header-left">
      <a class="gs-wordmark" href="./index.html">
        <span><span class="c-blue">C</span><span class="c-red">y</span><span class="c-yellow">b</span><span class="c-blue">e</span><span class="c-green">r</span></span>
        <span class="c-skills">Skills</span>
      </a>
    </div>

    <button class="gs-search-pill" data-cs-action="open-glossary" type="button">
      <span>Search modules, labs &amp; glossary…</span>
      <span class="material-symbols-outlined gs-ico-20" aria-hidden="true">search</span>
    </button>

    <div class="gs-header-right">
      <div class="gs-stat-pill gs-stat-merged" title="XP earned & active study days this week">
        <span class="material-symbols-outlined gs-ico-star" aria-hidden="true">star</span>
        <span id="hdr-xp-val">0</span>
        <span class="gs-stat-sep hide-xs" aria-hidden="true">·</span>
        <span class="material-symbols-outlined gs-ico-fire hide-xs" aria-hidden="true">local_fire_department</span>
        <span id="hdr-streak-val" class="hide-xs">0</span>
      </div>

      ${currentPageId !== "hub" ? `
      <div class="gs-timer-chip hide-xs" title="Focus sprint timer">
        <span class="material-symbols-outlined gs-ico-timer" aria-hidden="true">timer</span>
        <span id="study-timer-txt" class="gs-timer-digits">45:00</span>
        <button class="gs-icon-btn" id="study-timer-btn" data-cs-action="toggle-timer" title="Start/Pause" type="button">
          <span class="material-symbols-outlined gs-ico-17" aria-hidden="true">play_arrow</span>
        </button>
        <button class="gs-icon-btn" data-cs-action="cycle-timer" title="Switch 25m / 45m / 60m" type="button">
          <span class="material-symbols-outlined gs-ico-15" aria-hidden="true">refresh</span>
        </button>
      </div>` : ""}

      <!-- Explicit Labeled Light / Dark Toggle -->
      <div class="theme-seg-toggle" role="group" aria-label="Color theme toggle">
        <button id="seg-light" class="theme-seg-opt ${curTheme === "light" ? "active" : ""}" data-cs-theme="light" type="button" aria-label="Light theme">
          <span class="material-symbols-outlined gs-ico-15" aria-hidden="true">light_mode</span>
        </button>
        <button id="seg-dark" class="theme-seg-opt ${curTheme === "dark" ? "active" : ""}" data-cs-theme="dark" type="button" aria-label="Dark theme">
          <span class="material-symbols-outlined gs-ico-15" aria-hidden="true">dark_mode</span>
        </button>
      </div>
    </div>
  `);
  document.body.insertAdjacentElement("afterbegin", header);

  // 2. Wrap page content inside Slim 84px Material 3 Navigation Rail (.gs-layout)
  const appShell = document.querySelector(".app-shell") || document.querySelector("main");
  if (appShell && !document.querySelector(".gs-layout")) {
    const layout = document.createElement("div");
    layout.className = "gs-layout";

    const isHub = currentPageId === "hub";

    const rail = document.createElement("nav");
    rail.className = "gs-nav-rail";
    rail.setAttribute("aria-label", "Primary navigation");
    const SVG_NS = "http://www.w3.org/2000/svg";
    const RAIL_ICONS = {
      home: ["M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"],
      shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z", "m9 12 2 2 4-4"],
      award: ["M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z", "M8.2 13.9 7 22l5-3 5 3-1.2-8.1"],
      database: ["M12 3c-4.97 0-9 1.34-9 3v12c0 1.66 4.03 3 9 3s9-1.34 9-3V6c0-1.66-4.03-3-9-3Z", "M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"],
      user: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"],
      gift: ["M20 12v10H4V12", "M2 7h20v5H2z", "M12 22V7", "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7Z", "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7Z"]
    };
    const makeRailSvg = (iconKey) => {
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("width", "19");
      svg.setAttribute("height", "19");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.9");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      (RAIL_ICONS[iconKey] || RAIL_ICONS.home).forEach((d) => {
        const p = document.createElementNS(SVG_NS, "path");
        p.setAttribute("d", d);
        svg.appendChild(p);
      });
      return svg;
    };
    [
      { label: "Home", href: "./index.html", icon: "home", active: isHub, desktopOnly: false },
      { label: "Incident", href: "./awareness/", icon: "shield", active: false, desktopOnly: false },
      { label: "ISC2", href: "./isc2/", icon: "award", active: false, desktopOnly: false },
      { label: "Data DE", href: "./data-engineering/", icon: "database", active: false, desktopOnly: false },
      { label: "My Track", href: "./account.html", icon: "user", active: false, desktopOnly: false },
      { label: "Perks", href: "./benefits.html", icon: "gift", active: false, desktopOnly: true }
    ].forEach((item) => {
      const a = document.createElement("a");
      a.className = `gs-rail-item${item.active ? " active" : ""}${item.desktopOnly ? " gs-rail-desktop-only" : ""}`;
      a.href = item.href;
      if (item.active) a.setAttribute("aria-current", "page");
      const pill = document.createElement("span");
      pill.className = "gs-rail-pill";
      pill.appendChild(makeRailSvg(item.icon));
      const lbl = document.createElement("span");
      lbl.textContent = item.label;
      a.append(pill, lbl);
      rail.appendChild(a);
    });

    appShell.parentNode.insertBefore(layout, appShell);
    layout.appendChild(rail);
    layout.appendChild(appShell);
  }
  const existingLearner = window.CS_CLOUD?.getLearner?.();
  if (existingLearner && typeof window.CS_CLOUD?.injectAccountPill === "function") {
    window.CS_CLOUD.injectAccountPill(existingLearner);
  }
  injectEcosystemNav();
}

function injectEcosystemNav() {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const ICON_PATHS = {
    grid: ["M4 4h4v4H4z", "M10 4h4v4h-4z", "M16 4h4v4h-4z", "M4 10h4v4H4z", "M10 10h4v4h-4z", "M16 10h4v4h-4z", "M4 16h4v4H4z", "M10 16h4v4h-4z", "M16 16h4v4h-4z"],
    globe: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z", "M2 12h20", "M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10Z"],
    cloud: ["M17.5 19H7a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8Z"],
    school: ["m2 10 10-5 10 5-10 5-10-5Z", "M6 12v5c3 3 9 3 12 0v-5"],
    pulse: ["M3 12h4l3-7 4 14 3-7h4"]
  };
  const makeIcon = (name, size = 18) => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    (ICON_PATHS[name] || ICON_PATHS.globe).forEach((d) => {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  };

  const hdrRight = document.querySelector(".gs-header-right");
  if (hdrRight && !document.getElementById("eco-switcher-wrap")) {
    const wrap = document.createElement("div");
    wrap.className = "eco-switcher-wrap";
    wrap.id = "eco-switcher-wrap";

    const btn = document.createElement("button");
    btn.id = "eco-switcher-btn";
    btn.type = "button";
    btn.className = "gs-icon-btn eco-switcher-btn";
    btn.setAttribute("aria-label", "Open ecosystem app switcher");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-haspopup", "menu");
    btn.setAttribute("aria-controls", "eco-switcher-menu");
    btn.title = "Ecosystem apps";
    const dots = document.createElementNS(SVG_NS, "svg");
    dots.setAttribute("viewBox", "0 0 24 24");
    dots.setAttribute("width", "18");
    dots.setAttribute("height", "18");
    dots.setAttribute("fill", "currentColor");
    dots.setAttribute("aria-hidden", "true");
    [[5, 5], [12, 5], [19, 5], [5, 12], [12, 12], [19, 12], [5, 19], [12, 19], [19, 19]].forEach(([cx, cy]) => {
      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", String(cx));
      c.setAttribute("cy", String(cy));
      c.setAttribute("r", "2");
      dots.appendChild(c);
    });
    btn.appendChild(dots);

    const menu = document.createElement("div");
    menu.id = "eco-switcher-menu";
    menu.className = "eco-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "Chinmay Ecosystem switcher");
    menu.hidden = true;

    const head = document.createElement("div");
    head.className = "eco-menu-head";
    const hLogo = document.createElement("img");
    hLogo.src = "./icons/logo.svg";
    hLogo.width = 18;
    hLogo.height = 18;
    hLogo.alt = "";
    head.append(hLogo, document.createTextNode("Chinmay Ecosystem"));

    const isEcoMobileOrApp = () =>
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true ||
      window.matchMedia("(max-width: 860px)").matches ||
      /ChinmayOSAndroid/i.test(navigator.userAgent);

    const grid = document.createElement("div");
    grid.className = "eco-menu-grid";
    [
      { label: "Portfolio", sub: "Public", href: "https://chinmaydhok.com/", icon: "globe", current: false, ext: true },
      { label: "Chinmay Hub", sub: "Google SSO", href: "https://hub.chinmaydhok.com/", icon: "cloud", current: false, ext: true },
      { label: "Learning", sub: "Current", href: "./index.html", icon: "school", current: true, ext: false },
      { label: "Live Status", sub: "15m Uptime", href: "https://status.chinmaydhok.com/", icon: "pulse", current: false, ext: true }
    ].forEach((it) => {
      const a = document.createElement("a");
      a.className = `eco-menu-tile${it.current ? " is-current" : ""}`;
      a.href = it.href;
      a.setAttribute("role", "menuitem");
      if (it.current) a.setAttribute("aria-current", "page");
      if (it.ext) {
        a.rel = "noopener noreferrer";
        if (!isEcoMobileOrApp()) a.target = "_blank";
      }
      const ico = document.createElement("span");
      ico.className = "eco-menu-ico";
      ico.appendChild(makeIcon(it.icon, 16));
      const title = document.createElement("strong");
      title.textContent = it.label;
      const sub = document.createElement("span");
      sub.className = "eco-menu-sub";
      sub.textContent = it.sub;
      a.append(ico, title, sub);
      grid.appendChild(a);
    });

    const quick = document.createElement("div");
    quick.className = "eco-menu-quick";
    [
      { label: "Home", href: "./index.html" },
      { label: "Incident Lab", href: "./awareness/" },
      { label: "ISC2 Studio", href: "./isc2/" },
      { label: "Data DE", href: "./data-engineering/" },
      { label: "My Track", href: "./account.html" },
      { label: "Free Perks", href: "./benefits.html" }
    ].forEach((q) => {
      const a = document.createElement("a");
      a.className = "eco-menu-chip";
      a.href = q.href;
      a.setAttribute("role", "menuitem");
      a.textContent = q.label;
      quick.appendChild(a);
    });

    menu.append(head, grid, quick);
    wrap.append(btn, menu);
    const themeToggle = hdrRight.querySelector(".theme-seg-toggle");
    if (themeToggle) hdrRight.insertBefore(wrap, themeToggle);
    else hdrRight.appendChild(wrap);

    const getMenuItems = () => Array.from(menu.querySelectorAll('[role="menuitem"]'));
    const setOpen = (open, restore = false, focusPos = "first") => {
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      if (open) {
        const items = getMenuItems();
        const target = focusPos === "last" ? items[items.length - 1] : items[0];
        if (target) window.setTimeout(() => target.focus(), 20);
      } else if (restore) {
        btn.focus();
      }
    };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(menu.hidden);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setOpen(true, false, "first");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setOpen(true, false, "last");
      }
    });
    menu.addEventListener("keydown", (e) => {
      const items = getMenuItems();
      if (!items.length) return;
      const idx = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[(idx + 1 + items.length) % items.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === "End") {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (e.key === "Tab") {
        if (e.shiftKey) {
          e.preventDefault();
          setOpen(false, true);
        } else {
          setOpen(false, false);
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false, true);
      }
    });
    document.addEventListener("click", (e) => {
      if (!menu.hidden && !wrap.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) setOpen(false, true);
    });
  }

  // Strip target="_blank" on mobile/PWA/Android (static + dynamic renders) so links open cleanly in-window
  const isMobileAppNow = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true ||
    window.matchMedia("(max-width: 860px)").matches ||
    /ChinmayOSAndroid/i.test(navigator.userAgent);
  const stripBlank = (root = document) => {
    if (!isMobileAppNow() || !root.querySelectorAll) return;
    root.querySelectorAll('a[target="_blank"]').forEach((a) => {
      a.removeAttribute("target");
      if (!a.getAttribute("rel")) a.setAttribute("rel", "noopener noreferrer");
    });
  };
  stripBlank(document);
  if ("MutationObserver" in window && document.body && !window.__csBlankObs) {
    window.__csBlankObs = true;
    new MutationObserver((records) => {
      if (!isMobileAppNow()) return;
      for (const rec of records) {
        for (const n of rec.addedNodes) {
          if (n.nodeType !== 1) continue;
          if (n.tagName === "A" && n.getAttribute("target") === "_blank") {
            n.removeAttribute("target");
            if (!n.getAttribute("rel")) n.setAttribute("rel", "noopener noreferrer");
          } else {
            stripBlank(n);
          }
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", (e) => {
      if (!isMobileAppNow()) return;
      const a = e.target && e.target.closest ? e.target.closest('a[target="_blank"]') : null;
      if (a) a.removeAttribute("target");
    }, true);
  }

  // Remove any legacy duplicate eco-dock if injected (learning already uses .gs-nav-rail)
  document.getElementById("eco-dock")?.remove();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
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

  setSafeHtml(topNav, `
    <div class="gs-crumb-bar">
      <a href="./index.html" class="gs-crumb-home" aria-label="Home"><span class="material-symbols-outlined gs-ico-18" aria-hidden="true">home</span></a>
      <span class="material-symbols-outlined gs-ico-16" aria-hidden="true">chevron_right</span>
      <a href="./index.html" class="gs-crumb-group">${page.group}</a>
      <span class="material-symbols-outlined gs-ico-16" aria-hidden="true">chevron_right</span>
      <span class="gs-crumb-cur">${page.title}</span>
    </div>

    <div class="gs-contents-pill">
      <label for="gs-module-jumper">Contents</label>
      <select id="gs-module-jumper" data-cs-jumper="true">
        ${optionsHtml}
      </select>
    </div>
  `);
  hero.insertAdjacentElement("beforebegin", topNav);

  // Add Mint-Sage Start/Complete Button + Progress Line inside Deep Navy Hero
  if (!hero.querySelector(".gs-hero-action-bar")) {
    const bar = document.createElement("div");
    bar.className = "gs-hero-action-bar";
    setSafeHtml(bar, `
      <button id="hero-mint-btn" class="action-btn mint" data-cs-toggle-page="${currentPageId}" type="button">
        <span class="material-symbols-outlined gs-ico-19" aria-hidden="true">play_arrow</span>
        <span>Start Activity (+${page.xp} XP)</span>
      </button>
      <div class="gs-hero-progress-line">
        <div id="hero-mint-fill" class="gs-hero-progress-fill"></div>
      </div>
    `);
    hero.appendChild(bar);
  }
}

function renderFooterNav(currentPageId) {
  const footer = document.getElementById("module-footer-nav");
  if (!footer || currentPageId === "hub") return;

  const idx = window.ACADEMY_PAGES.findIndex(p => p.id === currentPageId);
  const prev = idx > 1 ? window.ACADEMY_PAGES[idx - 1] : window.ACADEMY_PAGES[0];
  const next = idx < window.ACADEMY_PAGES.length - 1 ? window.ACADEMY_PAGES[idx + 1] : null;
  const done = getCompletedPages().has(currentPageId);

  setSafeHtml(footer, `
    <a class="action-btn primary" href="${prev.href}">
      <span class="material-symbols-outlined gs-ico-18" aria-hidden="true">chevron_left</span> Previous
    </a>
    <button class="action-btn ${done ? "success" : ""}" data-cs-toggle-page="${currentPageId}" type="button">
      <span class="material-symbols-outlined gs-ico-18" aria-hidden="true">${done ? "check_circle" : "task_alt"}</span>
      <span>${done ? "Completed (+" + window.ACADEMY_PAGES[idx].xp + " XP)" : "Mark module complete"}</span>
    </button>
    ${next
      ? `<a class="action-btn primary" data-cs-done-nav="${currentPageId}" href="${next.href}">Next: ${next.num} <span class="material-symbols-outlined gs-ico-18" aria-hidden="true">chevron_right</span></a>`
      : `<a class="action-btn primary" data-cs-done-nav="${currentPageId}" href="./index.html">Finish &amp; Claim Badges <span class="material-symbols-outlined gs-ico-18" aria-hidden="true">emoji_events</span></a>`
    }
  `);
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
      setSafeHtml(btn, isDone
        ? `<span class="material-symbols-outlined gs-ico-19" aria-hidden="true">check_circle</span><span>Completed (+${page.xp} XP)</span>`
        : `<span class="material-symbols-outlined gs-ico-19" aria-hidden="true">play_arrow</span><span>${checkedCount > 0 ? "In Progress" : "Start Activity"} (+${page.xp} XP)</span>`);
    }
  }

  // Dashboard UI updates (if on index.html)
  if (typeof window.renderDashboardState === "function") {
    window.renderDashboardState(done, activeDays, claimed);
  }
}

/* ---------- YouTube & Utilities ---------- */
window.playYouTube = function (videoId, posterEl) {
  const safeId = String(videoId || "").trim();
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(safeId)) return;
  const stage = posterEl.closest(".video-stage");
  if (!stage) return;
  setSafeHtml(stage, `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&rel=0"
      title="Video lesson player"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen>
    </iframe>
  `);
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
    if (btn) setSafeHtml(btn, `<span class="material-symbols-outlined gs-ico-17" aria-hidden="true">play_arrow</span>`);
  } else {
    if (btn) setSafeHtml(btn, `<span class="material-symbols-outlined gs-ico-17" aria-hidden="true">pause</span>`);
    timerHandle = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0 && secondsLeft % 60 === 0) addStudyMinutes(1);
      if (secondsLeft <= 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        addStudyMinutes(1);
        secondsLeft = TIMER_PRESETS[presetIdx] * 60;
        if (btn) setSafeHtml(btn, `<span class="material-symbols-outlined gs-ico-17" aria-hidden="true">play_arrow</span>`);
        window.showCsToast("Study sprint complete! Logged to your active streak.");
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
  setSafeHtml(modals, `
    <div id="glossary-modal" class="modal-backdrop" data-cs-backdrop="glossary">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 class="gs-modal-title">Search Courses, Labs &amp; Security Glossary</h3>
            <p class="gs-modal-sub">Jump to any module or search 20+ engineering, cloud, cryptographic, and SecOps concepts</p>
          </div>
          <button class="action-btn ghost" data-cs-action="close-glossary" type="button">Close</button>
        </div>
        <div class="gs-modal-search">
          <input
            id="glossary-search-input"
            type="text"
            placeholder="Type a topic (e.g., Terraform, YARA-L, KMS, SAIF, IDOR, SAST, SOC 2, Forensics)..."
            data-cs-glossary-input="true"
            class="sim-input gs-modal-input"
          />
        </div>
        <div id="glossary-list" class="modal-body"></div>
      </div>
    </div>

    <div id="prompt-modal" class="modal-backdrop" data-cs-backdrop="prompt">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 class="gs-modal-title">Active-Learning AI Prompt Library</h3>
            <p class="gs-modal-sub">Copy-paste Socratic, <code>/plan</code>, <code>/grill-me</code>, and compliance prompts</p>
          </div>
          <button class="action-btn ghost" data-cs-action="close-prompts" type="button">Close</button>
        </div>
        <div id="prompt-vault-list" class="modal-body"></div>
      </div>
    </div>
  `);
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
    html += `<div class="gs-glos-sec">Matching Courses &amp; Labs</div>`;
    html += matchedPages.map(p => `
      <a href="${p.href}" class="pdf-vault-item gs-glos-item">
        <div><strong>${p.num} · ${p.title}</strong><div class="gs-glos-sub">${p.pace} — ${p.desc}</div></div>
        <span class="sky-arrow-btn gs-glos-arrow"><span class="material-symbols-outlined gs-ico-18" aria-hidden="true">arrow_forward</span></span>
      </a>
    `).join("");
    html += `<div class="gs-glos-gap"></div>`;
  }

  html += `<div class="gs-glos-sec gs-glos-sec-muted">Security &amp; Cloud Concepts (${matchedTerms.length})</div>`;
  html += matchedTerms.map(it => `
    <div class="gs-glos-row">
      <div class="gs-glos-head">
        <strong class="gs-glos-term">${it.term}</strong>
        <span class="badge badge-cyan">${it.cat}</span>
      </div>
      <div class="gs-glos-analogy">Mental model: ${it.analogy}</div>
      <p class="gs-glos-def">${it.def}</p>
    </div>
  `).join("");

  setSafeHtml(list, html);
};

window.openPromptModal = function () {
  const modal = document.getElementById("prompt-modal");
  const list = document.getElementById("prompt-vault-list");
  modal.classList.add("open");
  setSafeHtml(list, window.PROMPT_VAULT.map((p, idx) => `
    <div class="card gs-prompt-card">
      <div class="gs-prompt-top">
        <span class="badge badge-purple">${p.tag}</span>
        <button class="action-btn gs-btn-compact" data-cs-copy-prompt="${idx}" type="button">Copy prompt</button>
      </div>
      <h4 class="gs-prompt-title">${p.title}</h4>
      <p class="gs-prompt-desc">${p.desc}</p>
      <div class="code-wrap gs-prompt-code">
        <pre class="code-body gs-prompt-pre">${p.prompt}</pre>
      </div>
    </div>
  `).join(""));
};

window.closePromptModal = function () {
  document.getElementById("prompt-modal").classList.remove("open");
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeGlossaryModal(); closePromptModal(); }
});

// Strict-CSP delegated event bindings for CyberSkills shell & modals
document.addEventListener("click", (e) => {
  const t = e.target;
  if (!(t instanceof Element)) return;

  const bd = t.getAttribute("data-cs-backdrop");
  if (bd === "glossary") { window.closeGlossaryModal(); return; }
  if (bd === "prompt") { window.closePromptModal(); return; }

  const actEl = t.closest("[data-cs-action]");
  if (actEl) {
    const act = actEl.getAttribute("data-cs-action");
    if (act === "open-glossary") {
      if (window.CS_PORTAL_UX?.openSearch) window.CS_PORTAL_UX.openSearch();
      else window.openGlossaryModal();
    }
    else if (act === "close-glossary") window.closeGlossaryModal();
    else if (act === "open-prompts") window.openPromptModal();
    else if (act === "close-prompts") window.closePromptModal();
    else if (act === "toggle-timer") window.toggleStudyTimer();
    else if (act === "cycle-timer") window.cycleTimerPreset();
    else if (act === "switch-path" && window.switchDashTab) {
      e.preventDefault();
      window.switchDashTab("path");
      document.getElementById("catalog-section")?.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  const themeEl = t.closest("[data-cs-theme]");
  if (themeEl) {
    window.setThemeMode(themeEl.getAttribute("data-cs-theme"));
    return;
  }

  const toggleEl = t.closest("[data-cs-toggle-page]");
  if (toggleEl) {
    window.toggleModuleComplete(toggleEl.getAttribute("data-cs-toggle-page"));
    return;
  }

  const navDoneEl = t.closest("[data-cs-done-nav]");
  if (navDoneEl) {
    window.markDoneBeforeNav(navDoneEl.getAttribute("data-cs-done-nav"));
    return;
  }

  const copyEl = t.closest("[data-cs-copy-prompt]");
  if (copyEl) {
    const idx = parseInt(copyEl.getAttribute("data-cs-copy-prompt") || "0", 10);
    if (window.PROMPT_VAULT[idx]) window.copyRawText(window.PROMPT_VAULT[idx].prompt, copyEl);
  }
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t instanceof HTMLSelectElement && t.getAttribute("data-cs-jumper") === "true" && t.value) {
    window.location.href = t.value;
  }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t instanceof HTMLInputElement && t.getAttribute("data-cs-glossary-input") === "true") {
    window.filterGlossary(t.value);
  }
});
