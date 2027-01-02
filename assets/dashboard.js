/* ==========================================================================
   CyberSkills Learning Home Dashboard v3.1 (Spotlight + Hairline Index)
   Strict CSP — Zero innerHTML / inline JS · Mobile 390px+
   ========================================================================== */

(function () {
  "use strict";

  let activeDashTab = "all";
  let pinnedIds = new Set();

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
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

  window.switchDashTab = function (tab) {
    activeDashTab = tab;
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
      const r = JSON.parse(localStorage.getItem("dataskills_read_v1") || "[]");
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

  function renderSpotlight(extItems, perksCnt) {
    const host = document.getElementById("dash-spotlight-grid");
    if (!host) return;
    const accents = {
      "awareness-24-lab": "is-red",
      "isc2-9cert-studio": "is-blue",
      "dataskills-medallion": "is-green",
    };
    const flagship = extItems.filter((t) => t.id !== "benefits-claimed");
    host.replaceChildren(...flagship.map((t) => {
      const pinId = t.id === "dataskills-medallion" ? "dataskills-track" : t.id;
      const isPinned = pinnedIds.has(pinId);
      const pinBtn = el("button", {
        type: "button",
        class: `gs-pin-btn${isPinned ? " is-pinned" : ""}`,
        "data-pin-card": pinId,
        text: isPinned ? "✓ Pinned" : "+ My Track",
      });
      pinBtn.addEventListener("click", (e) => togglePin(pinId, e));

      return el("a", { class: `dash-spot-card ${accents[t.id] || ""}`, href: t.href },
        el("div", { class: "dash-spot-top" },
          el("span", { class: "dash-spot-kicker", text: `${t.num} · ${t.kind}` }),
          pinBtn
        ),
        el("h3", { class: "dash-spot-title", text: t.title }),
        el("p", { class: "dash-spot-desc", text: t.desc }),
        el("div", { class: "dash-spot-foot" },
          el("span", { class: "dash-spot-meta", text: t.pace }),
          el("span", { class: "dash-spot-go" }, "Launch", icon("arrow_forward", 16))
        )
      );
    }));

    const perksPill = document.getElementById("dash-perks-pill");
    if (perksPill) perksPill.textContent = `Free Perks (${perksCnt}/12 claimed) · ₹0/mo →`;
  }

  function renderIndexRow(item, doneSet) {
    const isPinned = pinnedIds.has(item.id);
    const isDone = doneSet.has(item.id);

    const pinBtn = el("button", {
      type: "button",
      class: `dash-row-pin${isPinned ? " is-pinned" : ""}`,
      "aria-pressed": String(isPinned),
      text: isPinned ? "✓ Pinned" : "+ Track",
    });
    pinBtn.addEventListener("click", (e) => togglePin(item.id, e));

    const metaBits = [
      el("span", { class: "dash-row-pace", text: item.pace }),
      el("span", { class: "dash-row-xp", text: `+${item.xp} XP` }),
    ];
    if (isDone) metaBits.unshift(el("span", { class: "dash-row-done", text: "✓ Done" }));

    return el("div", { class: `dash-index-row${isDone ? " is-done" : ""}` },
      el("a", { class: "dash-row-main", href: item.href },
        el("span", { class: "dash-row-code", text: item.num }),
        el("div", { class: "dash-row-body" },
          el("div", { class: "dash-row-title-line" },
            el("h3", { class: "dash-row-title", text: item.title }),
            el("span", { class: "dash-row-kind", text: item.kind })
          ),
          el("p", { class: "dash-row-desc", text: item.desc })
        )
      ),
      el("div", { class: "dash-row-right" },
        el("div", { class: "dash-row-meta" }, metaBits),
        el("div", { class: "dash-row-actions" },
          pinBtn,
          el("a", { class: "dash-row-open", href: item.href, "aria-label": `Open ${item.title}` }, icon("arrow_forward", 18))
        )
      )
    );
  }

  window.renderDashboardState = function (doneSet, activeDaysSet, claimedSet) {
    pinnedIds = getPinnedSet();
    const items = window.ACADEMY_PAGES.slice(1);
    const extItems = window.EXTERNAL_TRACKS || [];
    const stats = getCrossStudioStats(doneSet);

    // 1. Hero Readiness Ring & Next Recommendation
    const pct = Math.round((stats.totalDone / stats.totalUnits) * 100);
    const ring = document.getElementById("hero-conic-ring");
    if (ring) ring.style.setProperty("--ring-pct", `${pct}%`);
    const pctEl = document.getElementById("hero-readiness-pct");
    if (pctEl) pctEl.textContent = `${pct}%`;
    const subEl = document.getElementById("hero-readiness-sub");
    if (subEl) subEl.textContent = `${stats.totalDone} / ${stats.totalUnits} portal units complete`;
    const perksEl = document.getElementById("hero-perks-link");
    if (perksEl) perksEl.textContent = `${stats.perksCnt}/12 Perks Claimed`;

    const learner = window.CS_CLOUD?.getLearner?.();
    const trackNames = {
      "all": "Everything · Full Access",
      "fullstack-sec": "Full-Stack Security",
      "cloud-specialist": "Cloud Security C1–C4",
      "isc2-cert": "ISC2 9-Cert Studio",
      "data-sec": "DataSkills DE",
      "custom": "My Individual Track",
    };
    const pillEl = document.getElementById("hero-track-pill");
    if (pillEl) pillEl.textContent = trackNames[learner?.activeTrack] || "Personal Track";

    const nextItem = items.find((p) => !doneSet.has(p.id)) || items[items.length - 1];
    const nextTitle = document.getElementById("hero-next-title");
    if (nextTitle) nextTitle.textContent = `${nextItem.num} · ${nextItem.title}`;
    const nextMeta = document.getElementById("hero-next-meta");
    if (nextMeta) nextMeta.textContent = `${nextItem.pace} · +${nextItem.xp} XP`;
    const nextLink = document.getElementById("hero-next-link");
    if (nextLink) nextLink.href = nextItem.href;

    const heroContinue = document.getElementById("hero-continue-btn");
    if (heroContinue) heroContinue.href = nextItem.href;
    const heroContinueLbl = document.getElementById("hero-continue-label");
    if (heroContinueLbl) heroContinueLbl.textContent = `Resume ${nextItem.num}`;

    // 2. Flagship Spotlight
    renderSpotlight(extItems, stats.perksCnt);

    // 3. Hairline Curriculum Index
    let filtered = items;
    if (activeDashTab === "path") filtered = items.filter((p) => !p.id.startsWith("course-"));
    else if (activeDashTab === "courses") filtered = items.filter((p) => p.id.startsWith("course-"));
    else if (activeDashTab === "mytrack") filtered = items.filter((p) => pinnedIds.has(p.id));

    const host = document.getElementById("dash-catalog-pane");
    if (host) {
      if (activeDashTab === "mytrack" && !filtered.length) {
        host.replaceChildren(
          el("div", { class: "card" },
            el("h3", { text: "No modules pinned to My Track yet" }),
            el("p", {},
              "Click ",
              el("strong", { text: "+ Track" }),
              " on any row or open ",
              el("a", { href: "./account.html", text: "My Individual Track Builder" }),
              " to curate your personal curriculum."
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

    // 4. Streak & 5 Skill Badges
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

    const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const dotsHost = document.getElementById("side-week-dots");
    if (dotsHost) {
      dotsHost.replaceChildren(...dayLabels.map((lbl, idx) => {
        const lit = activeDaysSet.has(idx);
        return el("div", {},
          el("div", { class: `gs-day-dot${lit ? " lit" : ""}`, text: lit ? "✓" : "" }),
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
            const btn = el("button", {
              type: "button",
              class: "action-btn primary dash-claim-btn",
              text: "✓ Claim",
            });
            btn.addEventListener("click", () => window.claimSkillBadge?.(b.id));
            footerNode = btn;
          }
        } else {
          footerNode = el("div", {},
            el("div", { class: "dash-badge-bar" },
              el("div", { class: "dash-badge-fill", style: { width: `${bPct}%` } })
            ),
            el("span", { class: "dash-day-lbl", text: `${doneReq}/${b.req.length} done` })
          );
        }

        return el("div", { class: "gs-badge-tile" },
          el("div", { class: "gs-diamond", style: { background: b.bg, color: b.color } }, icon(b.icon)),
          el("div", { class: "dash-badge-name", text: b.title }),
          footerNode
        );
      }));
    }
  };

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

  window.addEventListener("cs-cloud-ready", () => {
    if (typeof window.updateProgressUI === "function") window.updateProgressUI();
  });
  window.initAcademyPage("hub");
})();
