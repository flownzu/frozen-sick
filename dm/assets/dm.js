// DM view: marks the epistemic types (CAMPAIGN_WORKFLOW.md) and encounter markers in the text,
// so DM TRUTH, OPEN QUESTION, IDEA etc. stand out while reading. Code blocks are skipped.
(function () {
  var TYPES = [
    ["DESIGN / PROPOSAL", "design"], ["DM TRUTH", "truth"], ["DM-WAHRHEIT", "truth"], ["DM-Wahrheit", "truth"],
    ["OPEN QUESTION", "open"], ["SOFT CANON", "soft"], ["NOT CANON", "notcanon"], ["NICHT GESPIELT", "notcanon"],
    ["PROPOSAL", "design"], ["IDEA", "idea"], ["CANON", "canon"], ["Gespielt:", "played"]
  ];
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); };
  var re = new RegExp("(^|[^\\wÄÖÜäöü-])(" + TYPES.map(function (t) { return esc(t[0]); }).join("|") + ")(?![\\wÄÖÜäöü])", "g");
  var cls = {}; TYPES.forEach(function (t) { cls[t[0]] = t[1]; });

  function mark(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || p.closest("pre, .dm-ep, .md-search, script, style, h1 a.headerlink")) return NodeFilter.FILTER_REJECT;
        re.lastIndex = 0;
        return re.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var frag = document.createDocumentFragment(), text = n.nodeValue, last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        var start = m.index + m[1].length;
        frag.appendChild(document.createTextNode(text.slice(last, start)));
        var span = document.createElement("span");
        span.className = "dm-ep dm-ep--" + cls[m[2]];
        span.textContent = m[2].replace(/:$/, "");
        frag.appendChild(span);
        last = start + m[2].length;
      }
      frag.appendChild(document.createTextNode(text.slice(last)));
      // an inline code element that only holds the type (`IDEA`) is replaced by the badge itself
      var p = n.parentNode;
      if (p.tagName === "CODE" && p.childNodes.length === 1) { p.replaceWith(frag); } else { p.replaceChild(frag, n); }
    });
    // *Clock* in encounters
    root.querySelectorAll("em").forEach(function (em) {
      if (em.textContent.trim() === "Clock") { em.className = "dm-ep dm-ep--clock"; }
    });
  }

  function run() { var a = document.querySelector("article.md-content__inner"); if (a) mark(a); }
  if (window.document$) { window.document$.subscribe(run); } else { document.addEventListener("DOMContentLoaded", run); }
})();
