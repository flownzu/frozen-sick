// Lesezeichen für die Chronik (CAMPAIGN_WORKFLOW.md Abschnitt 17).
// Merkt sich im Browser (localStorage), welches Recap-Kapitel zuletzt gelesen
// wurde und wie weit. Die Startseite zeigt dann „Weiterlesen“ mit Sprung an die Stelle.
// Nichts verlässt den Browser; ohne localStorage (privates Fenster) passiert einfach nichts.
(function () {
  var SCHLUESSEL = "chronik-lesezeichen";
  var MARKE = "#weiterlesen";

  function lesen() {
    try { return JSON.parse(localStorage.getItem(SCHLUESSEL)); } catch (e) { return null; }
  }
  function schreiben(wert) {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(wert)); } catch (e) {}
  }
  function titel() {
    var h1 = document.querySelector(".md-content h1");
    if (!h1) return document.title;
    var kopie = h1.cloneNode(true);
    kopie.querySelectorAll(".headerlink").forEach(function (a) { a.remove(); });
    return kopie.textContent.trim();
  }
  function anteil() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, window.scrollY / max) : 0;
  }

  function recapSeite() {
    var pfad = location.pathname;
    var gemerkt = lesen();
    // Über „Weiterlesen“ gekommen: an die gemerkte Stelle springen.
    if (location.hash === MARKE && gemerkt && gemerkt.pfad === pfad) {
      history.replaceState(null, "", pfad);
      var ziel = function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, Math.round(gemerkt.anteil * max));
      };
      requestAnimationFrame(ziel);
      window.addEventListener("load", ziel, { once: true });
    }
    var merken = function () {
      schreiben({ pfad: pfad, titel: titel(), anteil: anteil() });
    };
    merken();
    var wartet = null;
    window.addEventListener("scroll", function () {
      clearTimeout(wartet);
      wartet = setTimeout(merken, 400);
    }, { passive: true });
    window.addEventListener("pagehide", merken);
  }

  // Füllt den Platzhalter <div id="lesezeichen"></div> (steht in index.md).
  function startseite(platz) {
    var gemerkt = lesen();
    if (!gemerkt || !gemerkt.pfad) return;
    var kasten = document.createElement("div");
    kasten.className = "admonition tip";
    var kopf = document.createElement("p");
    kopf.className = "admonition-title";
    kopf.textContent = "Weiterlesen";
    var zeile = document.createElement("p");
    var link = document.createElement("a");
    link.href = gemerkt.pfad + MARKE;
    link.textContent = gemerkt.titel || "Zum zuletzt gelesenen Kapitel";
    zeile.appendChild(link);
    var prozent = Math.round((gemerkt.anteil || 0) * 100);
    if (prozent > 0 && prozent < 100) {
      zeile.appendChild(document.createTextNode(" (zu " + prozent + " % gelesen)"));
    }
    kasten.appendChild(kopf);
    kasten.appendChild(zeile);
    platz.appendChild(kasten);
  }

  function los() {
    var platz = document.getElementById("lesezeichen");
    if (platz) startseite(platz);
    else if (/\/recap\/[^/]+(\/|\.html)?$/.test(location.pathname)) recapSeite();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", los);
  else los();
})();
