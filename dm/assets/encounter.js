// DM view, encounter pages: wraps each encounter (h3 up to the next h2/h3) into a card
// and builds the filter bar into the placeholder <div class="enc-tools"> that build.py writes.
(function () {
  function setup() {
    var tools = document.querySelector(".enc-tools");
    if (!tools || tools.dataset.ready) return;
    tools.dataset.ready = "1";
    var article = tools.closest("article");

    // cards
    var cards = [];
    var typ = "";
    var node = article.firstElementChild;
    while (node) {
      var next = node.nextElementSibling;
      if (node.tagName === "H2") { typ = node.textContent.replace("¶", "").trim(); }
      if (node.tagName === "H3") {
        var card = document.createElement("section");
        card.className = "enc-card";
        card.dataset.typ = typ;
        node.parentNode.insertBefore(card, node);
        var cur = node;
        while (cur && cur.tagName !== "H2" && !(cur.tagName === "H3" && cur !== node)) {
          var after = cur.nextElementSibling;
          card.appendChild(cur);
          cur = after;
        }
        card.dataset.clock = card.querySelector(".enc-chip--clock") ? "1" : "";
        card.dataset.played = card.querySelector(".enc-chip--played") ? "1" : "";
        cards.push(card);
        next = cur;
      }
      node = next;
    }

    // filter bar
    var types = [];
    cards.forEach(function (c) { if (types.indexOf(c.dataset.typ) < 0) types.push(c.dataset.typ); });
    tools.innerHTML =
      '<input type="search" class="enc-search" placeholder="Begegnungen filtern … (Name, NPC, Zauber, Kreatur)">' +
      '<div class="enc-filters">' +
      ['Alle'].concat(types).map(function (t, i) {
        return '<button type="button" class="enc-btn' + (i === 0 ? " is-on" : "") + '" data-typ="' + (i === 0 ? "" : t) + '">' + t + "</button>";
      }).join("") +
      '<label><input type="checkbox" class="enc-open"> nur ungespielt</label>' +
      '<label><input type="checkbox" class="enc-clock"> nur Clock</label>' +
      '<span class="enc-count"></span></div>';

    var search = tools.querySelector(".enc-search");
    var state = { typ: "" };
    var rows = Array.prototype.slice.call(article.querySelectorAll("table tr")).filter(function (tr) {
      return tr.querySelector('a[href^="#enc-"]');
    });

    function apply() {
      var q = search.value.trim().toLowerCase();
      var onlyOpen = tools.querySelector(".enc-open").checked;
      var onlyClock = tools.querySelector(".enc-clock").checked;
      var shown = {};
      var n = 0;
      cards.forEach(function (c) {
        var ok = (!state.typ || c.dataset.typ === state.typ) &&
          (!onlyOpen || !c.dataset.played) &&
          (!onlyClock || c.dataset.clock) &&
          (!q || c.textContent.toLowerCase().indexOf(q) >= 0);
        c.hidden = !ok;
        var h = c.querySelector("h3");
        if (ok) { n++; shown["#" + h.id] = true; }
      });
      rows.forEach(function (tr) { tr.hidden = !shown[tr.querySelector('a[href^="#enc-"]').getAttribute("href")]; });
      article.querySelectorAll("h2").forEach(function (h2) {
        var any = cards.some(function (c) { return !c.hidden && c.dataset.typ === h2.textContent.replace("¶", "").trim(); });
        h2.hidden = !any && cards.some(function (c) { return c.dataset.typ === h2.textContent.replace("¶", "").trim(); });
      });
      tools.querySelector(".enc-count").textContent = n + " von " + cards.length;
    }
    search.addEventListener("input", apply);
    tools.querySelectorAll("input[type=checkbox]").forEach(function (b) { b.addEventListener("change", apply); });
    tools.querySelectorAll(".enc-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        tools.querySelectorAll(".enc-btn").forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        state.typ = b.dataset.typ;
        apply();
      });
    });
    apply();

    // Sprungziele: Überschriften so tief halten, dass die klebende Filterleiste sie nicht verdeckt
    function setOffset() {
      var top = parseFloat(getComputedStyle(tools).top) || 0;
      document.documentElement.style.setProperty("--enc-offset", (top + tools.offsetHeight + 16) + "px");
    }
    setOffset();
    window.addEventListener("resize", setOffset);
    // Die Karten entstehen erst nach dem Laden: den Anker aus der Adresse danach noch einmal anspringen
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      var card = target.closest(".enc-card");
      (card || target).scrollIntoView({ block: "start" });
    }
  }
  if (window.document$) { window.document$.subscribe(setup); } else { document.addEventListener("DOMContentLoaded", setup); }
})();
