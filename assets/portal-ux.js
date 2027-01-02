/* ==========================================================================
   CyberSkills Universal Portal UX Engine (v1.0)
   - Cross-Studio Command Palette (⌘K / Ctrl+K / /)
   - Keyboard Shortcuts Modal (?)
   - Radial View-Transition Theme Wipe (T or Theme Button)
   - Global Hotkeys Driving Active Interactive Flow Workbenches
   - Strict CSP: Zero innerHTML · Zero inline JS · Pure DOM API
   ========================================================================== */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const IS_MAC = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
  const KBD_MOD = IS_MAC ? "⌘" : "Ctrl";

  function getBase() {
    const p = window.location.pathname || "";
    return /\/(isc2|data-engineering|awareness)(\/|$)/.test(p) ? "../" : "./";
  }

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k === "hidden") node.hidden = Boolean(v);
        else node.setAttribute(k, v === true ? "" : String(v));
      }
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function makeSearchSvg(size = 16) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("cx", "11");
    c.setAttribute("cy", "11");
    c.setAttribute("r", "7");
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", "m21 21-4.35-4.35");
    svg.append(c, p);
    return svg;
  }

  /* ---------- Cross-Studio Search Index ---------- */
  const CORE_MODULES = [
    { id: "phase-0a", code: "0A", title: "Git, GitHub & Secret Hygiene", sub: "Working dir, .gitignore, Gitleaks CI & branch protection", href: "phase-0a-git-github.html", cat: "modules" },
    { id: "phase-0b", code: "0B", title: "Python APIs, HTTP & Negative Testing", sub: "FastAPI request flow, 200/400/401/404 & pytest assertions", href: "phase-0b-coding-testing.html", cat: "modules" },
    { id: "phase-0c", code: "0C", title: "Cloud Primitives: IAM, VPC & Storage", sub: "Shared responsibility, CIDR subnets, firewalls & scoped IAM", href: "phase-0c-cloud-basics.html", cat: "modules" },
    { id: "track-1", code: "T1", title: "Application Security (OWASP & STRIDE)", sub: "IDOR/BOLA, SQL Injection, XSS, SSRF (169.254.169.254) & STRIDE", href: "track-1-appsec.html", cat: "modules" },
    { id: "track-2", code: "T2", title: "Code Security & Secure SDLC Gates", sub: "Gitleaks, Bandit/Semgrep SAST, pip-audit SCA & PR gates", href: "track-2-codesec.html", cat: "modules" },
    { id: "track-3", code: "T3", title: "GRC, Risk Registers & Audit Automation", sub: "5×5 risk math, NIST CSF 2.0, SOC 2, ISO 27001 & Python evidence", href: "track-3-grc-compliance.html", cat: "modules" },
    { id: "track-4", code: "T4", title: "Cloud Security, Terraform IaC & SIEM", sub: "Offline Checkov Terraform audit, KMS & Cloud Audit Logs", href: "track-4-cloudsec.html", cat: "modules" },
    { id: "capstone", code: "12", title: "Capstone: Secure Notes SaaS & Interview", sub: "Full-stack defense-in-depth SaaS architecture & mock Q&A", href: "week-12-capstone.html", cat: "modules" },
    { id: "course-1", code: "C1", title: "Course 1: Security Principles in Cloud Computing", sub: "5 layers of trusted cloud infra, Zero Trust, SLSA & storage", href: "course-1-cloud-security-principles.html", cat: "modules" },
    { id: "course-2", code: "C2", title: "Course 2: Cloud Risk Management, Hierarchy & SAIF", sub: "Org → Folder → Project inheritance, Sovereignty & SAIF AI", href: "course-2-risk-compliance-governance.html", cat: "modules" },
    { id: "course-3", code: "C3", title: "Course 3: Identity, Zero Trust, Containers & Encryption", sub: "MFA fallback traps, BeyondCorp, Dockerfiles, KMS DEK/KEK & PII", href: "course-3-threats-identity-encryption.html", cat: "modules" },
    { id: "course-4", code: "C4", title: "Course 4: SecOps, YARA-L Hunting, Forensics & BCDR", sub: "Kill Chain, YARA-L v2.0 correlation, SOAR & Quarantine VM DR", href: "course-4-secops-incident-recovery.html", cat: "modules" },
  ];

  const STUDIOS_AND_FLOWS = [
    { title: "CyberSkills Home Dashboard", sub: "Personal readiness ring, spotlight studios & curriculum index", href: "index.html", badge: "HOME", cat: "studios" },
    { title: "Cyber Awareness & Incident Lab (24 Scenarios)", sub: "Evidence-backed incidents, AiTM & BEC flow workbench, 6 videos & 4 playbooks", href: "awareness/", badge: "INCIDENT LAB", cat: "studios" },
    { title: "ISC2 9-Certification Study Studio", sub: "CC, SSCP, CISSP, CCSP, CGRC, CSSLP, ISSAP, ISSEP, ISSMP + Protocol Explorer", href: "isc2/", badge: "9-CERT STUDIO", cat: "studios" },
    { title: "DataSkills: Risk & Claims Medallion DE", sub: "10 modules, live Medallion Pipeline workbench, PySpark & SQL", href: "data-engineering/", badge: "DATA DE", cat: "studios" },
    { title: "Free Developer & Security Perks (12 Programs)", sub: "₹0/mo GCP, Cloudflare Zero Trust, ISC2 Candidate, PortSwigger & MS Learn", href: "benefits.html", badge: "PERKS", cat: "studios" },
    { title: "My Track & Personal Account", sub: "Pin individual curriculum, cloud sync & completed ledger", href: "account.html", badge: "ACCOUNT", cat: "studios" },
    { title: "Flow: TLS 1.3 Handshake & X.509 PKI (Port 443)", sub: "Interactive OSI Layer 6 packet walkthrough in ISC2 Labs", href: "isc2/#flow=isc2-tls13&step=1", badge: "FLOW · TLS", cat: "flows" },
    { title: "Flow: IPsec VPN Tunnel (IKEv2 UDP 500/4500 & ESP)", sub: "Interactive OSI Layer 3 NAT-T & ESP encapsulation walkthrough", href: "isc2/#flow=isc2-ipsec&step=1", badge: "FLOW · IPSEC", cat: "flows" },
    { title: "Flow: DNSSEC Chain of Trust (RRSIG / DS / AD=1)", sub: "Signed DNS integrity walkthrough in ISC2 Labs", href: "isc2/#flow=isc2-dnssec&step=1", badge: "FLOW · DNSSEC", cat: "flows" },
    { title: "Flow: OAuth 2.0 Authorization Code + PKCE", sub: "SHA-256 code_challenge / code_verifier exchange walkthrough", href: "isc2/#flow=isc2-oauth-pkce&step=1", badge: "FLOW · OAUTH", cat: "flows" },
    { title: "Flow: AiTM Phishing Proxy vs. FIDO2 Passkey Defense", sub: "Interactive Kill Chain walkthrough in Incident Lab", href: "awareness/#flow=aw-aitm-phishing&step=1", badge: "FLOW · AITM", cat: "flows" },
    { title: "Flow: BEC Wire Fraud Email Header Triage (SPF/DKIM/DMARC)", sub: "Interactive SMTP alignment walkthrough in Incident Lab", href: "awareness/#flow=aw-bec-headers&step=1", badge: "FLOW · BEC", cat: "flows" },
    { title: "Flow: Medallion Pipeline (API → Bronze → Silver → Quarantine → Gold)", sub: "Live PySpark Broadcast Join & Quarantine Dead-Letter walkthrough", href: "data-engineering/#flow=de-medallion-flow&step=1", badge: "FLOW · DE", cat: "flows" },
  ];

  const FALLBACK_GLOSSARY = [
    { term: "IDOR / BOLA (OWASP #1)", cat: "Track 1", sub: "Verify record.owner_id == current_user.id on every object endpoint", href: "track-1-appsec.html#flow=owasp-idor&step=1" },
    { term: "SQL Injection & Parameterized Queries", cat: "Track 1", sub: "Bind untrusted inputs strictly via placeholders (?, %s) instead of string concat", href: "track-1-appsec.html#flow=owasp-sqli&step=1" },
    { term: "SSRF & Cloud Metadata (169.254.169.254)", cat: "Track 1", sub: "Block link-local/RFC1918 egress + enforce IMDSv2 / Metadata-Flavor", href: "track-1-appsec.html#flow=owasp-ssrf&step=1" },
    { term: "KMS Envelope Encryption (DEK + KEK)", cat: "Course 3", sub: "Fast local AES-256-GCM DEK wrapped inside HSM-backed KMS KEK", href: "course-3-threats-identity-encryption.html#flow=c3-kms-envelope&step=1" },
    { term: "YARA-L v2.0 Zero-Value Pitfall", cat: "Course 4", sub: "Always filter empty/zero fields ($ip != '') before joining SIEM events", href: "course-4-secops-incident-recovery.html#step=3" },
    { term: "Google Secure AI Framework (SAIF)", cat: "Course 2", sub: "6 pillars protecting ML/LLM pipelines from prompt injection & poisoning", href: "course-2-risk-compliance-governance.html" },
    { term: "SCD Type 2 & Quarantine Tables", cat: "DataSkills", sub: "Preserve point-in-time policy history and isolate corrupt claims cleanly", href: "data-engineering/#flow=de-medallion-flow&step=1" },
    { term: "TLS 1.3 Perfect Forward Secrecy (ECDHE)", cat: "ISC2", sub: "1-RTT encrypted handshake with ephemeral X25519 keys & AEAD records", href: "isc2/#flow=isc2-tls13&step=1" },
  ];

  function buildSearchItems() {
    const base = getBase();
    const out = [];

    CORE_MODULES.forEach((m) => {
      out.push({
        title: `${m.code} · ${m.title}`,
        sub: m.sub,
        href: `${base}${m.href}`,
        badge: `MODULE ${m.code}`,
        cat: "modules",
        hay: `${m.code} ${m.title} ${m.sub}`.toLowerCase(),
      });
      const sum = window.CS_FLOW_SUMMARIES && window.CS_FLOW_SUMMARIES[m.id];
      if (sum && Array.isArray(sum.steps)) {
        sum.steps.forEach((st) => {
          out.push({
            title: `${m.code} Step ${st.num}: ${st.title}`,
            sub: `${st.sub} — ${m.title}`,
            href: `${base}${m.href}#step=${st.num}`,
            badge: `STEP ${m.code}.${st.num}`,
            cat: "flows",
            hay: `${m.code} step ${st.num} ${st.title} ${st.sub} ${m.title}`.toLowerCase(),
          });
        });
      }
    });

    STUDIOS_AND_FLOWS.forEach((s) => {
      out.push({
        title: s.title,
        sub: s.sub,
        href: `${base}${s.href}`,
        badge: s.badge,
        cat: s.cat,
        hay: `${s.title} ${s.sub} ${s.badge}`.toLowerCase(),
      });
    });

    const glos = Array.isArray(window.CYBER_GLOSSARY) && window.CYBER_GLOSSARY.length
      ? window.CYBER_GLOSSARY.map((g) => ({
          title: g.term,
          sub: `${g.analogy} — ${g.def}`,
          href: null,
          badge: g.cat,
          cat: "glossary",
          hay: `${g.term} ${g.cat} ${g.analogy} ${g.def}`.toLowerCase(),
        }))
      : FALLBACK_GLOSSARY.map((g) => ({
          title: g.term,
          sub: g.sub,
          href: `${base}${g.href}`,
          badge: g.cat,
          cat: "glossary",
          hay: `${g.term} ${g.cat} ${g.sub}`.toLowerCase(),
        }));

    out.push(...glos);
    return out;
  }

  /* ---------- Radial View-Transition Theme Wipe ---------- */
  function applyThemeClean(nextMode) {
    document.documentElement.setAttribute("data-theme", nextMode);
    if (typeof window.setThemeMode === "function") {
      window.setThemeMode(nextMode);
      return;
    }
    window.CS_CLOUD?.writeUnifiedTheme?.(nextMode);
    try {
      localStorage.setItem("cyberskills_theme_v3", nextMode);
      localStorage.setItem("theme", nextMode);
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", nextMode === "dark" ? "#0a0b0d" : "#ffffff");
    // Sync studio-specific toggles if present
    document.getElementById("seg-light")?.classList.toggle("active", nextMode === "light");
    document.getElementById("seg-dark")?.classList.toggle("active", nextMode === "dark");
    const awLbl = document.getElementById("aw-theme-label");
    if (awLbl) awLbl.textContent = nextMode === "dark" ? "Light mode" : "Dark mode";
    const mMoon = document.getElementById("theme-icon-moon") || document.getElementById("icon-moon");
    const mSun = document.getElementById("theme-icon-sun") || document.getElementById("icon-sun");
    if (mMoon && mSun) {
      mMoon.classList.toggle("is-hidden", nextMode === "light");
      mSun.classList.toggle("is-hidden", nextMode === "dark");
    }
  }

  function toggleThemeWithWipe(originEvent, forcedMode) {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = forcedMode || (cur === "dark" ? "light" : "dark");
    if (next === cur) return;

    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof document.startViewTransition !== "function") {
      applyThemeClean(next);
      return;
    }

    const x = originEvent && typeof originEvent.clientX === "number" && originEvent.clientX > 0
      ? originEvent.clientX
      : window.innerWidth - 44;
    const y = originEvent && typeof originEvent.clientY === "number" && originEvent.clientY > 0
      ? originEvent.clientY
      : 32;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyThemeClean(next);
    });
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 380,
            easing: "cubic-bezier(0.2, 0, 0, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
  }

  /* ---------- Command Palette Modal (⌘K / Ctrl+K / /) ---------- */
  let searchBackdrop = null;
  let searchInput = null;
  let searchResultsEl = null;
  let activeCat = "all";
  let filteredItems = [];
  let selectedIdx = 0;

  function ensureSearchModal() {
    if (searchBackdrop) return;

    searchInput = el("input", {
      type: "search",
      class: "pux-search-input",
      placeholder: "Search modules, interactive flow steps, ISC2, Incident Lab, glossary…",
      "aria-label": "Search Learning Portal",
      autocomplete: "off",
    });

    const closeBtn = el("button", { type: "button", class: "pux-close-btn", "aria-label": "Close search", text: "×" });
    closeBtn.addEventListener("click", closeSearch);

    const cats = [
      ["all", "All"],
      ["modules", "Modules (12)"],
      ["flows", "Interactive Flows & Steps"],
      ["studios", "Studios"],
      ["glossary", "Glossary"],
    ];
    const catBar = el("div", { class: "pux-cat-bar", role: "tablist", "aria-label": "Filter search results" },
      cats.map(([key, lbl]) => {
        const b = el("button", {
          type: "button",
          class: `pux-cat-pill${key === activeCat ? " is-active" : ""}`,
          "data-pux-cat": key,
          text: lbl,
        });
        b.addEventListener("click", () => {
          activeCat = key;
          catBar.querySelectorAll(".pux-cat-pill").forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-pux-cat") === key));
          selectedIdx = 0;
          renderSearchResults();
        });
        return b;
      })
    );

    searchResultsEl = el("div", { class: "pux-results", role: "listbox", "aria-label": "Search results" });

    const modal = el("div", { class: "pux-modal", role: "dialog", "aria-modal": "true", "aria-label": "Command Palette Search" },
      el("div", { class: "pux-search-head" },
        el("span", { class: "pux-search-ico" }, makeSearchSvg(18)),
        searchInput,
        el("span", { class: "pux-kbd", text: "Esc" }),
        closeBtn
      ),
      catBar,
      searchResultsEl,
      el("div", { class: "pux-foot" },
        el("div", { class: "pux-foot-hints" },
          el("span", {}, el("span", { class: "pux-kbd", text: "↑ ↓" }), " move"),
          el("span", {}, el("span", { class: "pux-kbd", text: "Enter" }), " open"),
          el("span", {}, el("span", { class: "pux-kbd", text: "?" }), " all shortcuts")
        ),
        el("span", { text: "CyberSkills Command Palette" })
      )
    );

    searchBackdrop = el("div", { class: "pux-backdrop", id: "pux-search-backdrop" }, modal);
    searchBackdrop.addEventListener("click", (e) => {
      if (e.target === searchBackdrop) closeSearch();
    });

    searchInput.addEventListener("input", () => {
      selectedIdx = 0;
      renderSearchResults();
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filteredItems.length) {
          selectedIdx = (selectedIdx + 1) % filteredItems.length;
          updateSelectedVisual();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filteredItems.length) {
          selectedIdx = (selectedIdx - 1 + filteredItems.length) % filteredItems.length;
          updateSelectedVisual();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = filteredItems[selectedIdx];
        if (item && item.href && (item.href.startsWith("./") || item.href.startsWith("../"))) {
          closeSearch();
          window.location.assign(item.href);
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeSearch();
      }
    });

    document.body.appendChild(searchBackdrop);
  }

  function updateSelectedVisual() {
    if (!searchResultsEl) return;
    const rows = searchResultsEl.querySelectorAll(".pux-item");
    rows.forEach((r, idx) => {
      const on = idx === selectedIdx;
      r.classList.toggle("is-selected", on);
      if (on) r.scrollIntoView({ block: "nearest" });
    });
  }

  function renderSearchResults() {
    if (!searchResultsEl) return;
    const q = (searchInput?.value || "").trim().toLowerCase();
    const all = buildSearchItems();
    filteredItems = all.filter((it) => {
      if (activeCat !== "all" && it.cat !== activeCat) return false;
      if (!q) return it.cat !== "glossary" || activeCat === "glossary";
      return it.hay.includes(q);
    }).slice(0, 40);

    if (!filteredItems.length) {
      searchResultsEl.replaceChildren(
        el("div", { class: "pux-empty", text: `No matching modules, flows, or glossary terms for "${searchInput?.value || ""}".` })
      );
      return;
    }

    if (selectedIdx >= filteredItems.length) selectedIdx = 0;

    searchResultsEl.replaceChildren(...filteredItems.map((it, idx) => {
      const tag = it.href ? "a" : "div";
      const row = el(tag, {
        class: `pux-item${idx === selectedIdx ? " is-selected" : ""}`,
        href: it.href || undefined,
        role: "option",
      },
        el("div", { class: "pux-item-main" },
          el("span", { class: "pux-item-title", text: it.title }),
          el("span", { class: "pux-item-sub", text: it.sub })
        ),
        el("span", { class: "pux-item-badge", text: it.badge })
      );
      row.addEventListener("mouseenter", () => {
        selectedIdx = idx;
        updateSelectedVisual();
      });
      if (it.href) {
        row.addEventListener("click", () => closeSearch());
      }
      return row;
    }));
  }

  function openSearch(initialCat) {
    closeShortcuts();
    ensureSearchModal();
    if (initialCat) activeCat = initialCat;
    searchBackdrop.classList.add("is-open");
    selectedIdx = 0;
    renderSearchResults();
    setTimeout(() => {
      searchInput?.focus();
      searchInput?.select();
    }, 20);
  }

  function closeSearch() {
    searchBackdrop?.classList.remove("is-open");
  }

  /* ---------- Keyboard Shortcuts Modal (?) ---------- */
  let keysBackdrop = null;

  function ensureShortcutsModal() {
    if (keysBackdrop) return;
    const closeBtn = el("button", { type: "button", class: "pux-close-btn", "aria-label": "Close shortcuts", text: "×" });
    closeBtn.addEventListener("click", closeShortcuts);

    const makeGroup = (title, rows) =>
      el("div", { class: "pux-keys-group" },
        el("h4", { text: title }),
        ...rows.map(([keys, desc]) =>
          el("div", { class: "pux-key-row" },
            el("span", { class: "pux-key-combo" }, keys.map((k) => el("span", { class: "pux-kbd", text: k }))),
            el("span", { text: desc })
          )
        )
      );

    const modal = el("div", { class: "pux-modal pux-modal-wide", role: "dialog", "aria-modal": "true", "aria-label": "Keyboard shortcuts" },
      el("div", { class: "pux-keys-head" },
        el("h3", { class: "pux-keys-title", text: "KEYBOARD SHORTCUTS" }),
        closeBtn
      ),
      el("div", { class: "pux-keys-grid" },
        makeGroup("PLAYBACK (WORKBENCH)", [
          [["Space"], "Play or pause flow"],
          [["→"], "Next step"],
          [["←"], "Previous step"],
          [["S"], "One event / packet at a time"],
          [["1", "–", "9"], "Jump directly to step 1–9"],
          [["[", "/", "]"], "Slower / faster speed"],
          [["Esc"], "Back to overview / close"],
        ]),
        makeGroup("VIEW & WORKSPACE", [
          [["V"], "Network or Sequence view"],
          [["D"], "Diagram-only focus mode"],
          [["L"], "Show or hide step sidebar"],
          [["F"], "Fullscreen workbench"],
          [["T"], "Light or dark theme wipe"],
        ]),
        makeGroup("FIND & NAVIGATE", [
          [[KBD_MOD, "K", "/", "/"], "Search portal, flows & glossary"],
          [["N", "/", "P"], "Next / previous module"],
          [["?"], "Show these shortcuts"],
        ]),
        makeGroup("EVENT / PACKET INSPECTOR", [
          [["←", "/", "→"], "Previous or next event"],
          [["Esc"], "Close inspector"],
        ])
      ),
      el("div", { class: "pux-foot" },
        el("span", {}, "Press ", el("span", { class: "pux-kbd", text: "?" }), " anytime to toggle shortcuts"),
        el("span", { text: "Works across all CyberSkills studios" })
      )
    );

    keysBackdrop = el("div", { class: "pux-backdrop", id: "pux-keys-backdrop" }, modal);
    keysBackdrop.addEventListener("click", (e) => {
      if (e.target === keysBackdrop) closeShortcuts();
    });
    document.body.appendChild(keysBackdrop);
  }

  function openShortcuts() {
    closeSearch();
    ensureShortcutsModal();
    keysBackdrop.classList.add("is-open");
  }

  function closeShortcuts() {
    keysBackdrop?.classList.remove("is-open");
  }

  /* ---------- Module N / P Quick Navigation ---------- */
  function navigateAdjacentModule(delta) {
    const pages = window.ACADEMY_PAGES;
    const curId = window.CURRENT_PAGE_ID;
    if (!Array.isArray(pages) || !curId || curId === "hub") return;
    const idx = pages.findIndex((p) => p.id === curId);
    if (idx < 1) return;
    const nextIdx = idx + delta;
    if (nextIdx >= 1 && nextIdx < pages.length) {
      window.location.href = pages[nextIdx].href;
    }
  }

  /* ---------- Upgrade Existing Headers Across All Studios ---------- */
  function enhanceHeaders() {
    // 1. Upgrade .gs-search-pill (Home, 12 Lessons, DataSkills) with ⌘K badge + Command Palette click
    document.querySelectorAll(".gs-search-pill").forEach((pill) => {
      if (pill.dataset.puxUpgraded) return;
      pill.dataset.puxUpgraded = "1";
      const kbd = el("span", { class: "pux-kbd", text: `${KBD_MOD} K` });
      pill.appendChild(kbd);
      pill.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openSearch();
      }, true);
    });

    // 2. Add compact ⌘K + ? buttons into headers on sub-studios lacking .gs-search-pill
    const subHost =
      document.querySelector(".aw-hero-right") ||
      document.querySelector(".navbar .nav-actions") ||
      document.querySelector(".acc-nav-right") ||
      document.querySelector(".perk-nav .nav-group:last-child");

    if (subHost && !subHost.querySelector(".pux-cmd-btn")) {
      const cmdBtn = el("button", {
        type: "button",
        class: "pux-cmd-btn",
        title: `Search portal (${KBD_MOD}+K)`,
        "aria-label": "Open portal search command palette",
      },
        makeSearchSvg(14),
        el("span", { class: "pux-cmd-lbl", text: "Search" }),
        el("span", { class: "pux-kbd", text: `${KBD_MOD}K` })
      );
      cmdBtn.addEventListener("click", () => openSearch());

      const helpBtn = el("button", {
        type: "button",
        class: "pux-help-btn",
        title: "Keyboard shortcuts (?)",
        "aria-label": "Open keyboard shortcuts",
        text: "?",
      });
      helpBtn.addEventListener("click", openShortcuts);

      const group = el("div", { class: "pux-header-actions" }, cmdBtn, helpBtn);
      subHost.insertBefore(group, subHost.firstChild);
    }

    // 3. Add ? shortcut trigger to .gs-header-right (Home, 12 Lessons, DataSkills)
    const gsRight = document.querySelector(".gs-header-right");
    if (gsRight && !gsRight.querySelector(".pux-help-btn")) {
      const helpBtn = el("button", {
        type: "button",
        class: "pux-help-btn hide-xs",
        title: "Keyboard shortcuts (?)",
        "aria-label": "Open keyboard shortcuts",
        text: "?",
      });
      helpBtn.addEventListener("click", openShortcuts);
      const anchor = gsRight.querySelector(".eco-switcher-wrap") || gsRight.querySelector(".theme-seg-toggle");
      if (anchor && anchor.parentNode === gsRight) gsRight.insertBefore(helpBtn, anchor);
      else gsRight.appendChild(helpBtn);
    }
  }

  /* ---------- Global Keyboard Shortcuts ---------- */
  function isTypingTarget(t) {
    if (!(t instanceof Element)) return false;
    const tag = t.tagName.toLowerCase();
    return tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable;
  }

  document.addEventListener("keydown", (e) => {
    // ⌘K / Ctrl+K works everywhere
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchBackdrop?.classList.contains("is-open")) closeSearch();
      else openSearch();
      return;
    }

    // Escape closes modals or steps back in workbench
    if (e.key === "Escape") {
      if (searchBackdrop?.classList.contains("is-open")) { closeSearch(); return; }
      if (keysBackdrop?.classList.contains("is-open")) { closeShortcuts(); return; }
      if (window.CS_ACTIVE_WORKBENCH?.handleEscape?.()) return;
      return;
    }

    if (isTypingTarget(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (searchBackdrop?.classList.contains("is-open") || keysBackdrop?.classList.contains("is-open")) return;

    const k = e.key;
    const low = k.toLowerCase();

    if (k === "/") {
      e.preventDefault();
      openSearch();
      return;
    }
    if (k === "?") {
      e.preventDefault();
      openShortcuts();
      return;
    }
    if (low === "t") {
      e.preventDefault();
      toggleThemeWithWipe();
      return;
    }
    if (low === "n") {
      navigateAdjacentModule(1);
      return;
    }
    if (low === "p") {
      navigateAdjacentModule(-1);
      return;
    }

    // Workbench-specific controls (only when workbench is visible on screen)
    const wb = window.CS_ACTIVE_WORKBENCH;
    if (!wb || !wb.shell || wb.shell.offsetParent === null) return;

    const awDeck = document.getElementById("aw-deck-view");
    const inAwDeck = awDeck && !awDeck.hidden && !wb.shell.contains(document.activeElement);
    if (inAwDeck && (k === "1" || k === "2" || k === "3" || k === "ArrowRight")) return;

    if (k === " ") {
      e.preventDefault();
      wb.togglePlay();
    } else if (k === "ArrowRight") {
      e.preventDefault();
      if (wb.isInspecting()) wb.inspectNext();
      else wb.stepForward();
    } else if (k === "ArrowLeft") {
      e.preventDefault();
      wb.stepBack();
    } else if (low === "s") {
      e.preventDefault();
      wb.stepOnePacket();
    } else if (low === "v") {
      e.preventDefault();
      wb.toggleView();
    } else if (low === "l") {
      e.preventDefault();
      wb.toggleSteps();
    } else if (low === "d") {
      e.preventDefault();
      wb.toggleDiagramOnly();
    } else if (low === "f") {
      e.preventDefault();
      wb.toggleFullscreen();
    } else if (k === "[") {
      e.preventDefault();
      wb.cycleSpeed(-1);
    } else if (k === "]") {
      e.preventDefault();
      wb.cycleSpeed(1);
    } else if (k >= "1" && k <= "9") {
      e.preventDefault();
      wb.jumpToStepNumber(parseInt(k, 10));
    }
  });

  // Intercept theme clicks for radial wipe where supported
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const csTheme = t.closest("[data-cs-theme]");
    if (csTheme) {
      e.preventDefault();
      e.stopImmediatePropagation();
      toggleThemeWithWipe(e, csTheme.getAttribute("data-cs-theme"));
    }
  }, true);

  window.CS_PORTAL_UX = {
    openSearch,
    closeSearch,
    openShortcuts,
    closeShortcuts,
    toggleThemeWithWipe,
    enhanceHeaders,
  };

  function boot() {
    enhanceHeaders();
    // Re-run once shortly after async shell builders finish
    setTimeout(enhanceHeaders, 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
