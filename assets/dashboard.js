/* ==========================================================================
   CyberSkills Calm Learning Home Dashboard (v4.0)
   3-Tab Focused Hub: Start Here | Interactive Playground | Full Curriculum
   Strict CSP — Zero innerHTML / inline JS · Mobile 390px+
   ========================================================================== */

(function () {
  "use strict";

  let activeHomeView = "start";
  let activeDashTab = "all";
  let pinnedIds = new Set();
  const expandedRows = new Set();
  let playgroundMounted = false;

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
        else if (k === "hidden") node.hidden = Boolean(v);
        else node.setAttribute(k, String(v));
      }
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function icon(name, size) {
    const s = el("span", {
      class: "material-symbols-outlined notranslate",
      translate: "no",
      "aria-hidden": "true",
      text: name,
    });
    if (size) s.style.fontSize = `${size}px`;
    return s;
  }

  function getFlowProgressMap() {
    return window.CS_FLOW_ENGINE?.readProgressMap?.() || {};
  }

  function getChecksMap() {
    try { return JSON.parse(localStorage.getItem("cyberskills_checks_v3") || "{}"); }
    catch { return {}; }
  }

  function getModuleStepStatus(itemId, doneSet) {
    const sum = window.CS_FLOW_SUMMARIES && window.CS_FLOW_SUMMARIES[itemId];
    const totalSteps = sum ? sum.steps.length : 0;
    const flowMap = getFlowProgressMap();
    const visitedArr = Array.isArray(flowMap[itemId]) ? flowMap[itemId] : [];
    const checksObj = getChecksMap()[itemId] || {};
    const checkedCnt = Object.values(checksObj).filter(Boolean).length;
    const isDone = doneSet.has(itemId);
    const isInProgress = !isDone && (visitedArr.length > 0 || checkedCnt > 0);
    return { sum, totalSteps, visitedSet: new Set(visitedArr), visitedCnt: visitedArr.length, checkedCnt, isDone, isInProgress };
  }

  function getPinnedSet() {
    const learner = window.CS_CLOUD?.getLearner?.();
    if (learner && Array.isArray(learner.customTrack)) return new Set(learner.customTrack);
    try { return new Set(JSON.parse(localStorage.getItem("cyberskills_pins_v1") || "[]")); }
    catch { return new Set(); }
  }

  async function togglePin(itemId, e) {
    e.preventDefault();
    e.stopPropagation();
    pinnedIds = getPinnedSet();
    if (pinnedIds.has(itemId)) {
      pinnedIds.delete(itemId);
      window.showCsToast?.("Removed from My Track");
    } else {
      pinnedIds.add(itemId);
      window.showCsToast?.("Pinned to My Track ✓");
    }
    const arr = [...pinnedIds];
    try { localStorage.setItem("cyberskills_pins_v1", JSON.stringify(arr)); } catch {}
    const learner = window.CS_CLOUD?.getLearner?.();
    if (learner) {
      learner.customTrack = arr;
      try {
        await fetch("/api/me/progress", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ customTrack: arr }),
        });
      } catch {}
    }
    if (typeof window.updateProgressUI === "function") window.updateProgressUI();
  }

  function mountHomeShowcase() {
    if (playgroundMounted) return;
    const wbHost = document.getElementById("home-live-workbench");
    const cat = window.CS_FLOW_CATALOG;
    if (!wbHost || !cat || !window.CS_FLOW_ENGINE) return;
    const featured = [
      cat["isc2-protocols"]?.flows?.[0],
      cat["track-1"]?.flows?.[0],
      cat["course-3"]?.flows?.[0],
      cat["course-4"]?.flows?.[0],
      cat["awareness-anatomy"]?.flows?.[0],
      cat["dataskills-medallion"]?.flows?.[0],
    ].filter(Boolean);
    if (!featured.length) return;
    playgroundMounted = true;
    window.CS_FLOW_ENGINE.mount(wbHost, {
      id: "home-showcase",
      progressKey: "home-showcase",
      kicker: "INTERACTIVE BLUEPRINT PLAYGROUND · 6 FEATURED FLOWS",
      heading: "Interactive Security, Cloud & Data Flow Showcase",
      flows: featured,
    });
  }

  window.switchHomeView = function (view) {
    activeHomeView = view;
    ["start", "playground", "curriculum"].forEach((k) => {
      const pane = document.getElementById(`home-view-${k}`);
      if (pane) pane.hidden = k !== view;
    });
    document.querySelectorAll("[data-home-view]").forEach((btn) => {
      const on = btn.getAttribute("data-home-view") === view;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    if (view === "playground") mountHomeShowcase();
  };

  window.switchDashTab = function (tab) {
    activeDashTab = tab;
    if (activeHomeView !== "curriculum") window.switchHomeView("curriculum");
    document.querySelectorAll("[data-dash-tab]").forEach((btn) => {
      const on = btn.getAttribute("data-dash-tab") === tab;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    if (typeof window.updateProgressUI === "function") window.updateProgressUI();
  };

  function getCrossStudioStats(doneSet) {
    const csItems = window.ACADEMY_PAGES.slice(1);
    const csDone = csItems.filter((p) => doneSet.has(p.id)).length;
    let deReadCnt = 0;
    try {
      const r = JSON.parse(localStorage.getItem("dataskills_read_v1") || localStorage.getItem("marsh_academy_read_v2") || "[]");
      deReadCnt = Array.isArray(r) ? r.length : 0;
    } catch {}
    let iscAns = 0;
    let iscDoneCerts = 0;
    try {
      const isc = JSON.parse(localStorage.getItem("isc2_9cert_studio_v2") || "{}");
      for (const cp of Object.values(isc.progress || {})) {
        const ans = Object.values(cp.answers || {});
        iscAns += ans.length;
        const ok = ans.filter((a) => a && a.correct).length;
        if (ans.length >= 6 && ok / ans.length >= 0.7) iscDoneCerts++;
      }
    } catch {}
    let perksCnt = 0;
    try {
      const p = JSON.parse(localStorage.getItem("cyberskills_perks_v1") || "[]");
      perksCnt = Array.isArray(p) ? p.length : 0;
    } catch {}
    const totalDone = csDone + iscDoneCerts + (deReadCnt >= 10 ? 1 : 0) + (perksCnt >= 3 ? 1 : 0);
    return { csDone, deReadCnt, iscAns, iscDoneCerts, perksCnt, totalDone, totalUnits: 23 };
  }

  function renderSpotlight(extItems) {
    const host = document.getElementById("dash-spotlight-grid");
    if (!host) return;
    const accents = {
      "awareness-24-lab": { cls: "is-red", short: "24 live scenarios + AiTM & BEC attack flows." },
      "isc2-9cert-studio": { cls: "is-blue", short: "All 9 ISC2 exam blueprints + TLS, IPsec & DNSSEC flows." },
      "dataskills-medallion": { cls: "is-green", short: "10 PySpark/SQL modules + Medallion pipeline flow." },
    };
    const flagship = extItems.filter((t) => t.id !== "benefits-claimed");
    host.replaceChildren(...flagship.map((t) => {
      const meta = accents[t.id] || { cls: "", short: t.desc };
      return el("a", { class: `dash-spot-card calm-studio-card ${meta.cls}`, href: t.href },
        el("span", { class: "dash-spot-kicker", text: `${t.num} · ${t.kind}` }),
        el("h3", { class: "dash-spot-title", text: t.title }),
        el("p", { class: "dash-spot-desc", text: meta.short }),
        el("div", { class: "dash-spot-foot" },
          el("span", { class: "dash-spot-go" }, "Open Studio", icon("arrow_forward", 16))
        )
      );
    }));
  }

  function renderMissionCard(nextItem, doneSet) {
    const st = getModuleStepStatus(nextItem.id, doneSet);
    const kicker = document.getElementById("mission-kicker");
    if (kicker) {
      kicker.textContent = st.isInProgress
        ? `CONTINUE IN PROGRESS · ${st.visitedCnt}/${st.totalSteps || 1} STEPS EXPLORED`
        : "YOUR NEXT MISSION · ~5 MIN INTERACTIVE START";
    }
    const titleEl = document.getElementById("hero-next-title");
    if (titleEl) titleEl.textContent = `${nextItem.num} · ${nextItem.title}`;
    const descEl = document.getElementById("hero-next-desc");
    if (descEl) descEl.textContent = nextItem.desc;
    const metaEl = document.getElementById("hero-next-meta");
    if (metaEl) metaEl.textContent = `${nextItem.pace} · +${nextItem.xp} XP`;
    const linkEl = document.getElementById("hero-next-link");
    if (linkEl) linkEl.href = nextItem.href;

    const heroContinue = document.getElementById("hero-continue-btn");
    if (heroContinue) heroContinue.href = nextItem.href;
    const shortNameMap = {
      "phase-0a": "Git & Secret Hygiene",
      "phase-0b": "HTTP & Pytest",
      "phase-0c": "Cloud IAM & VPC",
      "track-1": "AppSec & OWASP",
      "track-2": "CodeSec & SDLC",
      "track-3": "GRC & Audit",
      "track-4": "Terraform & CloudSec",
      "capstone": "Capstone SaaS",
      "course-1": "Cloud Principles",
      "course-2": "Risk, Hierarchy & SAIF",
      "course-3": "Identity & Crypto",
      "course-4": "SecOps & YARA-L",
    };
    const shortName = shortNameMap[nextItem.id] || nextItem.title.split(":")[0];
    const heroContinueLbl = document.getElementById("hero-continue-label");
    if (heroContinueLbl) {
      heroContinueLbl.textContent = st.isInProgress
        ? `Continue ${nextItem.num} · ${shortName}`
        : `Start ${nextItem.num} · ${shortName}`;
    }

    const stonesHost = document.getElementById("mission-stones-grid");
    if (stonesHost && st.sum && st.sum.steps.length) {
      stonesHost.replaceChildren(...st.sum.steps.map((s) => {
        const stepDone = st.isDone || st.visitedSet.has(s.num - 1);
        return el("a", {
          class: `calm-stone${stepDone ? " is-done" : ""}`,
          href: `${nextItem.href}#step=${s.num}`,
        },
          el("span", { class: "calm-stone-num", text: stepDone ? "✓" : String(s.num) }),
          el("div", { class: "calm-stone-copy" },
            el("strong", { text: s.title }),
            el("span", { text: s.sub })
          )
        );
      }));
    }
  }

  function renderIndexRow(item, doneSet) {
    const isPinned = pinnedIds.has(item.id);
    const st = getModuleStepStatus(item.id, doneSet);
    const isDone = st.isDone;
    const isExpanded = expandedRows.has(item.id);

    const pinBtn = el("button", {
      type: "button",
      class: `dash-row-pin calm-quiet-pin${isPinned ? " is-pinned" : ""}`,
      "aria-pressed": String(isPinned),
      text: isPinned ? "✓ Pinned" : "+ Track",
    });
    pinBtn.addEventListener("click", (e) => togglePin(item.id, e));

    let stepsBtn = null;
    let drawer = null;
    if (st.sum && st.totalSteps > 0) {
      stepsBtn = el("button", {
        type: "button",
        class: "dash-row-steps-btn",
        "aria-expanded": String(isExpanded),
        text: isExpanded ? "Hide ▴" : `${st.visitedCnt}/${st.totalSteps} steps ▾`,
      });
      stepsBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (expandedRows.has(item.id)) expandedRows.delete(item.id);
        else expandedRows.add(item.id);
        if (typeof window.updateProgressUI === "function") window.updateProgressUI();
      });

      drawer = el("div", { class: "dash-micro-drawer", hidden: !isExpanded },
        st.sum.steps.map((s) => {
          const stepDone = isDone || st.visitedSet.has(s.num - 1);
          return el("a", {
            class: `dash-micro-step${stepDone ? " is-done" : ""}`,
            href: `${item.href}#step=${s.num}`,
          },
            el("span", { class: "dash-micro-num", text: stepDone ? "✓" : String(s.num) }),
            el("span", { class: "dash-micro-label", text: s.title })
          );
        })
      );
    }

    const statusBadge = isDone
      ? el("span", { class: "dash-row-done", text: "✓ Complete" })
      : st.isInProgress
        ? el("span", { class: "dash-row-inprog", text: `● ${st.visitedCnt}/${st.totalSteps || 1} in progress` })
        : el("span", { class: "dash-row-pace", text: `${item.pace.split("·")[0].trim()} · +${item.xp} XP` });

    return el("div", { class: "dash-index-item" },
      el("div", { class: `dash-index-row calm-index-row${isDone ? " is-done" : ""}` },
        el("a", { class: "dash-row-main", href: item.href },
          el("span", { class: "dash-row-code", text: item.num }),
          el("div", { class: "dash-row-body" },
            el("h3", { class: "dash-row-title", text: item.title }),
            el("p", { class: "dash-row-desc calm-row-clamp", text: item.desc })
          )
        ),
        el("div", { class: "dash-row-right" },
          el("div", { class: "dash-row-meta" }, statusBadge),
          el("div", { class: "dash-row-actions" },
            stepsBtn,
            pinBtn,
            el("a", { class: "dash-row-open", href: item.href, "aria-label": `Open ${item.title}` }, icon("arrow_forward", 18))
          )
        )
      ),
      drawer
    );
  }

  window.renderDashboardState = function (doneSet, activeDaysSet, claimedSet) {
    pinnedIds = getPinnedSet();
    const items = window.ACADEMY_PAGES.slice(1);
    const extItems = window.EXTERNAL_TRACKS || [];
    const stats = getCrossStudioStats(doneSet);

    // 1. Hero Readiness Ring & Momentum Console
    const pct = Math.round((stats.totalDone / stats.totalUnits) * 100);
    const ring = document.getElementById("hero-conic-ring");
    if (ring) ring.style.setProperty("--ring-pct", `${pct}%`);
    const pctEl = document.getElementById("hero-readiness-pct");
    if (pctEl) pctEl.textContent = `${pct}%`;
    const subEl = document.getElementById("hero-readiness-sub");
    if (subEl) subEl.textContent = `${stats.totalDone} / ${stats.totalUnits} portal units complete`;

    const inProgList = items.filter((p) => getModuleStepStatus(p.id, doneSet).isInProgress);
    const splitEl = document.getElementById("hero-readiness-split");
    if (splitEl) {
      splitEl.replaceChildren(
        el("span", { class: "is-done-ct", text: `${stats.totalDone} DONE` }),
        document.createTextNode(" · "),
        el("span", { class: "is-prog-ct", text: `${inProgList.length} IN PROGRESS` })
      );
    }

    const inProgTab = document.getElementById("utab-inprog");
    if (inProgTab) inProgTab.textContent = inProgList.length > 0 ? `In Progress (${inProgList.length})` : "In Progress";

    const perksEl = document.getElementById("hero-perks-link");
    if (perksEl) perksEl.textContent = `${stats.perksCnt}/12 Free Perks`;

    const learner = window.CS_CLOUD?.getLearner?.();
    const trackNames = {
      "all": "Full Access",
      "fullstack-sec": "Full-Stack Security",
      "cloud-specialist": "Cloud Security C1–C4",
      "isc2-cert": "ISC2 9-Cert Studio",
      "data-sec": "DataSkills DE",
      "custom": "My Individual Track",
    };
    const pillEl = document.getElementById("hero-track-pill");
    if (pillEl) pillEl.textContent = trackNames[learner?.activeTrack] || "Personal Track";

    // Recommend an active In-Progress module first, else next uncompleted module
    const nextItem = inProgList[0] || items.find((p) => !doneSet.has(p.id)) || items[items.length - 1];
    renderMissionCard(nextItem, doneSet);

    // 2. Clean 3-Card Studio Grid
    renderSpotlight(extItems);

    // 3. Full Curriculum Tab
    let filtered = items;
    if (activeDashTab === "path") filtered = items.filter((p) => !p.id.startsWith("course-"));
    else if (activeDashTab === "courses") filtered = items.filter((p) => p.id.startsWith("course-"));
    else if (activeDashTab === "mytrack") filtered = items.filter((p) => pinnedIds.has(p.id));
    else if (activeDashTab === "inprog") filtered = inProgList;

    const host = document.getElementById("dash-catalog-pane");
    if (host) {
      if (activeDashTab === "inprog" && !filtered.length) {
        host.replaceChildren(
          el("div", { class: "card" },
            el("h3", { text: "No modules currently in progress" }),
            el("p", { text: "Step through any module's interactive flow or tick a checkpoint and it will automatically appear here." })
          )
        );
      } else if (activeDashTab === "mytrack" && !filtered.length) {
        host.replaceChildren(
          el("div", { class: "card" },
            el("h3", { text: "No modules pinned to My Track yet" }),
            el("p", {},
              "Click ", el("strong", { text: "+ Track" }), " on any row or open ",
              el("a", { href: "./account.html", text: "My Track Builder" }), " to curate your personal curriculum."
            )
          )
        );
      } else if (activeDashTab === "all") {
        const pathItems = filtered.filter((p) => !p.id.startsWith("course-"));
        const courseItems = filtered.filter((p) => p.id.startsWith("course-"));
        const groups = [];
        if (pathItems.length) {
          groups.push(
            el("div", { class: "dash-index-group" },
              el("div", { class: "dash-group-head" },
                el("span", { class: "dash-group-kicker", text: "12-WEEK ENGINEERING PATH · PHASE 0 → CAPSTONE" }),
                el("span", { class: "dash-group-count", text: `${pathItems.filter((p) => doneSet.has(p.id)).length}/${pathItems.length} complete` })
              ),
              el("div", { class: "dash-index-list" }, pathItems.map((p) => renderIndexRow(p, doneSet)))
            )
          );
        }
        if (courseItems.length) {
          groups.push(
            el("div", { class: "dash-index-group" },
              el("div", { class: "dash-group-head" },
                el("span", { class: "dash-group-kicker", text: "CLOUD CYBERSECURITY DEEP-DIVE SERIES · C1–C4" }),
                el("span", { class: "dash-group-count", text: `${courseItems.filter((p) => doneSet.has(p.id)).length}/${courseItems.length} complete` })
              ),
              el("div", { class: "dash-index-list" }, courseItems.map((p) => renderIndexRow(p, doneSet)))
            )
          );
        }
        host.replaceChildren(...groups);
      } else {
        host.replaceChildren(
          el("div", { class: "dash-index-list" }, filtered.map((p) => renderIndexRow(p, doneSet)))
        );
      }
    }

    // 4. Compact Momentum Dots + Skill Badges Strip
    const doneEl = document.getElementById("side-done-count");
    if (doneEl) doneEl.textContent = String(stats.csDone + (stats.deReadCnt >= 10 ? 1 : 0));

    let earnedBadges = 0;
    window.SKILL_BADGES.forEach((b) => {
      if (b.req.every((id) => window.isBadgeReqDone(id, doneSet))) earnedBadges++;
    });
    const bCountEl = document.getElementById("side-badge-count");
    if (bCountEl) bCountEl.textContent = String(Math.max(earnedBadges, claimedSet.size));
    const sNumEl = document.getElementById("side-streak-num");
    if (sNumEl) sNumEl.textContent = String(activeDaysSet.size);

    let completedHrs = 0;
    items.forEach((p) => { if (doneSet.has(p.id)) completedHrs += p.hours; });
    const minsHrs = (parseInt(localStorage.getItem("cyberskills_mins_v3") || "0", 10) || 0) / 60;
    const hrsEl = document.getElementById("side-hours-logged");
    if (hrsEl) hrsEl.textContent = `${Math.max(completedHrs, minsHrs).toFixed(1)} hrs`;

    const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
    const dotsHost = document.getElementById("side-week-dots");
    if (dotsHost) {
      dotsHost.replaceChildren(...dayLabels.map((lbl, idx) => {
        const lit = activeDaysSet.has(idx);
        return el("div", { class: "calm-day-col" },
          el("div", { class: `gs-day-dot calm-day-dot${lit ? " lit" : ""}`, text: lit ? "✓" : "" }),
          el("span", { class: "dash-day-lbl", text: lbl })
        );
      }));
    }

    const badgesHost = document.getElementById("side-badges-grid");
    if (badgesHost) {
      badgesHost.replaceChildren(...window.SKILL_BADGES.map((b) => {
        const doneReq = b.req.filter((id) => window.isBadgeReqDone(id, doneSet)).length;
        const bPct = Math.round((doneReq / b.req.length) * 100);
        const unlocked = doneReq === b.req.length;
        const isClaimed = claimedSet.has(b.id);

        let footerNode;
        if (unlocked) {
          if (isClaimed) {
            footerNode = el("span", { class: "badge badge-emerald dash-badge-pill", text: "✓ Claimed" });
          } else {
            const btn = el("button", { type: "button", class: "action-btn primary dash-claim-btn", text: "Claim" });
            btn.addEventListener("click", () => window.claimSkillBadge?.(b.id));
            footerNode = btn;
          }
        } else {
          footerNode = el("div", { class: "calm-badge-prog" },
            el("div", { class: "dash-badge-bar" },
              el("div", { class: "dash-badge-fill", style: { width: `${bPct}%` } })
            ),
            el("span", { class: "dash-day-lbl", text: `${doneReq}/${b.req.length}` })
          );
        }

        return el("div", { class: "calm-badge-card" },
          el("div", { class: "calm-badge-ico", style: { background: b.bg, color: b.color } }, icon(b.icon, 18)),
          el("div", { class: "calm-badge-body" },
            el("div", { class: "dash-badge-name", text: b.title }),
            footerNode
          )
        );
      }));
    }
  };

  document.querySelectorAll("[data-home-view]").forEach((btn) => {
    btn.addEventListener("click", () => window.switchHomeView(btn.getAttribute("data-home-view")));
  });
  document.querySelectorAll("[data-jump-view]").forEach((btn) => {
    btn.addEventListener("click", () => window.switchHomeView(btn.getAttribute("data-jump-view")));
  });
  document.getElementById("hero-try-flow-btn")?.addEventListener("click", () => {
    window.switchHomeView("playground");
  });
  document.querySelectorAll("[data-dash-tab]").forEach((btn) => {
    btn.addEventListener("click", () => window.switchDashTab(btn.getAttribute("data-dash-tab")));
  });

  document.getElementById("pace-slider")?.addEventListener("input", (e) => {
    const hrs = parseFloat(e.target.value);
    document.getElementById("pace-hrs-val").textContent = `${hrs.toFixed(1)} hours / week`;
    document.getElementById("pace-weeks-badge").textContent = `Core Path: ~${Math.max(5, Math.round(80 / hrs))} wks · Full Mastery: ~${Math.max(8, Math.round(113 / hrs))} wks`;
    document.getElementById("s1-hrs").textContent = `${(hrs * 0.32).toFixed(1)} hrs`;
    document.getElementById("s2-hrs").textContent = `${(hrs * 0.43).toFixed(1)} hrs`;
    document.getElementById("s3-hrs").textContent = `${(hrs * 0.25).toFixed(1)} hrs`;
  });

  window.addEventListener("cs-flow-progress", () => {
    if (typeof window.updateProgressUI === "function") window.updateProgressUI();
  });
  window.addEventListener("cs-cloud-ready", () => {
    if (typeof window.updateProgressUI === "function") window.updateProgressUI();
  });
  window.initAcademyPage("hub");
})();
