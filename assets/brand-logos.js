/* ==========================================================================
   CyberSkills Self-Hosted Brand Logos (Strict CSP — Zero innerHTML!)
   Clean, crisp inline SVG marks built with createElementNS so they render
   at Retina sharpness across Light/Dark themes with zero external CDNs.
   ========================================================================== */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs, children) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, String(v));
    for (const c of children || []) node.appendChild(c);
    return node;
  }

  const SPECS = {
    googleCloud: {
      label: "Google Cloud",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M6.5 18.5h11a4 4 0 0 0 .8-7.92A6 6 0 0 0 6.8 9.2 4.5 4.5 0 0 0 6.5 18.5z", fill: "none", stroke: "#4285F4", "stroke-width": "2.1", "stroke-linejoin": "round" }),
        svgEl("path", { d: "M12 6.2a6 6 0 0 1 5.6 3.9", fill: "none", stroke: "#EA4335", "stroke-width": "2.1", "stroke-linecap": "round" }),
        svgEl("path", { d: "M6.5 18.5h6", fill: "none", stroke: "#34A853", "stroke-width": "2.1", "stroke-linecap": "round" }),
        svgEl("path", { d: "M4.5 14a4.5 4.5 0 0 1 2.3-4.8", fill: "none", stroke: "#FBBC04", "stroke-width": "2.1", "stroke-linecap": "round" }),
      ],
    },
    microsoft: {
      label: "Microsoft",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("rect", { x: "3", y: "3", width: "8", height: "8", rx: "1", fill: "#F25022" }),
        svgEl("rect", { x: "13", y: "3", width: "8", height: "8", rx: "1", fill: "#7FBA00" }),
        svgEl("rect", { x: "3", y: "13", width: "8", height: "8", rx: "1", fill: "#00A4EF" }),
        svgEl("rect", { x: "13", y: "13", width: "8", height: "8", rx: "1", fill: "#FFB900" }),
      ],
    },
    isc2: {
      label: "ISC2",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("circle", { cx: "12", cy: "12", r: "9.5", fill: "none", stroke: "#4E843D", "stroke-width": "2.4" }),
        svgEl("path", { d: "M8.5 12.2l2.4 2.4 4.8-5.1", fill: "none", stroke: "#6CB33F", "stroke-width": "2.3", "stroke-linecap": "round", "stroke-linejoin": "round" }),
      ],
    },
    cloudflare: {
      label: "Cloudflare",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M6 17h12.2a3.3 3.3 0 0 0 .4-6.58A5 5 0 0 0 9.1 8.8 3.6 3.6 0 0 0 6 17z", fill: "#F38020" }),
        svgEl("path", { d: "M15.5 12.5l3 1-1.5 3.5h-4l2.5-4.5z", fill: "#FAAE40" }),
      ],
    },
    github: {
      label: "GitHub",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", {
          d: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z",
          fill: "currentColor",
        }),
      ],
    },
    terraform: {
      label: "Terraform",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("polygon", { points: "3,4 9,7.5 9,14 3,10.5", fill: "#7B42BC" }),
        svgEl("polygon", { points: "10,8 16,11.5 16,18 10,14.5", fill: "#5C4EE5" }),
        svgEl("polygon", { points: "17,4 23,7.5 23,14 17,10.5", fill: "#7B42BC" }),
        svgEl("polygon", { points: "10,15.5 16,19 16,22.5 10,19", fill: "#4040B2" }),
      ],
    },
    python: {
      label: "Python",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M12 3c-3 0-4 1.3-4 3.2v2h5v1H6.5C4.5 9.2 3 10.6 3 13s1.3 3.7 3.2 3.7H8v-2.2c0-1.9 1.5-3.3 3.4-3.3h4.4c1.3 0 2.2-.9 2.2-2.2V6.2C18 4.2 16 3 12 3z", fill: "#3776AB" }),
        svgEl("path", { d: "M12 21c3 0 4-1.3 4-3.2v-2h-5v-1h6.5c2 0 3.5-1.4 3.5-3.8S19.7 7.3 17.8 7.3H16v2.2c0 1.9-1.5 3.3-3.4 3.3H8.2c-1.3 0-2.2.9-2.2 2.2v2.8C6 19.8 8 21 12 21z", fill: "#FFD43B" }),
      ],
    },
    owasp: {
      label: "OWASP",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M12 2l8 3.5v6.2c0 5-3.4 8.8-8 10.3-4.6-1.5-8-5.3-8-10.3V5.5L12 2z", fill: "none", stroke: "#EA4335", "stroke-width": "2" }),
        svgEl("circle", { cx: "12", cy: "11.5", r: "3.2", fill: "none", stroke: "#EA4335", "stroke-width": "2" }),
      ],
    },
    docker: {
      label: "Docker",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("rect", { x: "5", y: "9", width: "3", height: "3", fill: "#2496ED" }),
        svgEl("rect", { x: "9", y: "9", width: "3", height: "3", fill: "#2496ED" }),
        svgEl("rect", { x: "13", y: "9", width: "3", height: "3", fill: "#2496ED" }),
        svgEl("rect", { x: "9", y: "5", width: "3", height: "3", fill: "#2496ED" }),
        svgEl("path", { d: "M3 13.5h15.5c1.5 0 2.5-.8 3-1.8-.9 4.5-4.3 7.3-9.5 7.3-5.2 0-8.6-2.2-9-5.5z", fill: "#2496ED" }),
      ],
    },
    aws: {
      label: "AWS",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M4 15.5c4.5 3.2 11.2 3.2 16 .3", fill: "none", stroke: "#FF9900", "stroke-width": "2.3", "stroke-linecap": "round" }),
        svgEl("path", { d: "M17.5 14.3l3.1 1.2-1.1 3.1", fill: "none", stroke: "#FF9900", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }),
        svgEl("text", { x: "5", y: "12.5", "font-size": "8", "font-weight": "700", "font-family": "sans-serif", fill: "currentColor" }, [document.createTextNode("aws")]),
      ],
    },
    portswigger: {
      label: "PortSwigger",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("rect", { x: "3", y: "3", width: "18", height: "18", rx: "4", fill: "#FF6633" }),
        svgEl("path", { d: "M12 6v4l-3 2h3v6l3-2h-3", fill: "none", stroke: "#ffffff", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }),
      ],
    },
    cisa: {
      label: "CISA",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M12 2l9 4v6c0 5.2-3.8 9.2-9 10.5C6.8 21.2 3 17.2 3 12V6l9-4z", fill: "#005288" }),
        svgEl("path", { d: "M8 12h8M12 8v8", stroke: "#ffffff", "stroke-width": "2.1", "stroke-linecap": "round" }),
      ],
    },
    compliance: {
      label: "NIST & SOC 2",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M6 3h9l4 4v14H6z", fill: "none", stroke: "#FDD663", "stroke-width": "2", "stroke-linejoin": "round" }),
        svgEl("path", { d: "M9 13l2 2 4-4", fill: "none", stroke: "#81C995", "stroke-width": "2.1", "stroke-linecap": "round", "stroke-linejoin": "round" }),
      ],
    },
    spark: {
      label: "PySpark & DE",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("polygon", { points: "12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9", fill: "#E25A1C" }),
      ],
    },
    gemini: {
      label: "Google AI",
      vb: "0 0 24 24",
      nodes: () => [
        svgEl("path", { d: "M12 2c1.2 5.4 4.6 8.8 10 10-5.4 1.2-8.8 4.6-10 10-1.2-5.4-4.6-8.8-10-10 5.4-1.2 8.8-4.6 10-10z", fill: "#8AB4F8" }),
      ],
    },
  };

  function createLogo(id, size = 20) {
    const spec = SPECS[id] || SPECS.googleCloud;
    const svg = svgEl("svg", {
      viewBox: spec.vb,
      width: size,
      height: size,
      role: "img",
      "aria-label": spec.label,
      class: `brand-svg brand-${id}`,
    }, spec.nodes());
    return svg;
  }

  function hydrateSlotLogos(root = document) {
    root.querySelectorAll("[data-brand-logo]").forEach((slot) => {
      const id = slot.getAttribute("data-brand-logo");
      const sz = parseInt(slot.getAttribute("data-logo-size") || "20", 10) || 20;
      slot.replaceChildren(createLogo(id, sz));
    });
  }

  window.CS_LOGOS = { createLogo, hydrateSlotLogos, SPECS };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => hydrateSlotLogos(document));
  } else {
    hydrateSlotLogos(document);
  }
})();