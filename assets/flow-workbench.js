/* ==========================================================================
   CyberSkills Interactive Flow Workbench Engine (v1.0)
   - Animated SVG Blueprint Topology + UML Sequence Swimlanes
   - Play / Step / Prev / Reset / Speed (0.5x - 2x)
   - In-Place Encapsulation & Field/Payload Inspector
   - Automatic Micro-Step Progress Persistence (localStorage + Cloud Sync)
   - Strict CSP: Zero innerHTML · Zero inline handlers · Pure DOM / SVG NS
   ========================================================================== */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const STORAGE_KEY = "cyberskills_flow_steps_v1";
  const SPEEDS = [0.5, 1, 1.5, 2];

  const COLOR_HEX = {
    blue: "#4c8df6",
    green: "#34a853",
    amber: "#f9ab00",
    purple: "#a855f7",
    red: "#ea4335",
    gray: "#64748b",
  };

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
        else if (k === "hidden") node.hidden = Boolean(v);
        else if (k === "disabled") node.disabled = Boolean(v);
        else node.setAttribute(k, v === true ? "" : String(v));
      }
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function svgEl(tag, attrs, ...children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs && typeof attrs === "object") {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "text") node.textContent = String(v);
        else node.setAttribute(k, String(v));
      }
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function makeIcon(paths, size = 16) {
    const s = svgEl("svg", {
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    });
    paths.forEach((d) => s.appendChild(svgEl("path", { d })));
    return s;
  }

  const ICONS = {
    cube: ["M12 2 3 7v10l9 5 9-5V7l-9-5Z", "M3 7l9 5 9-5", "M12 22V12"],
    sidebar: ["M3 4h18v16H3z", "M9 4v16"],
    focus: ["M4 4h16v16H4z", "M9 9h6v6H9z"],
    expand: ["M15 3h6v6", "M9 21H3v-6", "M21 3l-7 7", "M3 21l7-7"],
    play: ["M6 4l14 8-14 8V4z"],
    pause: ["M6 4h4v16H6z", "M14 4h4v16h-4z"],
    step: ["M5 4l10 8-10 8V4z", "M19 5v14"],
    prev: ["M15 18l-6-6 6-6"],
    next: ["M9 18l6-6-6-6"],
    reset: ["M3 12a9 9 0 1 0 3-6.7L3 8", "M3 3v5h5"],
    close: ["M18 6 6 18", "M6 6l12 12"],
  };

  function readProgressMap() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch {
      return {};
    }
  }

  function recordStepVisited(progressKey, stepIdx) {
    if (!progressKey || stepIdx < 0) return;
    const map = readProgressMap();
    const list = Array.isArray(map[progressKey]) ? map[progressKey] : [];
    if (!list.includes(stepIdx)) {
      list.push(stepIdx);
      list.sort((a, b) => a - b);
      map[progressKey] = list;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      } catch {}
      window.dispatchEvent(new CustomEvent("cs-flow-progress", { detail: { key: progressKey, visited: list } }));
      window.CS_CLOUD?.schedulePush?.();
    }
  }

  function getVisitedSet(progressKey) {
    const map = readProgressMap();
    return new Set(Array.isArray(map[progressKey]) ? map[progressKey] : []);
  }

  function nodeGlyphPaths(kind) {
    switch (kind) {
      case "client":
      case "browser":
        return ["M4 6h16v10H4z", "M2 19h20"];
      case "attacker":
        return ["M12 2 3 7v5c0 5 3.8 9.2 9 10 5.2-.8 9-5 9-10V7l-9-5Z", "M9.5 9.5 14.5 14.5", "M14.5 9.5 9.5 14.5"];
      case "shield":
      case "waf":
        return ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z", "m9 12 2 2 4-4"];
      case "key":
      case "kms":
        return ["M14.5 9.5a4.5 4.5 0 1 0-6.36 4.1L3 18.7V21h2.3l1.7-1.7h2v-2l1.4-1.4a4.5 4.5 0 0 0 4.1-6.4Z"];
      case "db":
      case "bucket":
        return ["M12 3c-4.5 0-8 1.3-8 3v12c0 1.7 3.5 3 8 3s8-1.3 8-3V6c0-1.7-3.5-3-8-3Z", "M4 12c0 1.7 3.5 3 8 3s8-1.3 8-3"];
      case "siem":
        return ["M3 12h4l3-7 4 14 3-7h4"];
      case "git":
        return ["M6 3v12", "M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M18 9a9 9 0 0 1-9 9"];
      case "cloud":
        return ["M17.5 19H7a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8Z"];
      default:
        return ["M4 5h16v6H4z", "M4 13h16v6H4z"];
    }
  }

  function createWorkbench(host, groupConfig) {
    if (!host || !groupConfig || !Array.isArray(groupConfig.flows) || !groupConfig.flows.length) return null;

    const state = {
      flowIdx: 0,
      modeIdx: 0,
      stepIdx: -1, // -1 = overview state
      packetIdx: -1, // active highlighted row in bottom table
      inspectedIdx: -1, // >= 0 means in-place inspector open
      inspectedSegIdx: 0,
      viewMode: "network", // "network" | "sequence"
      hideSteps: false,
      diagramOnly: false,
      fullscreen: false,
      playing: false,
      speedIdx: 1,
      timer: null,
    };

    const shell = el("section", {
      class: "fw-shell",
      "aria-label": groupConfig.heading || "Interactive Flow Workbench",
      tabindex: "-1",
    });

    function curFlow() {
      return groupConfig.flows[state.flowIdx] || groupConfig.flows[0];
    }

    function curVariant() {
      const f = curFlow();
      if (Array.isArray(f.modes) && f.modes.length) {
        return f.modes[state.modeIdx] || f.modes[0];
      }
      return f;
    }

    function progressKey() {
      return groupConfig.progressKey || curFlow().id;
    }

    function stopPlayback() {
      state.playing = false;
      if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
      }
    }

    function activateStep(idx, opts = {}) {
      const variant = curVariant();
      const steps = variant.steps || [];
      if (idx < 0 || idx >= steps.length) {
        state.stepIdx = -1;
        state.packetIdx = -1;
        if (!opts.keepInspector) state.inspectedIdx = -1;
        render();
        return;
      }
      state.stepIdx = idx;
      if (!opts.keepInspector) state.inspectedIdx = -1;
      const evts = variant.events || [];
      const matchedPkt = evts.findIndex((e) => e.step === idx);
      state.packetIdx = matchedPkt >= 0 ? matchedPkt : Math.min(idx, evts.length - 1);
      recordStepVisited(progressKey(), idx);
      render();
    }

    function stepForward() {
      const steps = curVariant().steps || [];
      if (!steps.length) return;
      if (state.stepIdx < steps.length - 1) {
        activateStep(state.stepIdx + 1);
      } else {
        stopPlayback();
        render();
      }
    }

    function stepBack() {
      if (state.inspectedIdx >= 0) {
        inspectPacket(Math.max(0, state.inspectedIdx - 1));
        return;
      }
      if (state.stepIdx > 0) activateStep(state.stepIdx - 1);
      else activateStep(-1);
    }

    function stepOnePacket() {
      const evts = curVariant().events || [];
      if (!evts.length) return;
      const nextPkt = state.packetIdx < evts.length - 1 ? state.packetIdx + 1 : 0;
      state.packetIdx = nextPkt;
      const st = evts[nextPkt].step;
      if (typeof st === "number") {
        state.stepIdx = st;
        recordStepVisited(progressKey(), st);
      }
      render();
    }

    function togglePlay() {
      if (state.playing) {
        stopPlayback();
        render();
        return;
      }
      const steps = curVariant().steps || [];
      if (!steps.length) return;
      state.inspectedIdx = -1;
      state.playing = true;
      if (state.stepIdx < 0 || state.stepIdx >= steps.length - 1) {
        activateStep(0);
      } else {
        render();
      }
      const ms = Math.round(2100 / SPEEDS[state.speedIdx]);
      state.timer = setInterval(() => {
        const s = curVariant().steps || [];
        if (state.stepIdx < s.length - 1) {
          activateStep(state.stepIdx + 1);
        } else {
          stopPlayback();
          render();
        }
      }, ms);
    }

    function resetFlow() {
      stopPlayback();
      state.stepIdx = -1;
      state.packetIdx = -1;
      state.inspectedIdx = -1;
      render();
    }

    function cycleSpeed(delta = 1) {
      state.speedIdx = (state.speedIdx + delta + SPEEDS.length) % SPEEDS.length;
      if (state.playing) {
        stopPlayback();
        togglePlay();
      } else {
        render();
      }
    }

    function inspectPacket(pktIdx) {
      const evts = curVariant().events || [];
      if (pktIdx < 0 || pktIdx >= evts.length) return;
      stopPlayback();
      state.inspectedIdx = pktIdx;
      state.inspectedSegIdx = 0;
      state.packetIdx = pktIdx;
      if (typeof evts[pktIdx].step === "number") {
        state.stepIdx = evts[pktIdx].step;
        recordStepVisited(progressKey(), evts[pktIdx].step);
      }
      render();
    }

    function closeInspector() {
      state.inspectedIdx = -1;
      render();
    }

    function buildNetworkSvg(variant) {
      const nodes = variant.nodes || [];
      const evts = variant.events || [];
      const activeEvt = state.packetIdx >= 0 ? evts[state.packetIdx] : null;
      const count = nodes.length || 1;
      const W = count >= 5 ? 640 : 580;
      const H = 276;
      const svg = svgEl("svg", {
        class: "fw-svg",
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": `${curFlow().title} interactive topology`,
      });

      const defs = svgEl("defs");
      Object.entries(COLOR_HEX).forEach(([name, hex]) => {
        const m = svgEl("marker", {
          id: `fw-arr-${groupConfig.id}-${name}`,
          viewBox: "0 0 10 10",
          refX: "8",
          refY: "5",
          markerWidth: "6",
          markerHeight: "6",
          orient: "auto-start-reverse",
        });
        m.appendChild(svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: hex }));
        defs.appendChild(m);
      });
      svg.appendChild(defs);

      // Compute node coordinates evenly across canvas (staggered slightly for isometric depth)
      const padX = count >= 5 ? 66 : 82;
      const spanX = count > 1 ? (W - padX * 2) / (count - 1) : 0;
      const pos = {};
      nodes.forEach((n, i) => {
        const cx = count > 1 ? Math.round(padX + i * spanX) : W / 2;
        const cy = i % 2 === 0 ? 152 : 136;
        pos[n.id] = { x: cx, y: cy, idx: i };
      });

      // Base structural backbone links between adjacent nodes
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = pos[nodes[i].id];
        const b = pos[nodes[i + 1].id];
        svg.appendChild(svgEl("line", {
          class: "fw-edge-line",
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
        }));
      }

      // Draw active event animated path (save callout to append on top of nodes)
      let pendingCallout = null;
      if (activeEvt && pos[activeEvt.from] && pos[activeEvt.to]) {
        const a = pos[activeEvt.from];
        const b = pos[activeEvt.to];
        const colKey = activeEvt.color || "blue";
        const hex = COLOR_HEX[colKey] || COLOR_HEX.blue;
        const selfLoop = activeEvt.from === activeEvt.to;
        const pathId = `fw-path-${groupConfig.id}-${state.packetIdx}`;
        let d;
        let midX;
        let midY;

        if (selfLoop) {
          d = `M ${a.x - 16} ${a.y - 36} C ${a.x - 42} ${a.y - 88}, ${a.x + 42} ${a.y - 88}, ${a.x + 16} ${a.y - 36}`;
          midX = a.x;
          midY = a.y - 96;
        } else {
          const arcLift = Math.abs(b.x - a.x) > 260 ? 64 : 42;
          const dirSign = b.x >= a.x ? -1 : 1;
          midX = Math.round((a.x + b.x) / 2);
          midY = Math.round((a.y + b.y) / 2 + dirSign * arcLift);
          d = `M ${a.x} ${a.y} Q ${midX} ${midY} ${b.x} ${b.y}`;
        }

        svg.appendChild(svgEl("path", {
          id: pathId,
          class: "fw-edge-active",
          d,
          stroke: hex,
          "marker-end": `url(#fw-arr-${groupConfig.id}-${colKey})`,
        }));

        // Animated glowing packet orb
        const orb = svgEl("circle", { r: "5.5", fill: hex });
        const anim = svgEl("animateMotion", {
          dur: `${(1.35 / SPEEDS[state.speedIdx]).toFixed(2)}s`,
          repeatCount: "indefinite",
        });
        const mpath = svgEl("mpath", { href: `#${pathId}` });
        anim.appendChild(mpath);
        orb.appendChild(anim);
        svg.appendChild(orb);

        // Floating Callout Pill positioned cleanly clear of node boxes
        const label = activeEvt.callout || activeEvt.info || "";
        const shortLabel = label.length > 36 ? label.slice(0, 35) + "…" : label;
        const subText = `${activeEvt.proto} · ${activeEvt.size || activeEvt.time}`;
        const boxW = Math.min(264, Math.max(150, shortLabel.length * 6.8 + 26));
        const boxX = Math.max(12, Math.min(W - boxW - 12, midX - boxW / 2));
        const goingRight = b.x >= a.x;
        const boxY = selfLoop
          ? 12
          : goingRight
            ? 14
            : H - 52;

        const callG = svgEl("g", { class: "fw-callout" });
        callG.appendChild(svgEl("rect", {
          class: "fw-callout-bg",
          x: boxX,
          y: boxY,
          width: boxW,
          height: 40,
          rx: 8,
          stroke: hex,
        }));
        callG.appendChild(svgEl("text", {
          class: "fw-callout-title",
          x: boxX + 10,
          y: boxY + 16,
          text: shortLabel,
        }));
        callG.appendChild(svgEl("text", {
          class: "fw-callout-sub",
          x: boxX + 10,
          y: boxY + 31,
          text: subText,
        }));
        pendingCallout = callG;
      }

      // Draw Blueprint Nodes
      const boxW = count >= 5 ? 116 : (count === 4 ? 128 : 146);
      const boxH = 82;
      nodes.forEach((n) => {
        const p = pos[n.id];
        const isSrc = activeEvt && activeEvt.from === n.id;
        const isDst = activeEvt && activeEvt.to === n.id;
        const isHot = isSrc || isDst;
        let cls = "fw-node";
        if (isHot) {
          if (activeEvt.color === "red") cls += " is-alert";
          else if (activeEvt.color === "green") cls += " is-safe";
          else cls += " is-active";
        }
        const g = svgEl("g", { class: cls, transform: `translate(${p.x - boxW / 2}, ${p.y - boxH / 2})` });

        // Active halo pulse ring
        if (isHot) {
          const haloCol = activeEvt.color === "red" ? COLOR_HEX.red : activeEvt.color === "green" ? COLOR_HEX.green : COLOR_HEX.blue;
          g.appendChild(svgEl("rect", {
            x: -5,
            y: -5,
            width: boxW + 10,
            height: boxH + 10,
            rx: 15,
            fill: "none",
            stroke: haloCol,
            "stroke-opacity": "0.35",
            "stroke-width": "2",
          }));
        }

        // Isometric offset shadow frame
        g.appendChild(svgEl("rect", {
          x: 4,
          y: 4,
          width: boxW,
          height: boxH,
          rx: 12,
          fill: "none",
          stroke: "rgba(138, 180, 248, 0.16)",
          "stroke-width": "1",
        }));

        g.appendChild(svgEl("rect", {
          class: "fw-node-box",
          x: 0,
          y: 0,
          width: boxW,
          height: boxH,
          rx: 12,
        }));

        // Small Blueprint Glyph inside top center of card
        const iconG = svgEl("g", {
          transform: `translate(${boxW / 2 - 9}, 8) scale(0.75)`,
          fill: "none",
          stroke: isHot ? (COLOR_HEX[activeEvt.color] || COLOR_HEX.blue) : "#8ab4f8",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        });
        nodeGlyphPaths(n.kind).forEach((d) => iconG.appendChild(svgEl("path", { d })));
        g.appendChild(iconG);

        g.appendChild(svgEl("text", {
          class: "fw-node-title",
          x: boxW / 2,
          y: 47,
          "text-anchor": "middle",
          text: n.label,
        }));
        g.appendChild(svgEl("text", {
          class: "fw-node-sub",
          x: boxW / 2,
          y: 65,
          "text-anchor": "middle",
          text: n.sub || "",
        }));

        svg.appendChild(g);
      });

      if (pendingCallout) svg.appendChild(pendingCallout);

      return svg;
    }

    function buildSequenceSvg(variant) {
      const nodes = variant.nodes || [];
      const evts = variant.events || [];
      const count = nodes.length || 1;
      const W = 720;
      const rowH = 38;
      const topY = 48;
      const H = Math.max(250, topY + evts.length * rowH + 26);

      const svg = svgEl("svg", {
        class: "fw-svg",
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": `${curFlow().title} UML sequence diagram`,
      });

      const defs = svgEl("defs");
      Object.entries(COLOR_HEX).forEach(([name, hex]) => {
        const m = svgEl("marker", {
          id: `fw-seq-arr-${groupConfig.id}-${name}`,
          viewBox: "0 0 10 10",
          refX: "8",
          refY: "5",
          markerWidth: "6",
          markerHeight: "6",
          orient: "auto-start-reverse",
        });
        m.appendChild(svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: hex }));
        defs.appendChild(m);
      });
      svg.appendChild(defs);

      const padX = 88;
      const spanX = count > 1 ? (W - padX * 2) / (count - 1) : 0;
      const laneX = {};
      nodes.forEach((n, i) => {
        const x = count > 1 ? Math.round(padX + i * spanX) : W / 2;
        laneX[n.id] = x;

        svg.appendChild(svgEl("rect", {
          class: "fw-node-box",
          x: x - 52,
          y: 8,
          width: 104,
          height: 30,
          rx: 7,
        }));
        svg.appendChild(svgEl("text", {
          class: "fw-node-title",
          x,
          y: 27,
          "text-anchor": "middle",
          text: n.label,
        }));
        svg.appendChild(svgEl("line", {
          class: "fw-seq-lane",
          x1: x,
          y1: 38,
          x2: x,
          y2: H - 12,
        }));
      });

      evts.forEach((evt, idx) => {
        const y = topY + idx * rowH + 18;
        const x1 = laneX[evt.from] ?? padX;
        const x2 = laneX[evt.to] ?? (W - padX);
        const colKey = evt.color || "blue";
        const hex = COLOR_HEX[colKey] || COLOR_HEX.blue;
        const isHot = idx === state.packetIdx;

        const rowG = svgEl("g", { class: "fw-seq-row" });
        rowG.addEventListener("click", () => inspectPacket(idx));

        if (isHot) {
          rowG.appendChild(svgEl("rect", {
            x: 8,
            y: y - 16,
            width: W - 16,
            height: 32,
            rx: 6,
            fill: hex,
            "fill-opacity": "0.14",
          }));
        }

        // Time stamp on left margin
        rowG.appendChild(svgEl("text", {
          class: "fw-seq-time",
          x: 14,
          y: y + 4,
          text: evt.time,
        }));

        if (x1 === x2) {
          rowG.appendChild(svgEl("path", {
            d: `M ${x1} ${y - 6} C ${x1 + 38} ${y - 10}, ${x1 + 38} ${y + 10}, ${x1 + 4} ${y + 6}`,
            fill: "none",
            stroke: hex,
            "stroke-width": isHot ? "2.5" : "1.8",
            "marker-end": `url(#fw-seq-arr-${groupConfig.id}-${colKey})`,
          }));
          rowG.appendChild(svgEl("text", {
            class: "fw-seq-label",
            x: x1 + 42,
            y: y + 3,
            text: `${idx + 1}. ${evt.callout || evt.info}`.slice(0, 42),
          }));
        } else {
          // Slight time slope like Protocol Explorer's Sequence View
          rowG.appendChild(svgEl("line", {
            x1,
            y1: y - 3,
            x2,
            y2: y + 5,
            stroke: hex,
            "stroke-width": isHot ? "2.6" : "1.8",
            "marker-end": `url(#fw-seq-arr-${groupConfig.id}-${colKey})`,
          }));
          const midX = (x1 + x2) / 2;
          const lbl = `${idx + 1}. ${evt.callout || evt.info}`;
          rowG.appendChild(svgEl("text", {
            class: "fw-seq-label",
            x: midX,
            y: y - 6,
            "text-anchor": "middle",
            text: lbl.length > 44 ? lbl.slice(0, 43) + "…" : lbl,
          }));
        }

        svg.appendChild(rowG);
      });

      return svg;
    }

    function buildInspector(variant) {
      const evts = variant.events || [];
      const evt = evts[state.inspectedIdx];
      if (!evt) return el("div");

      const layers = Array.isArray(evt.layers) && evt.layers.length
        ? evt.layers
        : [{
            name: evt.proto || "Payload",
            bytes: evt.size || "—",
            weight: 100,
            color: evt.color || "blue",
            fields: [
              { k: "Source → Target", v: `${evt.src} → ${evt.dst}`, note: "Flow endpoints for this step." },
              { k: "Event Summary", v: evt.info, note: "Click Prev/Next to walk adjacent packets." },
            ],
            raw: evt.raw || `${evt.proto} ${evt.info}`,
          }];

      const selIdx = Math.min(state.inspectedSegIdx, layers.length - 1);
      const totalWeight = layers.reduce((acc, l) => acc + (Number(l.weight) || 20), 0) || 100;

      const prevBtn = el("button", { type: "button", class: "fw-icon-btn", title: "Previous packet (←)", "aria-label": "Previous packet", disabled: state.inspectedIdx <= 0 }, makeIcon(ICONS.prev, 14));
      prevBtn.addEventListener("click", () => inspectPacket(state.inspectedIdx - 1));
      const nextBtn = el("button", { type: "button", class: "fw-icon-btn", title: "Next packet (→)", "aria-label": "Next packet", disabled: state.inspectedIdx >= evts.length - 1 }, makeIcon(ICONS.next, 14));
      nextBtn.addEventListener("click", () => inspectPacket(state.inspectedIdx + 1));
      const closeBtn = el("button", { type: "button", class: "fw-icon-btn", title: "Close inspector (Esc)", "aria-label": "Close inspector" }, makeIcon(ICONS.close, 14));
      closeBtn.addEventListener("click", closeInspector);

      const encapBar = el("div", { class: "fw-encap-bar", role: "tablist", "aria-label": "Layer breakdown" },
        layers.map((ly, idx) => {
          const pct = Math.max(14, Math.round(((Number(ly.weight) || 20) / totalWeight) * 100));
          const btn = el("button", {
            type: "button",
            class: `fw-encap-seg fw-c-${ly.color || "blue"}${idx === selIdx ? " is-selected" : ""}`,
            style: { flex: `${pct} 1 0` },
            text: `${ly.name}${ly.bytes ? " " + ly.bytes : ""}`,
          });
          btn.addEventListener("click", () => {
            state.inspectedSegIdx = idx;
            render();
          });
          return btn;
        })
      );

      const fieldsPane = el("div", { class: "fw-insp-fields" },
        layers.map((ly, idx) =>
          el("div", { class: `fw-layer-group${idx === selIdx ? " is-selected" : ""}` },
            el("div", { class: "fw-layer-group-head" },
              el("span", {},
                el("span", { class: `fw-layer-dot fw-c-${ly.color || "blue"}` }),
                ly.name
              ),
              el("span", { class: `fw-t-${ly.color || "blue"}`, text: ly.bytes || "" })
            ),
            ...(ly.fields || []).map((f) =>
              el("div", { class: "fw-field-row" },
                el("div", { class: "fw-field-top" },
                  el("span", { class: "fw-field-key", text: f.k }),
                  el("span", { class: "fw-field-val" },
                    f.v,
                    f.tag ? el("span", { class: `fw-field-tag${f.tagTone ? " is-" + f.tagTone : ""}`, text: f.tag }) : null
                  )
                ),
                f.note ? el("div", { class: "fw-field-note", text: f.note }) : null
              )
            )
          )
        )
      );

      const rawPane = el("div", { class: "fw-insp-raw" },
        el("div", { class: "fw-raw-label" },
          el("span", { text: "LAYER-COLORED PAYLOAD / WIRE VIEW" }),
          el("span", { text: evt.size || evt.proto })
        ),
        el("pre", { class: "fw-raw-pre" },
          layers.map((ly) =>
            el("span", {
              class: `fw-raw-seg fw-raw-c-${ly.color || "blue"}`,
              text: `[${ly.name}] ${ly.raw || ""}`,
            })
          )
        )
      );

      return el("div", { class: "fw-inspector" },
        el("div", { class: "fw-insp-head" },
          el("div", { class: "fw-insp-summary" },
            el("span", { class: `fw-insp-num fw-c-${evt.color || "blue"}`, text: String(state.inspectedIdx + 1) }),
            el("strong", { text: `${evt.time} · ${evt.src} → ${evt.dst}` }),
            el("span", { class: `fw-t-${evt.color || "blue"}`, text: `${evt.proto} · ${evt.size}` })
          ),
          el("div", { class: "fw-insp-nav" }, prevBtn, nextBtn, closeBtn)
        ),
        el("div", { class: "fw-encap-wrap" },
          el("div", { class: "fw-encap-note", text: evt.vantage || "Click any layer segment to highlight decoded fields & payload" }),
          encapBar
        ),
        el("div", { class: "fw-insp-grid" }, fieldsPane, rawPane)
      );
    }

    function render() {
      const flow = curFlow();
      const variant = curVariant();
      const steps = variant.steps || [];
      const evts = variant.events || [];
      const visited = getVisitedSet(progressKey());
      const activeStep = state.stepIdx >= 0 ? steps[state.stepIdx] : null;
      const activeEvt = state.packetIdx >= 0 ? evts[state.packetIdx] : null;

      shell.classList.toggle("is-hide-steps", state.hideSteps);
      shell.classList.toggle("is-diagram-only", state.diagramOnly);
      shell.classList.toggle("is-fullscreen", state.fullscreen);

      // 1. TOP BAR + STACK LAYER STRIP
      const layerStrip = flow.layerStrip || { label: "OSI LAYER", items: ["1", "2", "3", "4", "5", "6", "7"], active: 6, activeName: "APPLICATION · 7" };
      const curActiveLayer = (activeStep && typeof activeStep.layerIdx === "number") ? activeStep.layerIdx : layerStrip.active;
      const curActiveName = (activeStep && activeStep.layerName) ? activeStep.layerName : layerStrip.activeName;

      const btnSteps = el("button", {
        type: "button",
        class: `fw-icon-btn${!state.hideSteps && !state.diagramOnly ? " is-active" : ""}`,
        title: "Toggle step list (L)",
        "aria-label": "Toggle step list",
      }, makeIcon(ICONS.sidebar, 15));
      btnSteps.addEventListener("click", () => {
        state.diagramOnly = false;
        state.hideSteps = !state.hideSteps;
        render();
      });

      const btnDiag = el("button", {
        type: "button",
        class: `fw-icon-btn${state.diagramOnly ? " is-active" : ""}`,
        title: "Diagram only focus (D)",
        "aria-label": "Diagram only focus",
      }, makeIcon(ICONS.focus, 15));
      btnDiag.addEventListener("click", () => {
        state.diagramOnly = !state.diagramOnly;
        render();
      });

      const btnFull = el("button", {
        type: "button",
        class: `fw-icon-btn${state.fullscreen ? " is-active" : ""}`,
        title: "Toggle fullscreen (F)",
        "aria-label": "Toggle fullscreen",
      }, makeIcon(ICONS.expand, 15));
      btnFull.addEventListener("click", () => {
        state.fullscreen = !state.fullscreen;
        render();
      });

      const btnHelp = el("button", {
        type: "button",
        class: "fw-icon-btn",
        title: "Keyboard shortcuts (?)",
        "aria-label": "Keyboard shortcuts",
        text: "?",
      });
      btnHelp.addEventListener("click", () => window.CS_PORTAL_UX?.openShortcuts?.());

      const topbar = el("div", { class: "fw-topbar" },
        el("div", { class: "fw-brand-col" },
          el("span", { class: "fw-brand-badge" }, makeIcon(ICONS.cube, 17)),
          el("div", { class: "fw-brand-titles" },
            el("div", { class: "fw-kicker" },
              el("span", { text: groupConfig.kicker || "INTERACTIVE BLUEPRINT WORKBENCH" }),
              el("span", { text: `· ${steps.length} STEPS` })
            ),
            el("h2", { class: "fw-title", text: flow.title })
          )
        ),
        el("div", { class: "fw-layer-strip", "aria-label": `${layerStrip.label}: ${curActiveName}` },
          el("div", { class: "fw-layer-meta" },
            el("span", { text: layerStrip.label }),
            el("span", { class: "fw-layer-active-name", text: curActiveName })
          ),
          el("div", { class: "fw-layer-cells" },
            layerStrip.items.map((lbl, i) =>
              el("span", { class: `fw-layer-cell${i === curActiveLayer ? " is-active" : ""}`, text: lbl })
            )
          )
        ),
        el("div", { class: "fw-tools" }, btnSteps, btnDiag, btnFull, btnHelp)
      );

      // 2. SUB-BAR: Multi-Flow Selector & Vulnerable/Hardened Mode Switcher
      const hasFlowTabs = groupConfig.flows.length > 1;
      const hasModes = Array.isArray(flow.modes) && flow.modes.length > 1;
      const subbar = el("div", { class: "fw-subbar" },
        hasFlowTabs
          ? el("div", { class: "fw-flow-tabs", role: "tablist", "aria-label": "Choose interactive flow" },
              groupConfig.flows.map((f, idx) => {
                const b = el("button", {
                  type: "button",
                  class: `fw-flow-pill${idx === state.flowIdx ? " is-active" : ""}`,
                  text: f.shortTitle || f.title,
                });
                b.addEventListener("click", () => {
                  stopPlayback();
                  state.flowIdx = idx;
                  state.modeIdx = 0;
                  state.stepIdx = -1;
                  state.packetIdx = -1;
                  state.inspectedIdx = -1;
                  render();
                });
                return b;
              })
            )
          : null,
        hasModes
          ? el("div", { class: "fw-mode-switch", role: "group", "aria-label": "Scenario comparison mode" },
              flow.modes.map((m, idx) => {
                const toneClass = m.tone === "vuln" ? "is-vuln" : m.tone === "safe" ? "is-safe" : "is-neutral";
                const b = el("button", {
                  type: "button",
                  class: `fw-mode-btn ${toneClass}${idx === state.modeIdx ? " is-active" : ""}`,
                  text: m.label,
                });
                b.addEventListener("click", () => {
                  stopPlayback();
                  state.modeIdx = idx;
                  state.stepIdx = Math.min(state.stepIdx, (m.steps || []).length - 1);
                  state.inspectedIdx = -1;
                  if (state.stepIdx >= 0) {
                    const mp = (m.events || []).findIndex((e) => e.step === state.stepIdx);
                    state.packetIdx = mp >= 0 ? mp : 0;
                  } else {
                    state.packetIdx = -1;
                  }
                  render();
                });
                return b;
              })
            )
          : null,
        el("div", { class: "fw-progress-chip" },
          "STEPS EXPLORED: ",
          el("strong", { text: `${visited.size} / ${steps.length}` })
        )
      );

      // 3. LEFT COLUMN: Numbered Micro-Steps
      const stepsCol = el("aside", { class: "fw-steps-col", "aria-label": "Flow steps" },
        el("div", { class: "fw-col-head" },
          el("span", { text: "WALKTHROUGH STEPS" }),
          el("span", { text: `${steps.length} STAGES` })
        ),
        el("div", { class: "fw-steps-list" },
          steps.map((st, idx) => {
            const isActive = idx === state.stepIdx;
            const isDone = visited.has(idx);
            const btn = el("button", {
              type: "button",
              class: `fw-step-item${isActive ? " is-active" : ""}${isDone && !isActive ? " is-done" : ""}`,
            },
              el("span", { class: "fw-step-num", text: isDone && !isActive ? "✓" : String(idx + 1) }),
              el("span", { class: "fw-step-copy" },
                el("span", { class: "fw-step-name", text: st.title }),
                el("span", { class: "fw-step-sub", text: st.sub })
              )
            );
            btn.addEventListener("click", () => {
              stopPlayback();
              activateStep(idx);
            });
            return btn;
          })
        )
      );

      // 4. CENTER CANVAS: Dual View OR In-Place Packet Inspector
      const netBtn = el("button", {
        type: "button",
        class: `fw-view-btn${state.viewMode === "network" ? " is-active" : ""}`,
        text: "NETWORK",
      });
      netBtn.addEventListener("click", () => { state.viewMode = "network"; state.inspectedIdx = -1; render(); });

      const seqBtn = el("button", {
        type: "button",
        class: `fw-view-btn${state.viewMode === "sequence" ? " is-active" : ""}`,
        text: "SEQUENCE",
      });
      seqBtn.addEventListener("click", () => { state.viewMode = "sequence"; state.inspectedIdx = -1; render(); });

      const statusLabel = state.inspectedIdx >= 0
        ? `INSPECTING EVENT #${state.inspectedIdx + 1}`
        : activeStep
          ? `STEP ${state.stepIdx + 1} OF ${steps.length} · ${activeStep.title}`
          : "OVERVIEW · PRESS PLAY OR CLICK ANY STEP";

      const stageCol = el("div", { class: "fw-stage-col" },
        el("div", { class: "fw-stage-toolbar" },
          el("div", { class: "fw-view-seg", role: "group", "aria-label": "Diagram view mode" }, netBtn, seqBtn),
          el("span", { class: "fw-stage-status", text: statusLabel })
        ),
        state.inspectedIdx >= 0
          ? buildInspector(variant)
          : el("div", { class: "fw-canvas-wrap" },
              state.viewMode === "network" ? buildNetworkSvg(variant) : buildSequenceSvg(variant)
            )
      );

      // 5. RIGHT COLUMN: Flow Overview <-> Step Details
      const ctxChildren = [];
      if (activeStep) {
        const backBtn = el("button", { type: "button", class: "fw-back-btn", text: "‹ OVERVIEW" });
        backBtn.addEventListener("click", () => activateStep(-1));
        ctxChildren.push(
          el("div", { class: "fw-col-head" },
            el("span", { text: `STEP ${state.stepIdx + 1} DETAILS` }),
            backBtn
          )
        );
        const takeawayTone = activeStep.tone === "alert" ? " is-alert" : activeStep.tone === "safe" ? " is-safe" : "";
        const pktCard = activeEvt
          ? (() => {
              const card = el("div", { class: "fw-live-pkt-card", role: "button", tabindex: "0" },
                el("div", { class: "fw-live-pkt-meta", text: `EVENT ${state.packetIdx + 1} OF ${evts.length} · ${activeEvt.proto} · ${activeEvt.size}` }),
                el("div", { class: "fw-live-pkt-info", text: activeEvt.info }),
                el("div", { class: "fw-live-pkt-hint", text: "Click to inspect fields & raw payload →" })
              );
              card.addEventListener("click", () => inspectPacket(state.packetIdx));
              card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inspectPacket(state.packetIdx); } });
              return card;
            })()
          : null;

        ctxChildren.push(
          el("div", { class: "fw-context-body" },
            el("div", { class: "fw-ctx-title-row" },
              el("h3", { class: "fw-ctx-title", text: activeStep.title })
            ),
            el("p", { class: "fw-ctx-desc", text: activeStep.detail }),
            pktCard,
            activeStep.takeaway
              ? el("div", { class: `fw-takeaway${takeawayTone}` },
                  el("strong", { text: activeStep.tone === "alert" ? "SECURITY RISK" : "SECURITY TAKEAWAY" }),
                  activeStep.takeaway
                )
              : null
          )
        );
      } else {
        const badgeText = variant.statusBadge || flow.statusBadge || "ACTIVE";
        const isWarn = variant.tone === "vuln";
        ctxChildren.push(
          el("div", { class: "fw-col-head" },
            el("span", { text: "FLOW OVERVIEW" }),
            el("span", { text: flow.code || "BLUEPRINT" })
          ),
          el("div", { class: "fw-context-body" },
            el("div", { class: "fw-ctx-title-row" },
              el("h3", { class: "fw-ctx-title", text: flow.shortTitle || flow.title }),
              el("span", { class: `fw-status-pill${isWarn ? " is-warn" : ""}`, text: badgeText })
            ),
            el("p", { class: "fw-ctx-desc", text: variant.summary || flow.summary }),
            el("div", { class: "fw-spec-list" },
              (variant.specs || flow.specs || []).map(([k, v]) =>
                el("div", { class: "fw-spec-row" },
                  el("span", { class: "fw-spec-k", text: k }),
                  el("span", { class: "fw-spec-v", text: v })
                )
              )
            )
          )
        );
      }

      const contextCol = el("aside", { class: "fw-context-col", "aria-label": "Flow overview and step details" }, ctxChildren);

      // 6. BOTTOM TELEMETRY DOCK
      const speedBtn = el("button", { type: "button", class: "fw-ctrl-btn", title: "Playback speed ([ / ])", text: `${SPEEDS[state.speedIdx]}×` });
      speedBtn.addEventListener("click", () => cycleSpeed(1));

      const prevCtrl = el("button", { type: "button", class: "fw-ctrl-btn", title: "Previous step (←)", "aria-label": "Previous step" }, makeIcon(ICONS.prev, 13));
      prevCtrl.addEventListener("click", stepBack);

      const playCtrl = el("button", { type: "button", class: "fw-ctrl-btn is-primary", title: "Play or pause (Space)" },
        makeIcon(state.playing ? ICONS.pause : ICONS.play, 13),
        state.playing ? "PAUSE" : "PLAY"
      );
      playCtrl.addEventListener("click", togglePlay);

      const stepCtrl = el("button", { type: "button", class: "fw-ctrl-btn", title: "Next step (→)" },
        makeIcon(ICONS.step, 13),
        "STEP"
      );
      stepCtrl.addEventListener("click", () => { stopPlayback(); stepForward(); });

      const resetCtrl = el("button", { type: "button", class: "fw-ctrl-btn", title: "Reset walkthrough" },
        makeIcon(ICONS.reset, 13),
        "RESET"
      );
      resetCtrl.addEventListener("click", resetFlow);

      const legend = (variant.legend || flow.legend || []).map(([lbl, col]) =>
        el("span", { class: "fw-legend-item" },
          el("span", { class: `fw-legend-dot fw-c-${col}` }),
          lbl
        )
      );

      const tbody = el("tbody", {},
        evts.map((evt, idx) => {
          const isAct = idx === state.packetIdx;
          const isInsp = idx === state.inspectedIdx;
          const tr = el("tr", {
            class: `${isAct ? "is-active" : ""}${isInsp ? " is-inspected" : ""}`.trim(),
            title: "Click to inspect fields & payload",
          },
            el("td", {}, el("span", { class: `fw-pkt-pill fw-c-${evt.color || "blue"}`, text: String(idx + 1) })),
            el("td", { text: evt.time }),
            el("td", { text: evt.src }),
            el("td", { text: evt.dst }),
            el("td", {}, el("span", { class: `fw-proto-tag fw-t-${evt.color || "blue"}`, text: evt.proto })),
            el("td", { class: "fw-td-info", text: evt.info }),
            el("td", { text: evt.size || "—" })
          );
          tr.addEventListener("click", () => inspectPacket(idx));
          return tr;
        })
      );

      const dock = el("div", { class: "fw-dock" },
        el("div", { class: "fw-dock-bar" },
          el("div", { class: "fw-dock-left" },
            el("span", { class: "fw-dock-title", text: flow.dockTitle || "LIVE EVENT & PACKET FLOW" }),
            el("div", { class: "fw-legend" }, legend)
          ),
          el("div", { class: "fw-playback" }, speedBtn, prevCtrl, playCtrl, stepCtrl, resetCtrl)
        ),
        el("div", { class: "fw-table-wrap" },
          el("table", { class: "fw-table" },
            el("thead", {},
              el("tr", {},
                el("th", { text: "NO." }),
                el("th", { text: "TIME" }),
                el("th", { text: "SOURCE" }),
                el("th", { text: "DESTINATION" }),
                el("th", { text: "PROTOCOL / STAGE" }),
                el("th", { text: "INFO (CLICK ANY ROW TO INSPECT)" }),
                el("th", { text: "SIZE / OUTCOME" })
              )
            ),
            tbody
          )
        )
      );

      shell.replaceChildren(
        topbar,
        subbar,
        el("div", { class: "fw-body" }, stepsCol, stageCol, contextCol),
        dock
      );
    }

    // Handle URL hash deep-linking (#flow=...&step=...)
    function applyHashDeepLink() {
      const h = String(window.location.hash || "").replace(/^#/, "");
      if (!h) return;
      const params = new URLSearchParams(h);
      const fid = params.get("flow");
      if (fid) {
        const found = groupConfig.flows.findIndex((f) => f.id === fid);
        if (found >= 0) state.flowIdx = found;
      }
      const st = parseInt(params.get("step") || "", 10);
      if (!Number.isNaN(st) && st >= 1) {
        const steps = curVariant().steps || [];
        if (st - 1 < steps.length) {
          state.stepIdx = st - 1;
          const evts = curVariant().events || [];
          const mp = evts.findIndex((e) => e.step === state.stepIdx);
          state.packetIdx = mp >= 0 ? mp : 0;
          recordStepVisited(progressKey(), state.stepIdx);
          setTimeout(() => shell.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
        }
      }
    }

    applyHashDeepLink();
    render();
    host.replaceChildren(shell);

    const api = {
      shell,
      togglePlay,
      stepForward,
      stepBack,
      stepOnePacket,
      resetFlow,
      cycleSpeed,
      activateStep,
      inspectPacket,
      inspectNext: () => {
        const evts = curVariant().events || [];
        if (state.inspectedIdx >= 0 && state.inspectedIdx < evts.length - 1) {
          inspectPacket(state.inspectedIdx + 1);
        }
      },
      closeInspector,
      toggleView: () => { state.viewMode = state.viewMode === "network" ? "sequence" : "network"; state.inspectedIdx = -1; render(); },
      toggleSteps: () => { state.diagramOnly = false; state.hideSteps = !state.hideSteps; render(); },
      toggleDiagramOnly: () => { state.diagramOnly = !state.diagramOnly; render(); },
      toggleFullscreen: () => { state.fullscreen = !state.fullscreen; render(); },
      handleEscape: () => {
        if (state.inspectedIdx >= 0) { closeInspector(); return true; }
        if (state.fullscreen) { state.fullscreen = false; render(); return true; }
        if (state.stepIdx >= 0) { activateStep(-1); return true; }
        return false;
      },
      isInspecting: () => state.inspectedIdx >= 0,
      jumpToStepNumber: (n) => {
        const steps = curVariant().steps || [];
        if (n >= 1 && n <= steps.length) {
          stopPlayback();
          activateStep(n - 1);
        }
      },
    };

    window.CS_ACTIVE_WORKBENCH = api;
    return api;
  }

  window.CS_FLOW_ENGINE = {
    mount: createWorkbench,
    readProgressMap,
    getVisitedSet,
    mountById(hostId, groupId) {
      const host = typeof hostId === "string" ? document.getElementById(hostId) : hostId;
      const catalog = window.CS_FLOW_CATALOG || {};
      if (!host || !catalog[groupId]) return null;
      return createWorkbench(host, catalog[groupId]);
    },
  };
})();
