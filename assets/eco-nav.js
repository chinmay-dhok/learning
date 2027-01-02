/* CyberSkills Sub-Studios & Consoles — Shared 9-Dot Ecosystem Switcher & Mobile Link Normalizer
   Strict CSP (script-src 'self') · Zero innerHTML · WAI-ARIA Menu Pattern */
(() => {
  "use strict";

  const isStandaloneApp = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true ||
    /ChinmayOSAndroid/i.test(navigator.userAgent);

  const isMobileOrApp = () =>
    isStandaloneApp() || window.matchMedia("(max-width: 860px)").matches;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const ICON_PATHS = {
    grid: ["M4 4h4v4H4z", "M10 4h4v4h-4z", "M16 4h4v4h-4z", "M4 10h4v4H4z", "M10 10h4v4h-4z", "M16 10h4v4h-4z", "M4 16h4v4H4z", "M10 16h4v4h-4z", "M16 16h4v4h-4z"],
    globe: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z", "M2 12h20", "M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10Z"],
    cloud: ["M17.5 19H7a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8Z"],
    school: ["m2 10 10-5 10 5-10 5-10-5Z", "M6 12v5c3 3 9 3 12 0v-5"],
    pulse: ["M3 12h4l3-7 4 14 3-7h4"],
    home: ["M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"],
    shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z", "m9 12 2 2 4-4"],
    award: ["M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z", "M8.2 13.9 7 22l5-3 5 3-1.2-8.1"],
    database: ["M12 3c-4.97 0-9 1.34-9 3v12c0 1.66 4.03 3 9 3s9-1.34 9-3V6c0-1.66-4.03-3-9-3Z", "M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"],
    user: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"]
  };

  function makeIcon(name, size = 18) {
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
      const p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function makeDotsIcon() {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "17");
    svg.setAttribute("height", "17");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    [[5, 5], [12, 5], [19, 5], [5, 12], [12, 12], [19, 12], [5, 19], [12, 19], [19, 19]].forEach(([cx, cy]) => {
      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", String(cx));
      c.setAttribute("cy", String(cy));
      c.setAttribute("r", "2");
      svg.appendChild(c);
    });
    return svg;
  }

  function normalizeLink(a) {
    if (!a || !isMobileOrApp()) return;
    if (a.getAttribute("target") === "_blank") {
      a.removeAttribute("target");
      if (!a.getAttribute("rel")) a.setAttribute("rel", "noopener noreferrer");
    }
  }

  function installMobileLinkGuard() {
    const sweep = (root = document) => {
      if (!isMobileOrApp() || !root.querySelectorAll) return;
      root.querySelectorAll('a[target="_blank"]').forEach(normalizeLink);
    };
    sweep(document);
    if ("MutationObserver" in window) {
      const mo = new MutationObserver((records) => {
        if (!isMobileOrApp()) return;
        for (const rec of records) {
          for (const node of rec.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.tagName === "A") normalizeLink(node);
            else sweep(node);
          }
        }
      });
      if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    }
    document.addEventListener(
      "click",
      (e) => {
        if (!isMobileOrApp()) return;
        const a = e.target && e.target.closest ? e.target.closest('a[target="_blank"]') : null;
        if (a) normalizeLink(a);
      },
      true
    );
  }

  function injectSwitcher() {
    if (document.getElementById("eco-switcher-wrap")) return;
    const host =
      document.querySelector(".acc-nav-right") ||
      document.querySelector(".aw-hero-right") ||
      document.querySelector(".iam-topbar-right") ||
      document.querySelector(".perk-nav .nav-group:last-child") ||
      document.querySelector(".navbar .nav-actions") ||
      document.querySelector(".gs-header-right") ||
      document.querySelector(".gate-nav-actions");
    if (!host) return;

    const path = window.location.pathname || "";
    const inSubdir = /\/(isc2|data-engineering|awareness)(\/|$)/.test(path);
    const base = inSubdir ? "../" : "./";

    const wrap = document.createElement("div");
    wrap.className = "eco-switcher-wrap";
    wrap.id = "eco-switcher-wrap";

    const btn = document.createElement("button");
    btn.id = "eco-switcher-btn";
    btn.type = "button";
    btn.className = "eco-switcher-btn";
    btn.setAttribute("aria-label", "Open ecosystem app switcher");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-haspopup", "menu");
    btn.setAttribute("aria-controls", "eco-switcher-menu");
    btn.title = "Ecosystem apps";
    btn.appendChild(makeDotsIcon());

    const menu = document.createElement("div");
    menu.id = "eco-switcher-menu";
    menu.className = "eco-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "Chinmay Ecosystem switcher");
    menu.hidden = true;

    const head = document.createElement("div");
    head.className = "eco-menu-head";
    const hLogo = document.createElement("img");
    hLogo.src = `${base}icons/logo.svg`;
    hLogo.width = 18;
    hLogo.height = 18;
    hLogo.alt = "";
    head.append(hLogo, document.createTextNode("Chinmay Ecosystem"));

    const grid = document.createElement("div");
    grid.className = "eco-menu-grid";
    [
      { label: "Portfolio", sub: "Public", href: "https://chinmaydhok.com/", icon: "globe", current: false, ext: true },
      { label: "Chinmay Hub", sub: "Google SSO", href: "https://hub.chinmaydhok.com/", icon: "cloud", current: false, ext: true },
      { label: "Learning", sub: "Current", href: `${base}index.html`, icon: "school", current: true, ext: false },
      { label: "Live Status", sub: "15m Uptime", href: "https://status.chinmaydhok.com/", icon: "pulse", current: false, ext: true }
    ].forEach((it) => {
      const a = document.createElement("a");
      a.className = `eco-menu-tile${it.current ? " is-current" : ""}`;
      a.href = it.href;
      a.setAttribute("role", "menuitem");
      if (it.current) a.setAttribute("aria-current", "page");
      if (it.ext) {
        a.rel = "noopener noreferrer";
        if (!isMobileOrApp()) a.target = "_blank";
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
      { label: "Home", href: `${base}index.html` },
      { label: "Incident Lab", href: `${base}awareness/` },
      { label: "ISC2 Studio", href: `${base}isc2/` },
      { label: "Data DE", href: `${base}data-engineering/` },
      { label: "My Track", href: `${base}account.html` },
      { label: "Free Perks", href: `${base}benefits.html` }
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

    const anchor =
      host.querySelector("#theme-toggle") ||
      host.querySelector("#aw-theme-toggle") ||
      host.querySelector(".theme-seg-toggle") ||
      host.querySelector("#logout-btn");
    if (anchor && anchor.parentNode === host) {
      host.insertBefore(wrap, anchor);
    } else {
      host.appendChild(wrap);
    }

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

  function injectMobileDock() {
    if (document.getElementById("eco-mobile-dock") || document.querySelector(".gs-nav-rail")) return;
    const path = window.location.pathname || "";
    if (/\/access(\.html)?(\/|$)/i.test(path)) return;
    const inSubdir = /\/(isc2|data-engineering|awareness)(\/|$)/.test(path);
    const base = inSubdir ? "../" : "./";

    const activeKey = /\/awareness(\/|$)/.test(path)
      ? "awareness"
      : /\/isc2(\/|$)/.test(path)
      ? "isc2"
      : /\/data-engineering(\/|$)/.test(path)
      ? "data-de"
      : /\/account(\.html)?(\/|$)/.test(path)
      ? "account"
      : "home";

    const nav = document.createElement("nav");
    nav.id = "eco-mobile-dock";
    nav.className = "eco-mobile-dock";
    nav.setAttribute("aria-label", "Learning Cloud navigation");

    const items = [
      { key: "home", label: "Home", href: `${base}index.html`, icon: "home" },
      { key: "awareness", label: "Incident", href: `${base}awareness/`, icon: "shield" },
      { key: "isc2", label: "ISC2", href: `${base}isc2/`, icon: "award" },
      { key: "data-de", label: "Data DE", href: `${base}data-engineering/`, icon: "database" },
      { key: "account", label: "My Track", href: `${base}account.html`, icon: "user" }
    ];

    items.forEach((it) => {
      const a = document.createElement("a");
      const isCur = it.key === activeKey;
      a.className = `eco-dock-item${isCur ? " is-active" : ""}`;
      a.href = it.href;
      if (isCur) a.setAttribute("aria-current", "page");
      const pill = document.createElement("span");
      pill.className = "eco-dock-pill";
      pill.appendChild(makeIcon(it.icon, 19));
      const lbl = document.createElement("span");
      lbl.className = "eco-dock-label";
      lbl.textContent = it.label;
      a.append(pill, lbl);
      nav.appendChild(a);
    });

    document.body.appendChild(nav);
    document.body.classList.add("has-eco-dock");
  }

  function init() {
    injectSwitcher();
    injectMobileDock();
    installMobileLinkGuard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
