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
  // Glossary info in popups: loads the chronicle page of the entry and shows its
  // tagline and one section (the anchored one, otherwise the first). Kept per page.
  var seiten = {};
  function lexikonSeite(path) {
    var url = lexikonUrl(path);
    if (!seiten[url]) {
      seiten[url] = fetch(url, { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) { return new DOMParser().parseFromString(html, "text/html"); });
    }
    return seiten[url];
  }
  function lexikonAuszug(path, anker) {
    var url = lexikonUrl(path);
    return lexikonSeite(path).then(function (doc) {
      var art = doc.querySelector(".md-content .md-typeset") || doc.body;
      art.querySelectorAll(".headerlink").forEach(function (a) { a.remove(); });
      art.querySelectorAll("a[href]").forEach(function (a) {
        a.setAttribute("href", new URL(a.getAttribute("href"), url).href);
      });
      var out = "";
      var h1 = art.querySelector("h1");
      var tag = h1 && h1.nextElementSibling;
      if (tag && tag.tagName === "P") out += '<p class="karte-tagline">' + tag.innerHTML + "</p>";
      var h2s = Array.prototype.slice.call(art.querySelectorAll("h2"));
      var h2 = (anker && h2s.filter(function (h) { return h.id === anker; })[0]) || h2s[0];
      if (h2) {
        out += '<p class="karte-abschnitt">' + h2.textContent + "</p>";
        for (var n = h2.nextElementSibling; n && !/^H[12]$/.test(n.tagName); n = n.nextElementSibling) {
          var c = n.cloneNode(true);
          if (c.tagName === "UL" || c.tagName === "OL") {
            var items = c.querySelectorAll(":scope > li");
            for (var i = 3; i < items.length; i++) items[i].remove();
            out += c.outerHTML;
            if (items.length > 3) out += '<p class="karte-art">…</p>';
            break;
          }
          out += c.outerHTML;
          if (c.tagName === "P") break;
        }
      }
      return out;
    });
  }
  // Popup with glossary info: "kopf" above, "fuss" below the excerpt.
  function infoPopup(layer, path, anker, kopf, fuss, opts) {
    var link = '<p class="karte-mehr"><a href="' + lexikonUrl(path, anker) + '">Mehr im Lexikon →</a></p>';
    var geladen = false;
    layer.bindPopup(kopf + fuss + '<div class="karte-info karte-art">Lädt …</div>' + link,
      L.extend({ minWidth: 260, maxWidth: 340, maxHeight: 300, autoPanPadding: [20, 20] }, opts));
    layer.on("popupopen", function (e) {
      if (geladen) return;
      lexikonAuszug(path, anker).then(function (info) {
        geladen = true;
        e.popup.setContent(kopf + '<div class="karte-info">' + info + "</div>" + fuss + link);
      }, function () {
        e.popup.setContent(kopf + fuss + link);
      });
    });
  }

  // "Stadt · 12.090 Einwohner" and "Region · Herrschaft" for a settlement.
  function eckdaten(name, art) {
    var i = D.STADT_INFO[name];
    if (!i) return art ? '<p class="karte-art">' + esc(art) + "</p>" : "";
    var her = i[2];
    var herHtml = her && D.HERRSCHAFT_LEXIKON[her]
      ? '<a href="' + lexikonUrl(D.HERRSCHAFT_LEXIKON[her]) + '">' + esc(her) + "</a>"
      : esc(her);
    var zeile1 = [art, i[0] ? i[0] + " Einwohner" : ""].filter(Boolean).map(esc).join(" · ");
    var zeile2 = [esc(i[1]), herHtml].filter(Boolean).join(" · ");
    return '<p class="karte-art">' + zeile1 + "</p>" + (zeile2 ? '<p class="karte-lage">' + zeile2 + "</p>" : "");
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
    maxZoom: 3,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    attributionControl: false,
    maxBounds: L.latLngBounds(ll(-200, H + 200), ll(W + 200, -200)),
    maxBoundsViscosity: 0.8
  });
  // The labelled poster as tiles: assets/karte/kacheln/{z}/{x}/{y}.webp, zoom -2…2,
  // in the pixel frame of a 2048 × 1453 image (the poster itself is 9300 × 6600).
  var BILD = L.latLngBounds(ll(0, H), ll(W, 0));
  L.tileLayer(ROOT + "assets/karte/kacheln/{z}/{x}/{y}.webp", {
    bounds: BILD, minZoom: -2, maxZoom: 3, minNativeZoom: -2, maxNativeZoom: 2, tileSize: 256, noWrap: true
  }).addTo(map);
  var LAND = L.latLngBounds(ll(330, 1330), ll(1780, 60));
  // Keep the overview clear of the chapter list when it is open.
  function rand() {
    var box = el.querySelector(".karte-leiste");
    var w = box && !box.classList.contains("zu") ? box.offsetWidth + 20 : 0;
    return { paddingTopLeft: [w, 0] };
  }
  map.fitBounds(LAND);

  // Labels drawn in the poster's own style grow with the map like the printed ones.
  function skala() { el.style.setProperty("--karte-skala", Math.pow(2, map.getZoom())); }
  map.on("zoom", skala);
  skala();

  // Invisible click area over a name printed on the poster.
  function namensfeld(f) {
    return L.rectangle(L.latLngBounds(ll(f[0] - 2, f[3] + 2), ll(f[2] + 2, f[1] - 2)), {
      stroke: false, fill: true, fillColor: "#234e52", fillOpacity: 0, className: "karte-namensfeld"
    });
  }
  // A click on the printed name opens the popup of the dot.
  function anDenPunkt(feld, marker) {
    feld.on("click", function (e) { L.DomEvent.stop(e); marker.openPopup(); });
  }

  // --- Regions -------------------------------------------------------------
  var regionen = L.layerGroup();
  var regionMarker = {};
  D.REGIONEN.forEach(function (r) {
    if (!r.lexikon) return;
    var f = namensfeld(r.feld);
    f.options.className += " karte-region-feld";
    infoPopup(f, r.lexikon, null, "<h3>" + esc(r.name) + "</h3>", "");
    f.addTo(regionen);
    regionMarker[slug(r.name)] = f;
  });

  // --- Landscape names: forests, mountains, waters, islands, roads -----------
  var landschaft = L.layerGroup();
  var landschaftFeld = {};
  (D.LANDSCHAFT || []).forEach(function (o) {
    var html = "<h3>" + esc(o[0]) + '</h3><p class="karte-art">' + esc(o[1]) + "</p>" +
      '<p class="karte-lage">' + esc(o[2]) + '</p><p class="karte-tagline">' + esc(o[3]) + "</p>";
    o[4].forEach(function (p, i) {
      var f = L.polygon(p.map(function (q) { return ll(q[0], q[1]); }), {
        stroke: false, fill: true, fillColor: "#234e52", fillOpacity: 0, className: "karte-namensfeld"
      });
      f.bindPopup(html, { minWidth: 240, maxWidth: 340, autoPanPadding: [20, 20] });
      f.addTo(landschaft);
      if (!i && !landschaftFeld[slug(o[0])]) landschaftFeld[slug(o[0])] = f;
    });
  });

  // --- Settlements -------------------------------------------------------------
  var orteMitSchauplatz = {};
  D.SCHAUPLAETZE.forEach(function (o) { orteMitSchauplatz[o.name] = true; });
  var staedte = L.layerGroup();
  var staedteMarker = {};
  D.STAEDTE.forEach(function (s) {
    var name = s[0];
    if (orteMitSchauplatz[name]) return; // drawn as a place of play
    var lex = D.LEXIKON_ORTE[name];
    var info = D.STADT_INFO[name];
    var kopf = "<h3>" + esc(name) + "</h3>" + eckdaten(name, s[3]);
    var m = L.marker(ll(s[1], s[2]), {
      icon: L.divIcon({
        className: "karte-stadt",
        html: '<span class="karte-stadt-punkt"></span>',
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      }),
      title: name,
      riseOnHover: true
    });
    if (lex) infoPopup(m, lex, null, kopf, "");
    else m.bindPopup(kopf + (info && info[3] ? '<p class="karte-tagline">' + esc(info[3]) + "</p>" : ""),
      { minWidth: 240, maxWidth: 340, autoPanPadding: [20, 20] });
    m.addTo(staedte);
    var f = namensfeld(D.NAMENSFELDER[name]);
    anDenPunkt(f, m);
    f.addTo(staedte);
    staedteMarker[slug(name)] = m;
  });

  // Further places printed on the poster (ruins, mines, holy sites …).
  D.ORTE_KARTE.forEach(function (o) {
    var name = o[0];
    var m = L.marker(ll(o[1], o[2]), {
      icon: L.divIcon({ className: "karte-stadt", html: '<span class="karte-stadt-punkt"></span>', iconSize: [14, 14], iconAnchor: [7, 7] }),
      title: name,
      riseOnHover: true
    });
    m.bindPopup("<h3>" + esc(name) + '</h3><p class="karte-art">' + esc(o[3]) + "</p>" +
      '<p class="karte-lage">' + esc(o[4]) + '</p><p class="karte-tagline">' + esc(o[5]) + "</p>",
      { minWidth: 240, maxWidth: 340, autoPanPadding: [20, 20] });
    m.addTo(staedte);
    var f = namensfeld(o[6]);
    anDenPunkt(f, m);
    f.addTo(staedte);
    staedteMarker[slug(name)] = m;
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
    var stadt = D.STAEDTE.filter(function (s) { return s[0] === o.name; })[0];
    var kopf = "<h3>" + esc(o.name) + "</h3>" +
      (o.zusatz ? '<p class="karte-art">' + esc(o.zusatz) + "</p>" : "") +
      (stadt ? eckdaten(o.name, stadt[3]) : "") +
      '<p class="karte-hier">Hier gespielt:</p>' + kapitelListe(o.schauplatz);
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
          html: '<span class="karte-ort-punkt"></span>',
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        }),
        riseOnHover: true
      });
    }
    infoPopup(marker, o.lexikon, o.anker, kopf, "");
    marker.addTo(schauplaetze);
    if (stadt) {
      // The poster prints the name already: click area over it.
      var f = namensfeld(D.NAMENSFELDER[o.name]);
      anDenPunkt(f, marker);
      f.addTo(schauplaetze);
    } else if (!o.bereich) {
      // Not on the poster: white dot and name drawn in its style, under the red marker.
      var druck = L.marker(ll(o.x, o.y), {
        icon: L.divIcon({
          className: "karte-druck karte-druck-" + (o.beschriftung || "rechts"),
          html: '<span class="karte-druck-punkt"></span><span class="karte-druck-name">' + esc(o.name) + "</span>",
          iconSize: [0, 0]
        }),
        zIndexOffset: -1000,
        keyboard: false
      });
      anDenPunkt(druck, marker);
      druck.addTo(schauplaetze);
    }
    return { daten: o, layer: marker };
  });

  regionen.addTo(map);
  landschaft.addTo(map);
  staedte.addTo(map);
  route.addTo(map);
  schauplaetze.addTo(map);

  L.control.layers(null, {
    "Siedlungen": staedte,
    "Reiseweg": route,
    "Schauplätze": schauplaetze
  }, { position: "topright", collapsed: true }).addTo(map);

  // --- Route on/off --------------------------------------------------------
  var Routenschalter = L.Control.extend({
    options: { position: "topright" },
    onAdd: function () {
      var b = L.DomUtil.create("button", "karte-schalter");
      b.type = "button";
      function zeigen() {
        var an = map.hasLayer(route);
        b.classList.toggle("aus", !an);
        b.innerHTML = '<span class="karte-schalter-linie"></span>Reiseweg ' + (an ? "ausblenden" : "einblenden");
        b.setAttribute("aria-pressed", an ? "true" : "false");
      }
      L.DomEvent.on(b, "click", function (e) {
        L.DomEvent.stop(e);
        if (map.hasLayer(route)) map.removeLayer(route); else map.addLayer(route);
      });
      // Stays in step with the layer menu.
      map.on("layeradd layerremove", function (e) { if (e.layer === route) zeigen(); });
      zeigen();
      L.DomEvent.disableClickPropagation(b);
      return b;
    }
  });
  new Routenschalter().addTo(map);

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
    // Lexikon pages link with ?ort=… (the build checks #anchors, not parameters).
    m = location.hash.match(/^#ort-(.+)$/) || location.search.match(/[?&]ort=([a-z0-9-]+)/);
    if (m) {
      var o = orte.filter(function (o) { return slug(o.daten.name) === m[1]; })[0];
      var layer = o ? o.layer : staedteMarker[m[1]];
      var region = !layer && (regionMarker[m[1]] || landschaftFeld[m[1]]);
      if (layer) { map.setView(layer.getLatLng(), 0.5, { animate: false }); layer.openPopup(); }
      else if (region) {
        if (!map.hasLayer(regionen)) map.addLayer(regionen);
        map.setView(region.getBounds().getCenter(), -1, { animate: false });
        if (region.getPopup()) region.openPopup();
      }
    }
  }
  ausHash();
  window.addEventListener("hashchange", ausHash);
})();
