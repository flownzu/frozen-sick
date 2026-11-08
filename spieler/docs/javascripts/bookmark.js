// Reading bookmark for the chronicle (CAMPAIGN_WORKFLOW.md section 17).
// Remembers in the browser (localStorage) which recap chapter was read last and how far.
// The start page then offers "Weiterlesen" with a jump back to that position.
// Nothing leaves the browser; without localStorage (private window) nothing happens.
(function () {
  var KEY = "chronicle-bookmark";
  var RESUME_HASH = "#weiterlesen";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, JSON.stringify(value)); } catch (e) {}
  }
  function pageTitle() {
    var h1 = document.querySelector(".md-content h1");
    if (!h1) return document.title;
    var copy = h1.cloneNode(true);
    copy.querySelectorAll(".headerlink").forEach(function (a) { a.remove(); });
    return copy.textContent.trim();
  }
  function scrollShare() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, window.scrollY / max) : 0;
  }

  function onRecapPage() {
    var path = location.pathname;
    var saved = load();
    // Arrived via "Weiterlesen": jump to the saved position.
    if (location.hash === RESUME_HASH && saved && saved.path === path) {
      history.replaceState(null, "", path);
      var restore = function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, Math.round(saved.share * max));
      };
      requestAnimationFrame(restore);
      window.addEventListener("load", restore, { once: true });
    }
    var remember = function () {
      save({ path: path, title: pageTitle(), share: scrollShare() });
    };
    remember();
    var pending = null;
    window.addEventListener("scroll", function () {
      clearTimeout(pending);
      pending = setTimeout(remember, 400);
    }, { passive: true });
    window.addEventListener("pagehide", remember);
  }

  // Fills the placeholder <div id="bookmark"></div> (in index.md).
  function onStartPage(slot) {
    var saved = load();
    if (!saved || !saved.path) return;
    var box = document.createElement("div");
    box.className = "admonition tip";
    var heading = document.createElement("p");
    heading.className = "admonition-title";
    heading.textContent = "Weiterlesen";
    var line = document.createElement("p");
    var link = document.createElement("a");
    link.href = saved.path + RESUME_HASH;
    link.textContent = saved.title || "Zum zuletzt gelesenen Kapitel";
    line.appendChild(link);
    var percent = Math.round((saved.share || 0) * 100);
    if (percent > 0 && percent < 100) {
      line.appendChild(document.createTextNode(" (zu " + percent + " % gelesen)"));
    }
    box.appendChild(heading);
    box.appendChild(line);
    slot.appendChild(box);
  }

  function init() {
    var slot = document.getElementById("bookmark");
    if (slot) onStartPage(slot);
    else if (/\/recap\/[^/]+(\/|\.html)?$/.test(location.pathname)) onRecapPage();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
