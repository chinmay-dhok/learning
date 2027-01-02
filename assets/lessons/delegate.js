/* Strict-CSP Delegated Event Dispatcher for CyberSkills Lesson Pages */
(function () {
  "use strict";

  const ALLOWED_HANDLERS = new Set([
    "calcRiskScore",
    "copyCode",
    "executeApiCase",
    "filterGrcTable",
    "gradeFinding",
    "loadFinding",
    "playYouTube",
    "previewApiCase",
    "showC2Exemplar",
    "showCapFile",
    "showCloudPolicy",
    "showGitStep",
    "showHuntTab",
    "showInfraLayer",
    "showTfBug",
    "showVulnDiff",
    "toggleAcc",
  ]);

  function dispatch(eventName, target) {
    const attr = "data-on" + eventName;
    const el = target && target.closest ? target.closest("[" + attr + "]") : null;
    if (!el) return;
    const fnName = el.getAttribute(attr);
    if (!fnName || !ALLOWED_HANDLERS.has(fnName) || !Object.prototype.hasOwnProperty.call(window, fnName)) return;
    const fn = window[fnName];
    if (typeof fn !== "function") return;
    let args = [];
    const rawArgs = el.getAttribute(attr + "-args");
    if (rawArgs) {
      try {
        args = JSON.parse(rawArgs).map((a) => (a === "__THIS__" ? el : a));
      } catch {
        return;
      }
    }
    fn.apply(el, args);
  }

  const LESSON_ALLOWED_TAGS = new Set([
    "a", "br", "button", "code", "div", "em", "h2", "h3", "h4", "li", "ol",
    "p", "pre", "span", "strong", "table", "tbody", "td", "th", "thead", "tr", "ul",
  ]);
  const isSafeLessonUrl = (raw) => {
    const v = String(raw || "").trim();
    if (!v) return true;
    const low = v.toLowerCase();
    if (low.startsWith("javascript:") || low.startsWith("data:") || low.startsWith("vbscript:") || low.startsWith("//")) return false;
    return v.startsWith("/") || v.startsWith("./") || v.startsWith("../") || v.startsWith("#") || low.startsWith("https://") || low.startsWith("mailto:");
  };
  window.setLessonHtml = function (el, html) {
    if (!el) return;
    const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
    if (!doc.body) return;
    doc.body.querySelectorAll("*").forEach((n) => {
      const tag = n.tagName.toLowerCase();
      if (!LESSON_ALLOWED_TAGS.has(tag)) { n.remove(); return; }
      for (const attr of [...n.attributes]) {
        const name = attr.name.toLowerCase();
        if (name.startsWith("on")) n.removeAttribute(attr.name);
        else if ((name === "href" || name === "src" || name === "action") && !isSafeLessonUrl(attr.value)) n.removeAttribute(attr.name);
      }
    });
    el.replaceChildren(...Array.from(doc.body.childNodes));
  };

  document.addEventListener("click", (e) => dispatch("click", e.target));
  document.addEventListener("change", (e) => dispatch("change", e.target));
  document.addEventListener("input", (e) => dispatch("input", e.target));
})();
