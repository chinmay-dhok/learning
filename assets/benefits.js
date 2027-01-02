/* ==========================================================================
   CyberSkills Free Developer & Security Perks Hub (Strict CSP)
   12 verified ₹0.00/mo programs with claim tracking (cyberskills_perks_v1).
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "cyberskills_perks_v1";

  const PERKS = [
    {
      id: "google-dev-program",
      logo: "googleCloud",
      name: "Google Developer Program",
      cat: "cloud",
      catLabel: "Cloud Credits",
      badge: "FREE TIER",
      value: "Official developer profile, interest-matched badges, release previews, and monthly Google Cloud & AI learning credits when enrolled.",
      howToClaim: "Sign in with a personal Google account, complete your developer profile, and activate interest groups (Cloud, Security, AI).",
      caveat: "Standard tier is free. Higher Innovators Plus perks require an annual subscription.",
      href: "https://developers.google.com/program",
    },
    {
      id: "google-skills",
      logo: "gemini",
      name: "Google Cloud Skills Boost / Google Skills",
      cat: "certs",
      catLabel: "Certs & Badges",
      badge: "FREE BADGES",
      value: "No-cost foundational courses, generative AI pathways, and shareable Google Cloud digital badges for LinkedIn.",
      howToClaim: "Create a free Skills profile, finish no-cost badge courses, and publish earned badges publicly.",
      caveat: "Hands-on Qwiklabs sandboxes require credits or a promotional campaign/Arcade season.",
      href: "https://www.cloudskillsboost.google/",
    },
    {
      id: "gcp-always-free",
      logo: "googleCloud",
      name: "Google Cloud Always Free Tier",
      cat: "cloud",
      catLabel: "Cloud Credits",
      badge: "ALWAYS FREE",
      value: "Includes 1 e2-micro VM, Cloud Run (2M req/mo), Firestore, Cloud Logging (50 GiB/mo), and BigQuery (1 TiB queries/mo).",
      howToClaim: "Create a GCP billing account (free trial credits optional), set a ₹0/₹100 budget alert first, and pin resources to eligible US regions.",
      caveat: "Requires card verification for identity. Exceeding quotas or non-eligible regions bills standard rates.",
      href: "https://cloud.google.com/free",
    },
    {
      id: "isc2-candidate",
      logo: "isc2",
      name: "ISC2 Candidate + 9 Official Sample eBooks",
      cat: "certs",
      catLabel: "Certs & Badges",
      badge: "FREE YEAR 1",
      value: "Digital ISC2 Candidate Credly badge, 1-year free access to all 9 official VitalSource sample question eBooks, and member pricing.",
      howToClaim: "Join as ISC2 Candidate (Year 1 fee waived automatically), confirm your secondary email on Credly to accept the badge, and unlock eBooks in dashboard.",
      caveat: "Year 1 is free (renews annually after Year 1 unless cancelled). The former 1MCC free CC exam voucher program ended May 20, 2026.",
      href: "https://www.isc2.org/candidate",
    },
    {
      id: "isc2-volunteer",
      logo: "isc2",
      name: "ISC2 Exam Development Volunteer & Webinars",
      cat: "volunteer",
      catLabel: "Community & CPE",
      badge: "CREDLY + CPE",
      value: "Contribute to exam item writing/review to earn the ISC2 Exam Development Volunteer Credly badge, plus free live webinars for CPE credits.",
      howToClaim: "Enable News & Resources in ISC2 Contact Preferences and submit the Volunteer / Exam Development Interest Form.",
      caveat: "Exam Development invites are selective and typically prioritize certified members in active review windows.",
      href: "https://www.isc2.org/volunteer",
    },
    {
      id: "cloudflare-free",
      logo: "cloudflare",
      name: "Cloudflare Free + Zero Trust (50 Seats)",
      cat: "cloud",
      catLabel: "Cloud Credits",
      badge: "50 FREE SEATS",
      value: "Unlimited Pages static/full-stack hosting, Workers, D1 SQLite (5 GB), R2 (10 GB), DNS/WAF, SSL, and Zero Trust Access for up to 50 users.",
      howToClaim: "Add a domain on the Free plan, activate Cloudflare Zero Trust (select the Free tier), and connect GitHub for Pages CI deploys.",
      caveat: "Zero Trust Free asks for a payment method on file for verification; stay within the 50-user and Worker free request limits.",
      href: "https://www.cloudflare.com/plans/developer-platform/",
    },
    {
      id: "microsoft-learn",
      logo: "microsoft",
      name: "Microsoft Learn & Applied Skills Credentials",
      cat: "certs",
      catLabel: "Certs & Badges",
      badge: "FREE CREDENTIAL",
      value: "Role-based learning paths plus free, lab-verified Applied Skills assessments (Entra ID, Sentinel, Defender, Azure security).",
      howToClaim: "Sign in to Microsoft Learn, complete a guided path, and pass the browser-based Applied Skills assessment lab to earn a verified credential.",
      caveat: "Applied Skills credentials are free; associate/expert proctored exams (SC-200/SC-300) remain paid unless covered by an event challenge.",
      href: "https://learn.microsoft.com/en-us/credentials/browse/?credential_types=applied%20skills",
    },
    {
      id: "portswigger-academy",
      logo: "portswigger",
      name: "PortSwigger Web Security Academy",
      cat: "labs",
      catLabel: "Hands-On Labs",
      badge: "FREE LABS",
      value: "250+ live browser-hosted exploitation labs covering SQLi, XSS, CSRF, SSRF, JWT, OAuth, API security, and LLM prompt injection.",
      howToClaim: "Register a free PortSwigger account and launch labs directly in your browser (pairs cleanly with Burp Suite Community Edition).",
      caveat: "All training labs are free; only the proctored BSCP certification exam and Burp Pro scanner cost money.",
      href: "https://portswigger.net/web-security",
    },
    {
      id: "github-free",
      logo: "github",
      name: "GitHub Free + Actions + Secret Hygiene",
      cat: "cloud",
      catLabel: "Cloud Credits",
      badge: "FREE DEVOPS",
      value: "Unlimited public/private repos, GitHub Pages hosting, 2,000 free Actions CI minutes/mo on private repos (unlimited on public), and Dependabot alerts.",
      howToClaim: "Enable 2FA, turn on Dependabot alerts + Secret Scanning push protection on public repos, and run Semgrep/Gitleaks/pip-audit in Actions.",
      caveat: "Advanced CodeQL/GHAS features on private organization repos require GitHub Enterprise licensing.",
      href: "https://github.com/pricing",
    },
    {
      id: "aws-skill-builder",
      logo: "aws",
      name: "AWS Skill Builder (Free Tier)",
      cat: "labs",
      catLabel: "Hands-On Labs",
      badge: "600+ COURSES",
      value: "600+ free digital courses covering IAM, KMS, GuardDuty, CloudTrail, VPC security, and exam-prep question sets for Cloud Practitioner & Security.",
      howToClaim: "Create a free AWS Builder ID and filter the catalog by Free digital training.",
      caveat: "Cloud Quest role-playing labs and full official practice exams require a paid Skill Builder subscription.",
      href: "https://skillbuilder.aws/",
    },
    {
      id: "cisa-training",
      logo: "cisa",
      name: "CISA Learning, KEV Catalog & ICS Training",
      cat: "volunteer",
      catLabel: "Community & CPE",
      badge: "PUBLIC GOOD",
      value: "Free federal cybersecurity courses, live Known Exploited Vulnerabilities (KEV) JSON feed, CISA advisories, and ICS/OT defense modules.",
      howToClaim: "Browse CISA Learning directly with no cost; consume the public KEV JSON feed in personal dashboards or SIEM labs.",
      caveat: "Some formal instructor-led ICS sessions require separate scheduling and seat availability.",
      href: "https://www.cisa.gov/cybersecurity-training-exercises",
    },
    {
      id: "owasp-otw",
      logo: "owasp",
      name: "OWASP Juice Shop & OverTheWire Wargames",
      cat: "labs",
      catLabel: "Hands-On Labs",
      badge: "OPEN SOURCE",
      value: "Self-hosted vulnerable web app (Juice Shop) + SSH Linux/crypto wargames (Bandit, Natas, Krypton) for 100% authorized local practice.",
      howToClaim: "Run OWASP Juice Shop locally in Docker (`127.0.0.1:3000`) and play OverTheWire Bandit via SSH.",
      caveat: "Always run intentionally vulnerable apps isolated on localhost — never expose them publicly.",
      href: "https://owasp.org/www-project-juice-shop/",
    },
  ];

  let activeCat = "all";
  let searchQ = "";
  let toastTimer = null;

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2400);
  }

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else node.setAttribute(k, String(v));
      }
    }
    for (const c of children.flat()) {
      if (!c) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function getClaimed() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch { return new Set(); }
  }

  function saveClaimed(set) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...set])); } catch {}
    window.CS_CLOUD?.schedulePush?.();
  }

  function applyTheme(mode) {
    const m = mode === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", m);
    document.getElementById("icon-moon")?.classList.toggle("is-hidden", m === "light");
    document.getElementById("icon-sun")?.classList.toggle("is-hidden", m === "dark");
    document.getElementById("meta-theme-color")?.setAttribute("content", m === "light" ? "#f4f5f6" : "#0a0b0d");
    window.CS_CLOUD?.writeUnifiedTheme?.(m);
  }

  function render() {
    const claimed = getClaimed();
    document.getElementById("hdr-claimed-pill").textContent = `${claimed.size} / ${PERKS.length} Claimed`;
    document.getElementById("hero-claimed-count").textContent = `${claimed.size} / ${PERKS.length}`;

    const q = searchQ.trim().toLowerCase();
    const shown = PERKS.filter((p) => {
      if (activeCat === "claimed" && !claimed.has(p.id)) return false;
      if (activeCat !== "all" && activeCat !== "claimed" && p.cat !== activeCat) return false;
      if (!q) return true;
      return `${p.name} ${p.value} ${p.howToClaim} ${p.catLabel} ${p.badge}`.toLowerCase().includes(q);
    });

    const grid = document.getElementById("perks-grid");
    if (!shown.length) {
      grid.replaceChildren(el("p", { text: "No benefits match your current filter." }));
      return;
    }

    grid.replaceChildren(...shown.map((p) => {
      const isClaimed = claimed.has(p.id);
      const logoBox = el("div", { class: "logo-box" },
        window.CS_LOGOS ? window.CS_LOGOS.createLogo(p.logo, 22) : el("span", { text: "★" })
      );

      const claimBtn = el("button", {
        type: "button",
        class: `btn-claim${isClaimed ? " is-claimed" : ""}`,
        text: isClaimed ? "Claimed ✓" : "Mark Claimed",
      });
      claimBtn.addEventListener("click", () => {
        const latest = getClaimed();
        if (latest.has(p.id)) {
          latest.delete(p.id);
          showToast(`Unmarked ${p.name}`);
        } else {
          latest.add(p.id);
          showToast(`Marked ${p.name} as claimed ✓`);
        }
        saveClaimed(latest);
        render();
      });

      const visitLink = el("a", {
        class: "btn-visit",
        href: p.href,
        target: "_blank",
        rel: "noopener noreferrer",
        text: "Open Official Site ↗",
      });

      return el("article", { class: `perk-card${isClaimed ? " is-claimed" : ""}` },
        el("div", { class: "card-top" },
          logoBox,
          el("div", { class: "badges-row" },
            el("span", { class: "b-tag t-free", text: p.badge }),
            el("span", { class: "b-tag t-cat", text: p.catLabel })
          )
        ),
        el("h2", { text: p.name }),
        el("p", { class: "perk-value", text: p.value }),
        el("div", { class: "perk-meta" }, el("strong", { text: "How to claim: " }), p.howToClaim),
        el("div", { class: "perk-caveat" }, el("strong", { text: "Heads up: " }), p.caveat),
        el("div", { class: "card-foot" }, claimBtn, visitLink)
      );
    }));
  }

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(cur);
  });

  document.getElementById("perk-filters")?.addEventListener("click", (e) => {
    const btn = e.target instanceof Element ? e.target.closest("[data-cat]") : null;
    if (!btn) return;
    activeCat = btn.getAttribute("data-cat");
    document.querySelectorAll("[data-cat]").forEach((x) => x.classList.toggle("is-active", x === btn));
    render();
  });

  let debTimer = null;
  document.getElementById("perk-search")?.addEventListener("input", (e) => {
    clearTimeout(debTimer);
    const val = e.target.value;
    debTimer = setTimeout(() => { searchQ = val; render(); }, 180);
  });

  applyTheme(window.CS_CLOUD?.readUnifiedTheme?.() || "dark");
  render();
})();