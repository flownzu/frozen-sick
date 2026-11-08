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
    var percent = Math.round((saved.share || 0) * 100);
    // The whole card is one link; styling in stylesheets/bookmark.css.
    var card = document.createElement("a");
    card.className = "bookmark-card";
    card.href = saved.path + RESUME_HASH;
    var label = document.createElement("span");
    label.className = "bookmark-label";
    label.textContent = "Weiterlesen, wo du aufgehört hast";
    var title = document.createElement("span");
    title.className = "bookmark-title";
    title.textContent = saved.title || "Zum zuletzt gelesenen Kapitel";
    var bar = document.createElement("span");
    bar.className = "bookmark-bar";
    var fill = document.createElement("span");
    fill.style.width = percent + "%";
    bar.appendChild(fill);
    var foot = document.createElement("span");
    foot.className = "bookmark-foot";
    var info = document.createElement("span");
    info.textContent = percent >= 100 ? "Zu Ende gelesen" : percent + " % gelesen";
    var button = document.createElement("span");
    button.className = "bookmark-button";
    button.textContent = "Weiterlesen →";
    foot.appendChild(info);
    foot.appendChild(button);
    card.appendChild(label);
    card.appendChild(title);
    card.appendChild(bar);
    card.appendChild(foot);
    slot.appendChild(card);
  }

  function init() {
    var slot = document.getElementById("bookmark");
    if (slot) onStartPage(slot);
    else if (/\/recap\/[^/]+(\/|\.html)?$/.test(location.pathname)) onRecapPage();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
