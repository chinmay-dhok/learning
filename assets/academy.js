/* ==========================================================================
   Cybersecurity Learning Academy — Shared Interactive Engine
   Open-Source 12-Week Curriculum (Git, Testing, Cloud, AppSec, CodeSec, GRC, CloudSec)
   ========================================================================== */

window.ACADEMY_PAGES = [
  {
    id: "hub",
    num: "00",
    group: "Start Here · Big Picture",
    title: "Roadmap Hub & Lab Setup",
    pace: "Overview · 80h Total Plan",
    hours: 2,
    href: "./index.html"
  },
  {
    id: "phase-0a",
    num: "0A",
    group: "Phase 0 · Core Foundations",
    title: "Git & GitHub Basics",
    pace: "Week 1 · 6 hrs",
    hours: 6,
    href: "./phase-0a-git-github.html"
  },
  {
    id: "phase-0b",
    num: "0B",
    group: "Phase 0 · Core Foundations",
    title: "Coding & Testing Basics",
    pace: "Week 2 · 6.5 hrs",
    hours: 6.5,
    href: "./phase-0b-coding-testing.html"
  },
  {
    id: "phase-0c",
    num: "0C",
    group: "Phase 0 · Core Foundations",
    title: "Cloud Basics (IAM & VPC)",
    pace: "Week 3 · 6.5 hrs",
    hours: 6.5,
    href: "./phase-0c-cloud-basics.html"
  },
  {
    id: "track-1",
    num: "T1",
    group: "Phases 1–4 · Security Tracks",
    title: "App Sec (OWASP & Auth)",
    pace: "Weeks 4–5 · 13 hrs",
    hours: 13,
    href: "./track-1-appsec.html"
  },
  {
    id: "track-2",
    num: "T2",
    group: "Phases 1–4 · Security Tracks",
    title: "Code Sec (Secure SDLC)",
    pace: "Weeks 6–7 · 13 hrs",
    hours: 13,
    href: "./track-2-codesec.html"
  },
  {
    id: "track-3",
    num: "T3",
    group: "Phases 1–4 · Security Tracks",
    title: "GRC & Compliance",
    pace: "Weeks 8–9 · 12 hrs",
    hours: 12,
    href: "./track-3-grc-compliance.html"
  },
  {
    id: "track-4",
    num: "T4",
    group: "Phases 1–4 · Security Tracks",
    title: "Cloud Security & IaC",
    pace: "Weeks 10–11 · 13 hrs",
    hours: 13,
    href: "./track-4-cloudsec.html"
  },
  {
    id: "capstone",
    num: "12",
    group: "Portfolio Graduation",
    title: "Capstone: Secure Notes SaaS",
    pace: "Week 12 · 10 hrs",
    hours: 10,
    href: "./week-12-capstone.html"
  }
];

window.CYBER_GLOSSARY = [
  { term: "Working Directory vs. Staging Area vs. Commit", cat: "Phase 0A · Git", analogy: "Desk → Packing Box → Sealed Shipping Crate", def: "Working directory is files you're editing right now; Staging (`git add`) puts chosen changes in the box; Commit (`git commit`) seals a permanent snapshot in Git history." },
  { term: "Pull Request (PR) & Branch Protection", cat: "Phase 0A · Git", analogy: "Building Permit Inspection Before Merging Roads", def: "A PR proposes merging your feature branch into `main`. Branch Protection forces automated tests/scanners to pass and requires ≥1 human approval—crucial evidence for SOC 2 Change Management." },
  { term: ".gitignore & Git History Persistence", cat: "Phase 0A · Secrets", analogy: "Shredding Today's Copy Doesn't Erase Yesterday's Photocopy", def: "`.gitignore` stops untracked `.env` files from ever being staged. Once a secret is committed, deleting the file in a later commit does NOT remove it from `.git` history—rotate the key immediately!" },
  { term: "GitHub Actions (CI/CD)", cat: "Phase 0A/T2 · CI", analogy: "Automated Factory Quality Robot", def: "YAML workflows in `.github/workflows/` that automatically boot a clean cloud runner on every `push` or `pull_request` to run unit tests, secret checks, SAST, and SCA." },
  { term: "HTTP Methods & Status Codes", cat: "Phase 0B · Web", analogy: "Verbs + 3-Digit Receipts", def: "`GET` reads, `POST` creates/computes, `PUT` updates, `DELETE` removes. `200` OK, `400` Bad Input, `401` Not Logged In, `403` Logged In But Forbidden, `404` Missing, `500` Server Crash." },
  { term: "Negative Security Testing", cat: "Phase 0B · Testing", analogy: "Crash-Testing Brakes Instead of Driving Only on Sunny Highways", def: "Writing automated `pytest`/`vitest` assertions proving the app safely rejects empty strings, giant payloads, negative IDs, SQL quotes, and unauthorized users." },
  { term: "Shared Responsibility Model (IaaS / PaaS / SaaS)", cat: "Phase 0C · Cloud", analogy: "Owning a Plot vs. Renting an Apartment vs. Staying in a Hotel", def: "Cloud providers always secure physical data centers ('Security OF the Cloud'). Customers ALWAYS own Data, IAM identities, and access policies ('Security IN the Cloud')." },
  { term: "VPC, Subnets & CIDR (0.0.0.0/0)", cat: "Phase 0C · Cloud", analogy: "Fenced Corporate Campus with Public Lobby & Locked Vault Room", def: "A VPC is your private virtual network. Public subnets face the internet (load balancers); private subnets hide databases. `10.0.0.0/16` is private; `0.0.0.0/0` means EVERY IP on Earth!" },
  { term: "IAM Least Privilege & Temporary Roles", cat: "Phase 0C/T4 · IAM", analogy: "Visitor Hotel Keycard That Expires in 1 Hour vs. Master Skeleton Key", def: "Grant only the exact actions on exact resources needed (never `Action: '*'`). Use short-lived Roles / Workload Identity instead of permanent static API keys." },
  { term: "CIA Triad & AAA", cat: "GCP Sec · Course 3", analogy: "Three Pillars of Data + Three Gates of Access", def: "Confidentiality (no snooping), Integrity (no tampering), Availability (stays online). AAA = Authentication (who are you?), Authorization (what can you touch?), Auditing (log everything)." },
  { term: "Trust Boundary", cat: "GCP Sec · Course 3", analogy: "Airport Security Checkpoint Between Public Terminal & Airside Gates", def: "Any architectural line where data crosses from lower trust (browser/internet) to higher trust (API backend/VPC private DB). Every trust boundary needs validation & auth!" },
  { term: "AuthN vs. AuthZ", cat: "Track 1 · AppSec", analogy: "Checking Your Passport vs. Checking Your Boarding Pass Seat", def: "Authentication (AuthN) verifies identity (bcrypt/Argon2 password, MFA, SSO). Authorization (AuthZ) checks permissions (`403 Forbidden` if User A tries reading User B's order)." },
  { term: "IDOR (Insecure Direct Object Reference)", cat: "Track 1 · OWASP #1", analogy: "Changing Locker #101 to #102 & Opening Somebody Else's Locker", def: "A Broken Access Control bug where changing `/api/orders/101` to `/api/orders/102` returns another user's private record because the backend didn't verify `order.owner_id == current_user.id`." },
  { term: "SQL Injection (SQLi)", cat: "Track 1 · OWASP", analogy: "Writing Instructions on a Check That Trick the Bank Clerk", def: "Concatenating untrusted input directly into SQL strings (`\"SELECT * FROM users WHERE name='\" + user`). Fixed permanently using Parameterized Queries / Prepared Statements." },
  { term: "XSS, CSRF & SSRF", cat: "Track 1 · OWASP", analogy: "Poisoned Web Script / Forged Browser Stamp / Tricking Server to Call Inside", def: "XSS runs attacker JS in victim browsers; CSRF tricks a logged-in browser into firing state-changing requests (`SameSite` cookies fix it); SSRF tricks your server into fetching internal URLs like cloud metadata `169.254.169.254`." },
  { term: "JWT Pitfalls (alg: none)", cat: "Track 1 · Auth", analogy: "Accepting a Self-Written VIP Wristband Without Checking the Seal", def: "JSON Web Tokens must strictly verify cryptographic signatures, algorithm allowlists (reject `alg: none`), and expiration (`exp`). Store session tokens in `HttpOnly; Secure; SameSite` cookies." },
  { term: "STRIDE Threat Modeling", cat: "Track 1 · Design", analogy: "Architect Inspecting Blueprints for Burglar Entry Points Before Laying Bricks", def: "6 threat lenses: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege." },
  { term: "SAST vs. SCA vs. DAST", cat: "Track 2 · CodeSec", analogy: "Spellchecker on Your Code vs. Recall Check on Bought Parts vs. Hiring a Locksmith", def: "SAST (Semgrep/Bandit) scans your first-party code without running it; SCA (`pip-audit`/`npm audit`/Trivy) checks open-source dependencies for CVEs; DAST (OWASP ZAP) tests a running web app from outside." },
  { term: "True Positive vs. False Positive & Reachability", cat: "Track 2 · Triage", analogy: "Real Smoke in the Kitchen vs. Burnt Toast Triggering the Alarm", def: "Scanners flag patterns blindly. A Security Engineer traces data flow: if input is hardcoded in a unit test or strictly allowlisted, it's a False Positive; if untrusted HTTP input reaches `subprocess(shell=True)`, it's a Critical True Positive." },
  { term: "Risk = Likelihood × Impact", cat: "Track 3 · GRC", analogy: "Chance of Rain × Cost of Leaving the Convertible Roof Open", def: "Core GRC formula driven by Asset value, Threat actor, and Vulnerability. Four risk treatments: Mitigate (add control), Accept (sign off), Transfer (insurance), Avoid (stop activity)." },
  { term: "Policy vs. Standard vs. Procedure vs. Evidence", cat: "Track 3 · GRC", analogy: "Company Law → Exact Measurement Rule → Step-by-Step Recipe → Timestamped Photo", def: "Policy: 'Prod requires MFA'. Standard: 'FIDO2/TOTP MFA only'. Procedure: 'How IT enables Okta MFA'. Evidence: IAM JSON export + PR approval log shown to auditors." },
  { term: "NIST CSF 2.0, SOC 2 & ISO 27001", cat: "Track 3 · Frameworks", analogy: "Blueprint (NIST) vs. SaaS CPA Attestation Report (SOC 2) vs. Global ISMS Certification (ISO)", def: "NIST CSF 2.0 has 6 functions (Govern, Identify, Protect, Detect, Respond, Recover). SOC 2 tests Trust Services Criteria over 3–12 months (Type II). ISO 27001 certifies an Information Security Management System + Annex A controls." },
  { term: "IaC Security (Terraform + Checkov / Trivy)", cat: "Track 4 · CloudSec", analogy: "Scanning Building Blueprints for Fire-Code Violations Before Pouring Concrete", def: "Infrastructure as Code defines cloud buckets, DBs, and IAM in `.tf` files. Shift-left scanners like Checkov block `0.0.0.0/0` SSH or unencrypted DBs right inside the Pull Request." },
  { term: "CSPM, Cloud Audit Logs & SIEM", cat: "Track 4 · GCP Sec C2/C4", analogy: "24/7 CCTV + Tamper-Proof Flight Black Box", def: "CSPM (e.g., GCP Security Command Center) continuously checks live cloud configs for drift. Control-plane audit logs (CloudTrail / Cloud Audit Logs) feed a SIEM to answer: Who did what, when, and from where?" },
  { term: "Ephemerality, Immutability & BCDR", cat: "GCP Sec · Course 3/4", analogy: "Disposable Sealed Containers + Fire-Drill Backup Generator", def: "Immutable servers aren't patched manually via SSH—they're replaced ('rehydrated') from clean golden images. BCDR (Business Continuity & Disaster Recovery) tests backups so ransomware or outages don't sink the business." }
];

window.PROMPT_VAULT = [
  {
    tag: "1 · SOCRATIC TUTOR MODE",
    title: "Start Any Phase 0 or Track Lesson From Scratch",
    desc: "Paste into Antigravity when starting any new week so it teaches interactively instead of dumping walls of text.",
    prompt: `Teach me [Git & GitHub / Python Pytest / Cloud IAM / OWASP IDOR & SQLi] from scratch. Explain one concept at a time in plain language using a real-world analogy, give me a tiny 5-minute hands-on exercise in my workspace, and wait for my answer before moving on.`
  },
  {
    tag: "2 · SAFE LOCAL LAB BUILDER (/plan)",
    title: "Scaffold an Intentional Vulnerable Lab Without Spoilers",
    desc: "Uses Antigravity's /plan workflow to build a local sandboxed exercise where YOU hunt the bug first.",
    prompt: `/plan Create a safe, 100% local-only lab in my workspace to practice [IDOR & SQLi / SAST false-positive triage / Terraform main.tf hardening]. Keep it minimal (under 80 lines), include intentional security bugs for me to find first, and DO NOT reveal the fixes until I inspect the code and share my findings.`
  },
  {
    tag: "3 · MOCK INTERVIEW & AUDIT (/grill-me)",
    title: "Pressure-Test Your Reasoning Like a Senior Security Engineer",
    desc: "Run this during Session 3 (Recall & Quiz) every week to build calm, clear interview communication.",
    prompt: `/grill-me Act as a Senior Security Engineer interviewing me on my [FastAPI user API tests / AWS-GCP IAM JSON policy / Semgrep triage table / SOC 2 control mapping]. Ask me 5 practical scenario questions one by one, challenge vague answers, and grade my reasoning out of 10 at the end.`
  },
  {
    tag: "4 · TECH-TO-GRC BRIDGE",
    title: "Translate Engineering Configs into SOC 2 & NIST CSF 2.0 Audit Evidence",
    desc: "Connects hands-on GitHub/Cloud configs directly to compliance frameworks (Track 3 superpower!).",
    prompt: `Here is a technical security control I configured: [GitHub branch protection requiring 1 PR approval + passing Bandit/pip-audit CI checks + least-privilege IAM role]. Map this control to NIST CSF 2.0 subcategories, SOC 2 Trust Services Criteria, and ISO 27001 Annex A, and tell me the exact timestamped evidence an external auditor would ask me to screenshot or export.`
  },
  {
    tag: "5 · DIFF & CODE REVIEW COACH",
    title: "Audit Your Own Patch Before Merging",
    desc: "Builds real AppSec & CodeSec code-review instincts after fixing any lab bug.",
    prompt: `Review my current git diff like an AppSec engineer. Did my patch completely eliminate the root vulnerability, or can an attacker bypass it with edge cases (encoding, negative IDs, race conditions, missing auth on sibling routes)? Suggest 2 negative regression tests I should add.`
  }
];

/* ---------- Persistence Helpers ---------- */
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

/* ---------- Theme Management ---------- */
function applySavedTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
}
applySavedTheme();

window.toggleTheme = function () {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.theme, next);
  const icon = document.getElementById("theme-icon");
  if (icon) icon.textContent = next === "dark" ? "light_mode" : "dark_mode";
};

/* ---------- Shell Injection ---------- */
window.initAcademyPage = function (currentPageId) {
  window.CURRENT_PAGE_ID = currentPageId;

  // Ambient glassmorphism background orbs
  if (!document.querySelector(".bg-orb")) {
    ["orb-1", "orb-2", "orb-3"].forEach(cls => {
      const d = document.createElement("div");
      d.className = `bg-orb ${cls}`;
      document.body.appendChild(d);
    });
  }

  renderSidebar(currentPageId);
  renderTopbar(currentPageId);
  renderFooterNav(currentPageId);
  injectModals();
  initChecklists(currentPageId);
  updateProgressUI();
  initTimerDisplay();
};

function renderSidebar(currentPageId) {
  const host = document.getElementById("sidebar");
  if (!host) return;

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
    const badge = done.has(p.id) ? "✓" : p.num;
    navHtml += `
      <a class="nav-item ${isAct} ${isDone}" href="${p.href}" data-page-id="${p.id}">
        <span class="nav-num">${badge}</span>
        <span class="nav-meta">
          <span class="nav-title">${p.title}</span>
          <span class="nav-pace">${p.pace}</span>
        </span>
      </a>
    `;
  });

  host.innerHTML = `
    <div class="sidebar-header">
      <div class="logo-row">
        <a class="logo-brand" href="./index.html">
          <div class="logo-mark">🛡️</div>
          <div class="logo-text">
            <h1>CyberSec Academy</h1>
            <span>12-Week Hands-On Security Lab</span>
          </div>
        </a>
        <button class="mobile-close-btn" onclick="toggleMobileSidebar()" aria-label="Close sidebar">✕</button>
      </div>
      <div class="progress-card">
        <div class="progress-top">
          <span>Overall Mastery</span>
          <span id="sidebar-pct-txt" class="mono">0%</span>
        </div>
        <div class="progress-track">
          <div id="sidebar-pct-fill" class="progress-fill"></div>
        </div>
        <div class="progress-sub">
          <span id="sidebar-mod-count">0/9 Modules</span>
          <span id="sidebar-hrs-logged">0.0 / 80h logged</span>
        </div>
      </div>
    </div>
    <nav class="nav-list">${navHtml}</nav>
    <div class="sidebar-footer">
      <span>Pace: 5–7 hrs/wk</span>
      <a href="https://github.com/chinmay-dhok/learning" target="_blank" rel="noopener">💻 GitHub Repo</a>
    </div>
  `;
}

function renderTopbar(currentPageId) {
  const topbar = document.getElementById("topbar");
  if (!topbar) return;
  const page = window.ACADEMY_PAGES.find(p => p.id === currentPageId) || window.ACADEMY_PAGES[0];
  const curTheme = document.documentElement.getAttribute("data-theme") || "dark";

  topbar.innerHTML = `
    <div class="topbar-left">
      <button class="mobile-menu-btn" onclick="toggleMobileSidebar()">☰ Curriculum</button>
      <span class="breadcrumb-pill hide-xs">
        <span class="material-symbols-rounded" style="font-size:17px;color:var(--brand)">school</span>
        <span>${page.num} · ${page.title}</span>
      </span>
    </div>
    <div class="topbar-actions">
      <div class="timer-widget" title="Focus Session Timer — logs study time automatically">
        <span class="material-symbols-rounded" style="font-size:16px;color:var(--emerald)">timer</span>
        <span id="study-timer-txt" class="timer-display">45:00</span>
        <button class="timer-mini-btn" id="study-timer-btn" onclick="toggleStudyTimer()" title="Start / Pause 45m Lab Sprint">▶</button>
        <button class="timer-mini-btn" onclick="cycleTimerPreset()" title="Switch 25m / 45m / 60m">↻</button>
      </div>
      <button class="action-btn" onclick="openPromptModal()">
        <span class="material-symbols-rounded" style="font-size:17px;color:var(--purple)">terminal</span>
        <span class="hide-xs">Prompts</span>
      </button>
      <button class="action-btn" onclick="openGlossaryModal()">
        <span class="material-symbols-rounded" style="font-size:17px;color:var(--amber)">menu_book</span>
        <span class="hide-xs">Glossary</span>
      </button>
      <a class="action-btn hide-xs" href="https://github.com/chinmay-dhok/learning" target="_blank" rel="noopener">
        <span class="material-symbols-rounded" style="font-size:17px;color:var(--brand)">code</span>
        <span>GitHub</span>
      </a>
      <button class="action-btn" onclick="toggleTheme()" aria-label="Toggle Light/Dark Mode">
        <span id="theme-icon" class="material-symbols-rounded" style="font-size:18px">${curTheme === "dark" ? "light_mode" : "dark_mode"}</span>
      </button>
    </div>
  `;
}

function renderFooterNav(currentPageId) {
  const footer = document.getElementById("module-footer-nav");
  if (!footer) return;

  const idx = window.ACADEMY_PAGES.findIndex(p => p.id === currentPageId);
  const prev = idx > 0 ? window.ACADEMY_PAGES[idx - 1] : null;
  const next = idx < window.ACADEMY_PAGES.length - 1 ? window.ACADEMY_PAGES[idx + 1] : null;
  const done = getCompletedPages().has(currentPageId);

  const prevHtml = prev
    ? `<a class="action-btn" href="${prev.href}">← ${prev.num}: ${prev.title}</a>`
    : `<span></span>`;

  const completeBtn = `
    <button id="footer-complete-btn" class="action-btn ${done ? "success" : ""}" onclick="toggleModuleComplete('${currentPageId}')">
      ${done ? "✓ Module Completed (Click to undo)" : "○ Mark Module Complete"}
    </button>
  `;

  const nextHtml = next
    ? `<a class="action-btn primary" onclick="markDoneBeforeNav('${currentPageId}')" href="${next.href}">Complete & Next: ${next.num} · ${next.title} →</a>`
    : `<button class="action-btn primary" onclick="toggleModuleComplete('${currentPageId}')">🎓 ${done ? "12-Week Roadmap Completed!" : "Complete Capstone & Graduate!"}</button>`;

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
  if (done.has(pageId)) {
    done.delete(pageId);
  } else {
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

/* ---------- Checklists Persistence ---------- */
function initChecklists(pageId) {
  const savedAll = getSavedChecks();
  const pageChecks = savedAll[pageId] || {};
  const boxes = document.querySelectorAll(".mastery-cb");

  boxes.forEach((cb, i) => {
    const key = cb.dataset.checkId || `cb_${i}`;
    cb.checked = !!pageChecks[key];
    const row = cb.closest(".check-row");
    if (row) row.classList.toggle("checked", cb.checked);

    cb.addEventListener("change", () => {
      const latest = getSavedChecks();
      latest[pageId] = latest[pageId] || {};
      latest[pageId][key] = cb.checked;
      localStorage.setItem(STORAGE_KEYS.checklists, JSON.stringify(latest));
      if (row) row.classList.toggle("checked", cb.checked);

      // Auto-complete module when every mastery checkbox on the page is ticked!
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

  const fill = document.getElementById("sidebar-pct-fill");
  const txt = document.getElementById("sidebar-pct-txt");
  const count = document.getElementById("sidebar-mod-count");
  const hrs = document.getElementById("sidebar-hrs-logged");

  // Estimate hours from completed pages + focus timer minutes
  let completedHrs = 0;
  window.ACADEMY_PAGES.forEach(p => { if (done.has(p.id)) completedHrs += p.hours; });
  const timerHrs = getStudyMinutes() / 60;
  const shownHrs = Math.max(completedHrs, timerHrs).toFixed(1);

  if (fill) fill.style.width = `${pct}%`;
  if (txt) txt.textContent = `${pct}%`;
  if (count) count.textContent = `${done.size}/${totalMods} Modules`;
  if (hrs) hrs.textContent = `${shownHrs} / 80h`;

  // Hub dashboard mirrors if on index.html
  const hubPct = document.getElementById("hub-progress-pct");
  if (hubPct) hubPct.textContent = `${pct}%`;
  const hubDone = document.getElementById("hub-modules-done");
  if (hubDone) hubDone.textContent = `${done.size} / ${totalMods}`;
  const hubHrs = document.getElementById("hub-hours-done");
  if (hubHrs) hubHrs.textContent = `${shownHrs} hrs`;

  document.querySelectorAll("[data-module-status]").forEach(el => {
    const pid = el.getAttribute("data-module-status");
    if (done.has(pid)) {
      el.textContent = "✓ Completed";
      el.className = "badge badge-emerald";
    }
  });
}

/* ---------- Mobile Sidebar ---------- */
window.toggleMobileSidebar = function () {
  const sb = document.getElementById("sidebar");
  const bd = document.getElementById("sidebar-backdrop");
  if (sb) sb.classList.toggle("mobile-open");
  if (bd) bd.classList.toggle("open");
};

/* ---------- Embedded YouTube Player ---------- */
window.playYouTube = function (videoId, posterEl) {
  const stage = posterEl.closest(".video-stage");
  if (!stage) return;
  const isLocalFile = window.location.protocol === "file:";
  stage.innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0"
      title="YouTube video player"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen>
    </iframe>
  `;
  if (isLocalFile) {
    const card = stage.closest(".video-card");
    if (card && !card.querySelector(".file-proto-hint")) {
      const hint = document.createElement("div");
      hint.className = "file-proto-hint";
      hint.style.cssText = "padding:6px 14px;background:rgba(56,189,248,0.12);border-bottom:1px solid var(--border);font-size:11.5px;color:var(--text-secondary);display:flex;justify-content:space-between;align-items:center;gap:8px;";
      hint.innerHTML = `<span>Tip: If local <code>file://</code> blocks playback, open directly on YouTube →</span><a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener" style="font-weight:700;white-space:nowrap;">↗ Watch HD</a>`;
      stage.insertAdjacentElement("afterend", hint);
    }
  }
};

/* ---------- Copy Code & Accordions ---------- */
window.copyCode = function (btn) {
  const wrap = btn.closest(".code-wrap");
  const pre = wrap ? wrap.querySelector("pre") : null;
  if (!pre) return;
  navigator.clipboard.writeText(pre.innerText).then(() => {
    const orig = btn.textContent;
    btn.textContent = "✓ Copied!";
    setTimeout(() => { btn.textContent = orig; }, 1500);
  });
};

window.copyRawText = function (text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = "✓ Copied Prompt!";
    setTimeout(() => { btn.textContent = orig; }, 1600);
  });
};

window.toggleAcc = function (btn) {
  const acc = btn.closest(".accordion");
  if (acc) acc.classList.toggle("open");
};

/* ---------- Focus Study Timer ---------- */
const TIMER_PRESETS = [25, 45, 60, 120];
let presetIdx = 1; // 45m default lab sprint
let secondsLeft = TIMER_PRESETS[presetIdx] * 60;
let timerHandle = null;

function initTimerDisplay() {
  renderTimerDigits();
}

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
    if (btn) btn.textContent = "▶";
  } else {
    if (btn) btn.textContent = "⏸";
    timerHandle = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0 && secondsLeft % 60 === 0) {
        addStudyMinutes(1);
      }
      if (secondsLeft <= 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        addStudyMinutes(1);
        secondsLeft = TIMER_PRESETS[presetIdx] * 60;
        if (btn) btn.textContent = "▶";
        alert("🎉 Study Sprint Complete! Take a 5-minute water break and run /grill-me on what you just learned.");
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
    if (btn) btn.textContent = "▶";
  }
  presetIdx = (presetIdx + 1) % TIMER_PRESETS.length;
  secondsLeft = TIMER_PRESETS[presetIdx] * 60;
  renderTimerDigits();
};

/* ---------- Modals: Glossary & Antigravity Prompt Vault ---------- */
function injectModals() {
  if (document.getElementById("glossary-modal")) return;

  const modals = document.createElement("div");
  modals.innerHTML = `
    <!-- ZERO-JARGON GLOSSARY MODAL -->
    <div id="glossary-modal" class="modal-backdrop" onclick="if(event.target===this)closeGlossaryModal()">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 style="font-size:18px;font-weight:800;">📖 Zero-Jargon Cybersecurity & Cloud Dictionary</h3>
            <p style="font-size:12.5px;color:var(--muted);">25+ core terms from Phase 0, OWASP, Secure SDLC, GRC & Google Cloud Security translated into everyday analogies</p>
          </div>
          <button class="action-btn" onclick="closeGlossaryModal()">✕ Close</button>
        </div>
        <div style="padding:12px 22px;border-bottom:1px solid var(--border);background:var(--bg-elev);">
          <input
            id="glossary-search-input"
            type="text"
            placeholder="Search term (e.g., IDOR, SAST, CIDR, Least Privilege, SOC 2, Trust Boundary, JWT)..."
            oninput="filterGlossary(this.value)"
            class="sim-input"
            style="width:100%;font-family:'Inter',sans-serif;"
          />
        </div>
        <div id="glossary-list" class="modal-body"></div>
      </div>
    </div>

    <!-- ANTIGRAVITY PROMPT VAULT MODAL -->
    <div id="prompt-modal" class="modal-backdrop" onclick="if(event.target===this)closePromptModal()">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <h3 style="font-size:18px;font-weight:800;">🤖 Antigravity Active-Learning Prompt Vault</h3>
            <p style="font-size:12.5px;color:var(--muted);">Copy-paste Socratic, <code>/plan</code>, <code>/grill-me</code>, and GRC-bridge prompts directly into Antigravity chat</p>
          </div>
          <button class="action-btn" onclick="closePromptModal()">✕ Close</button>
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
  setTimeout(() => document.getElementById("glossary-search-input")?.focus(), 60);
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
    <div style="padding:14px 0;border-bottom:1px solid var(--border);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <strong class="outfit" style="font-size:15.5px;color:var(--text);">${it.term}</strong>
        <span class="badge badge-cyan">${it.cat}</span>
      </div>
      <div style="font-size:12.5px;color:var(--amber);font-weight:600;margin-bottom:5px;">💡 Analogy: ${it.analogy}</div>
      <p style="font-size:13.8px;color:var(--text-secondary);margin:0;">${it.def}</p>
    </div>
  `).join("") || `<p style="color:var(--muted);padding:16px 0;">No matching cybersecurity term found.</p>`;
};

window.openPromptModal = function () {
  const modal = document.getElementById("prompt-modal");
  const list = document.getElementById("prompt-vault-list");
  modal.classList.add("open");
  list.innerHTML = window.PROMPT_VAULT.map((p, idx) => `
    <div class="card" style="margin-bottom:14px;padding:16px 18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <span class="badge badge-purple">${p.tag}</span>
        <button class="copy-btn" onclick="copyRawText(window.PROMPT_VAULT[${idx}].prompt, this)">📋 Copy Prompt</button>
      </div>
      <h4 class="outfit" style="font-size:15.5px;margin-bottom:4px;">${p.title}</h4>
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
  if (e.key === "Escape") {
    closeGlossaryModal();
    closePromptModal();
  }
});
