// Interactive map of Wildemount (karte.md, CAMPAIGN_WORKFLOW.md section 17).
// Leaflet on a flat image (CRS.Simple); data in karte-daten.js.
// Clicking a place shows the chapters set there; the chapter list highlights one chapter.
(function () {
  var D = window.KARTE;
  var el = document.getElementById("karte");
  if (!D || !el || !window.L) return;

  var W = 2048, H = 1453;
  // Site root from the script location: …/javascripts/karte.js → …/
  var script = document.querySelector('script[src*="javascripts/karte.js"]');
  var ROOT = new URL("..", script ? script.src : location.href).href;

  function ll(x, y) { return L.latLng(-y, x); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function slug(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function recapUrl(n) { return ROOT + "recap/" + D.KAPITEL[n][0] + "/"; }
  function lexikonUrl(path, anker) {
    return ROOT + "lexikon/" + path + "/" + (anker ? "#" + anker : "");
  }
  function kapitelListe(nums) {
    return '<ul class="karte-kapitel">' + nums.map(function (n) {
      return '<li><a href="' + recapUrl(n) + '"><span class="karte-nr">' + n + "</span> " +
        esc(D.KAPITEL[n][1]) + "</a></li>";
    }).join("") + "</ul>";
  }

  var map = L.map(el, {
    crs: L.CRS.Simple,
    minZoom: -2,
    maxZoom: 2,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    attributionControl: false,
    maxBounds: L.latLngBounds(ll(-200, H + 200), ll(W + 200, -200)),
    maxBoundsViscosity: 0.8
  });
  L.imageOverlay(ROOT + "assets/karte/wildemount.jpg", L.latLngBounds(ll(0, H), ll(W, 0))).addTo(map);
  var LAND = L.latLngBounds(ll(330, 1330), ll(1780, 60));
  // Keep the overview clear of the chapter list when it is open.
  function rand() {
    var box = el.querySelector(".karte-leiste");
    var w = box && !box.classList.contains("zu") ? box.offsetWidth + 20 : 0;
    return { paddingTopLeft: [w, 0] };
  }
  map.fitBounds(LAND);

  // Settlement labels only from a certain zoom on, so the overview stays readable.
  function zoomKlasse() {
    el.classList.toggle("karte-nah", map.getZoom() >= -0.25);
  }
  map.on("zoomend", zoomKlasse);

  // --- Regions -------------------------------------------------------------
  var regionen = L.layerGroup();
  D.REGIONEN.forEach(function (r) {
    var html = r.lexikon
      ? '<a href="' + lexikonUrl(r.lexikon) + '">' + esc(r.name) + "</a>"
      : esc(r.name);
    L.marker(ll(r.x, r.y), {
      icon: L.divIcon({ className: "karte-region", html: html, iconSize: null }),
      keyboard: false
    }).addTo(regionen);
  });

  // --- Settlements -------------------------------------------------------------
  var orteMitSchauplatz = {};
  D.SCHAUPLAETZE.forEach(function (o) { orteMitSchauplatz[o.name] = true; });
  var staedte = L.layerGroup();
  D.STAEDTE.forEach(function (s) {
    var name = s[0];
    if (orteMitSchauplatz[name]) return; // drawn as a place of play
    var lex = D.LEXIKON_ORTE[name];
    var html = "<h3>" + esc(name) + '</h3><p class="karte-art">' + esc(s[3]) + "</p>" +
      (lex ? '<p><a href="' + lexikonUrl(lex) + '">Im Lexikon →</a></p>' : "");
    L.circleMarker(ll(s[1], s[2]), {
      radius: 4, weight: 1.5, color: "#3b2f22", fillColor: "#f4ead2", fillOpacity: 1,
      className: lex ? "karte-stadt karte-stadt-lexikon" : "karte-stadt"
    }).bindTooltip(esc(name), {
      permanent: true, direction: "right", offset: [6, 0], className: "karte-stadt-label"
    }).bindPopup(html).addTo(staedte);
  });

  // --- Route ---------------------------------------------------------------
  var ART = {
    see: { text: "Seereise", style: { color: "#1f5f8b", weight: 3, dashArray: "8 6" } },
    land: { text: "Über Land", style: { color: "#8b2e1f", weight: 3 } },
    tief: { text: "Durch die Tiefpfade", style: { color: "#5b3a78", weight: 3, dashArray: "2 6" } },
    teleport: { text: "Teleport", style: { color: "#e0a800", weight: 4, dashArray: "1 9" } }
  };
  var route = L.layerGroup();
  var routenTeile = D.ROUTE.map(function (r) {
    var line = L.polyline(r.punkte.map(function (p) { return ll(p[0], p[1]); }),
      L.extend({ opacity: 0.85, lineCap: "round", className: "karte-route" }, ART[r.art].style));
    line.bindPopup("<h3>" + ART[r.art].text + "</h3>" + kapitelListe(r.kapitel));
    line.addTo(route);
    return { daten: r, layer: line, stil: ART[r.art].style };
  });

  // --- Places of play ------------------------------------------------------------
  var schauplaetze = L.layerGroup();
  var orte = D.SCHAUPLAETZE.map(function (o) {
    var lexLink = '<p><a href="' + lexikonUrl(o.lexikon, o.anker) + '">Im Lexikon →</a></p>';
    var html = "<h3>" + esc(o.name) + "</h3>" +
      (o.zusatz ? '<p class="karte-art">' + esc(o.zusatz) + "</p>" : "") +
      '<p class="karte-hier">Hier gespielt:</p>' + kapitelListe(o.schauplatz) + lexLink;
    var marker;
    if (o.bereich) {
      marker = L.marker(ll(o.x, o.y), {
        icon: L.divIcon({
          className: "karte-bereich",
          html: "<span>" + esc(o.name) + "</span>",
          iconSize: null
        }),
        riseOnHover: true
      });
    } else {
      marker = L.marker(ll(o.x, o.y), {
        icon: L.divIcon({
          className: "karte-ort",
          html: '<span class="karte-ort-punkt"></span><span class="karte-ort-name">' + esc(o.name) + "</span>",
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        }),
        riseOnHover: true
      });
    }
    marker.bindPopup(html, { minWidth: 240, maxHeight: 260, autoPanPadding: [20, 20] }).addTo(schauplaetze);
    return { daten: o, layer: marker };
  });

  regionen.addTo(map);
  staedte.addTo(map);
  route.addTo(map);
  schauplaetze.addTo(map);

  L.control.layers(null, {
    "Regionen": regionen,
    "Siedlungen": staedte,
    "Reiseweg": route,
    "Schauplätze": schauplaetze
  }, { position: "topright", collapsed: true }).addTo(map);

  // --- Chapter list ---------------------------------------------------------
  var aktiv = null;
  var liste;

  function hervorheben(n) {
    aktiv = n;
    var bounds = L.latLngBounds([]);
    orte.forEach(function (o) {
      var an = n == null || o.daten.schauplatz.indexOf(n) >= 0;
      var node = o.layer.getElement();
      if (node) node.classList.toggle("karte-gedimmt", !an);
      if (n != null && an) bounds.extend(o.layer.getLatLng());
    });
    routenTeile.forEach(function (t) {
      var an = n == null || t.daten.kapitel.indexOf(n) >= 0;
      t.layer.setStyle({ opacity: an ? 0.85 : 0.15, weight: (t.stil.weight || 3) + (n != null && an ? 1.5 : 0) });
      if (n != null && an) bounds.extend(t.layer.getBounds());
    });
    el.classList.toggle("karte-auswahl", n != null);
    if (liste) {
      liste.querySelectorAll("li").forEach(function (li) {
        li.classList.toggle("aktiv", Number(li.dataset.kapitel) === n);
      });
    }
    if (n != null && bounds.isValid()) {
      var r = rand().paddingTopLeft[0];
      map.flyToBounds(bounds, { paddingTopLeft: [r + 60, 60], paddingBottomRight: [60, 60], maxZoom: 0.5, duration: 0.8 });
    } else if (n == null) {
      map.flyToBounds(LAND, L.extend({ duration: 0.8 }, rand()));
    }
    var hash = n == null ? "" : "#kapitel-" + n;
    if (location.hash !== hash) history.replaceState(null, "", location.pathname + hash);
  }

  var Kapitelleiste = L.Control.extend({
    options: { position: "topleft" },
    onAdd: function () {
      var box = L.DomUtil.create("div", "karte-leiste");
      var kopf = L.DomUtil.create("button", "karte-leiste-kopf", box);
      kopf.type = "button";
      kopf.innerHTML = "Kapitel <span>▾</span>";
      liste = L.DomUtil.create("ol", "karte-leiste-liste", box);
      Object.keys(D.KAPITEL).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
        var li = L.DomUtil.create("li", "", liste);
        li.dataset.kapitel = n;
        var b = L.DomUtil.create("button", "", li);
        b.type = "button";
        b.innerHTML = '<span class="karte-nr">' + n + "</span> " + esc(D.KAPITEL[n][1]);
        b.title = "Auf der Karte zeigen";
        L.DomEvent.on(b, "click", function () { hervorheben(aktiv === n ? null : n); });
        var a = L.DomUtil.create("a", "karte-lesen", li);
        a.href = recapUrl(n);
        a.textContent = "lesen";
        a.title = "Kapitel lesen";
      });
      var alle = L.DomUtil.create("button", "karte-alle", box);
      alle.type = "button";
      alle.textContent = "Alles zeigen";
      L.DomEvent.on(alle, "click", function () { hervorheben(null); });
      L.DomEvent.on(kopf, "click", function () { box.classList.toggle("zu"); });
      if (window.matchMedia("(max-width: 1000px)").matches) box.classList.add("zu");
      L.DomEvent.disableClickPropagation(box);
      L.DomEvent.disableScrollPropagation(box);
      return box;
    }
  });
  new Kapitelleiste().addTo(map);
  // The list never reaches past the bottom of the map.
  function leistenHoehe() {
    var box = el.querySelector(".karte-leiste");
    if (box) box.style.maxHeight = Math.max(120, el.clientHeight - 100) + "px";
  }
  leistenHoehe();
  map.on("resize", leistenHoehe);
  map.fitBounds(LAND, rand());

  // --- Deep links: #kapitel-8, #ort-zadash ------------------------------------
  function ausHash() {
    var m = location.hash.match(/^#kapitel-(\d+)$/);
    if (m && D.KAPITEL[m[1]]) { hervorheben(Number(m[1])); return; }
    m = location.hash.match(/^#ort-(.+)$/);
    if (m) {
      var o = orte.filter(function (o) { return slug(o.daten.name) === m[1]; })[0];
      if (o) { map.setView(o.layer.getLatLng(), 0.5, { animate: false }); o.layer.openPopup(); }
    }
  }
  zoomKlasse();
  ausHash();
  window.addEventListener("hashchange", ausHash);
})();
