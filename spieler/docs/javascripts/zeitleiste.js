// Timeline page (zeitleiste.md, CAMPAIGN_WORKFLOW.md section 17). Chapter titles come from karte-daten.js.
// Maintained at the session commit: add the new chapter to KAPITEL_DATUM, extend ORTE,
// move HEUTE and, if the group learned of something datable, add it to EREIGNISSE.
// Days are counted from 1 Brussendar 835 PD (= day 1): Sydenstar d = 31 + d, Fessuran d = 63 + d.
(function () {
  var D = window.KARTE;
  var script = document.currentScript;
  var ROOT = new URL("..", script ? script.src : location.href).href;

  var B = function (d) { return d; }, S = function (d) { return 31 + d; }, F = function (d) { return 63 + d; };

  var MONATE = [["Brussendar", 31, 0], ["Sydenstar", 32, 31], ["Fessuran", 29, 63]];
  var WOCHE = ["Miresen", "Grissen", "Whelsen", "Conthsen", "Folsen", "Yulisen", "Da’leysen"];
  var JAHR = "835 PD";

  // Today: the weekday comes from the world calendar in Foundry.
  var HEUTE = F(18), HEUTE_WOCHENTAG = 5;
  var START = B(20);

  // Where the group was, day by day: [from, to (inclusive), place, kind, how]
  var ORTE = [
    [B(20), B(21), "Palebank Village", "dorf", ""],
    [B(22), B(26), "Auf See", "see", "Mit dem Schiff nach Eiselcross (5 Tage)"],
    [B(27), B(27), "Syrinlya", "eisort", ""],
    [B(28), S(0), "Eiselcross", "eis", "Mit dem Hundeschlitten nach Salsvault (5 Tage)"],
    [S(1), S(3), "Salsvault", "eisort", ""],
    [S(4), S(7), "Eiselcross", "eis", "Mit dem Hundeschlitten zurück (5 Tage)"],
    [S(8), S(9), "Syrinlya", "eisort", ""],
    [S(10), S(22), "Auf See", "see", "Zwei Wochen auf See bis Graukiel"],
    [S(23), S(23), "Graukiel", "graukiel", ""],
    [S(24), S(25), "Jigow", "xhorhas", ""],
    [S(26), S(28), "Xhorhas", "xhorhasweg", "Über Land nach Rosohna (4 Tage)"],
    [S(29), S(31), "Rosohna", "rosohna", ""],
    [F(1), F(5), "Tiefpfade", "tief", "Durch die Tiefpfade nach Alfield (7 Tage)"],
    [F(6), F(9), "Zadash", "zadash", ""],
    [F(10), F(15), "Tiefpfade", "tief", "Mit Quorra durch die Tiefpfade zurück (7 Tage)"],
    [F(16), F(17), "Rosohna", "rosohna", ""],
    [F(18), F(18), "Nicodranas", "nicodranas", "Per Teleport"]
  ];

  var ARTEN = [
    ["dorf", "Greying Wildlands"], ["see", "Auf See"], ["eis", "Eiselcross"], ["graukiel", "Graukiel"],
    ["xhorhas", "Xhorhas"], ["rosohna", "Rosohna"], ["tief", "Tiefpfade"], ["zadash", "Zadash"], ["nicodranas", "Nicodranas"]
  ];
  var FARBE = { eisort: "eis", xhorhasweg: "xhorhas" };

  // Chapter → [first day, last day]
  var KAPITEL_DATUM = {
    1: [B(20), B(22)], 2: [B(22), S(3)], 3: [S(3), S(9)], 4: [S(9), S(23)], 5: [S(24), S(25)],
    6: [S(25), S(29)], 7: [S(29), S(31)], 8: [S(31), F(6)], 9: [F(6), F(7)], 10: [F(8), F(9)],
    11: [F(9), F(9)], 12: [F(9), F(9)], 13: [F(10), F(10)], 14: [F(10), F(16)], 15: [F(16), F(16)],
    16: [F(16), F(17)], 17: [F(17), F(17)], 18: [F(18), F(18)]
  };

  // [day, kind, name, text, approximate]
  var EREIGNISSE = [
    [B(20), "fest", "Elvendawn", "Mittsommer. Die Elfen feiern ihr erstes Hervortreten aus dem Feywild."],
    [S(7), "fest", "Highsummer", "Feiertag des Pelor. Im Empire wirbt das Militär an diesem Tag mit Festessen um Rekruten."],
    [S(14), "fest", "Morn of Largesse", "Feiertag im exandrischen Kalender."],
    [F(2), "gruppe", "Ryxxar verschwindet", "Ryxxar verschwindet in den Tunneln unter Rosohna.", true],
    [F(3), "fest", "Harvest’s Close", "Herbstanfang. Auf dem Land wird gefeiert, in den Städten gibt es Jahrmärkte."],
    [F(3), "krieg", "Kriegsausbruch", "Krieg zwischen dem Dwendalian Empire und der Kryn Dynasty."]
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function datum(t) {
    for (var i = MONATE.length - 1; i >= 0; i--) if (t > MONATE[i][2]) return [t - MONATE[i][2], MONATE[i][0]];
  }
  function datumText(t) { var d = datum(t); return d[0] + ". " + d[1]; }
  function wochentag(t) { return WOCHE[(((t - HEUTE + HEUTE_WOCHENTAG) % 7) + 7) % 7]; }
  function spanne(a, b) {
    if (a === b) return datumText(a);
    var x = datum(a), y = datum(b);
    return x[1] === y[1] ? x[0] + ".–" + y[0] + ". " + y[1] : datumText(a) + " – " + datumText(b);
  }
  function recapUrl(n) { return ROOT + "recap/" + D.KAPITEL[n][0] + "/"; }
  function titel(n) { return D.KAPITEL[n][1]; }
  function ortAm(t) { var o = null; ORTE.forEach(function (x) { if (t >= x[0] && t <= x[1]) o = x; }); return o; }
  function kapitelAm(t) { var k = []; Object.keys(KAPITEL_DATUM).forEach(function (n) { var s = KAPITEL_DATUM[n]; if (t >= s[0] && t <= s[1]) k.push(+n); }); return k; }
  function ereignisseAm(t) { return EREIGNISSE.filter(function (e) { return e[0] === t; }); }
  function farbe(art) { return FARBE[art] || art; }
  function el(id) { return document.getElementById(id); }
  var tage = HEUTE - START + 1;

  // --- Today
  (function () {
    var box = el("zl-heute"); if (!box) return;
    var krieg = HEUTE - F(3);
    var o = ortAm(HEUTE);
    box.innerHTML =
      '<div class="zl-heute-datum"><span class="zl-heute-tag">' + datum(HEUTE)[0] + '</span><span>' + datum(HEUTE)[1] + " " + JAHR + "<br><small>" + wochentag(HEUTE) + " · Herbst</small></span></div>" +
      '<dl class="zl-heute-zahlen">' +
      "<div><dt>Tag der Reise</dt><dd>" + tage + "</dd></div>" +
      "<div><dt>Seit Kriegsausbruch</dt><dd>" + krieg + " Tage</dd></div>" +
      "<div><dt>Aufenthalt</dt><dd>" + esc(o ? o[2] : "–") + "</dd></div></dl>";
  })();

  // --- Timeline strip
  (function () {
    var box = el("zl-strahl"); if (!box) return;
    var px = 26, w = tage * px;
    function x(t) { return (t - START) * px; }
    var h = [];
    h.push('<div class="zl-strahl-innen" style="width:' + w + 'px">');
    // seasons
    h.push('<div class="zl-zeile zl-jahreszeit"><span class="zl-sommer" style="left:0;width:' + x(F(3)) + 'px">Sommer</span>' +
      '<span class="zl-herbst" style="left:' + x(F(3)) + "px;width:" + (w - x(F(3))) + 'px">Herbst</span></div>');
    // places
    h.push('<div class="zl-zeile zl-orte">');
    ORTE.forEach(function (o) {
      var b = (o[1] - o[0] + 1) * px;
      h.push('<span class="zl-ort zl-art-' + farbe(o[3]) + '" style="left:' + x(o[0]) + "px;width:" + b + 'px" title="' +
        esc(o[2] + " · " + spanne(o[0], o[1]) + (o[4] ? " · " + o[4] : "")) + '">' + (b >= 70 ? esc(o[2]) : "") + "</span>");
    });
    h.push("</div>");
    // chapters, stacked in lanes so that same-day chapters do not overlap
    var bahnen = [], kap = [];
    Object.keys(KAPITEL_DATUM).forEach(function (n) {
      var s = KAPITEL_DATUM[n], l = x(s[0]), r = x(s[1]) + px;
      var b = 0; while (bahnen[b] !== undefined && bahnen[b] > l) b++;
      bahnen[b] = r;
      kap.push('<a class="zl-kap" href="' + recapUrl(n) + '" style="left:' + l + "px;width:" + (r - l - 2) + "px;top:" + (b * 26) + 'px" title="' +
        esc("Kapitel " + n + ": " + titel(n).replace(/^\S+\s/, "") + " · " + spanne(s[0], s[1])) + '"><span>' + n + "</span></a>");
    });
    h.push('<div class="zl-zeile zl-kapitelzeile" style="height:' + (bahnen.length * 26) + 'px">' + kap.join("") + "</div>");
    // events
    // events, stacked in lanes by the estimated width of their label
    var spuren = [], ev = [];
    EREIGNISSE.slice().sort(function (a, b) { return a[0] - b[0]; }).forEach(function (e) {
      var l = x(e[0]) + px / 2 - 6, r = l + 22 + e[2].length * 6.6;
      var b = 0; while (spuren[b] !== undefined && spuren[b] > l) b++;
      spuren[b] = r + 8;
      ev.push('<span class="zl-ereignis zl-' + e[1] + '" style="left:' + l + "px;top:" + (b * 22) + 'px" title="' +
        esc((e[4] ? "um den " : "") + datumText(e[0]) + " · " + e[2] + ": " + e[3]) + '"><i></i>' + esc(e[2]) + "</span>");
    });
    h.push('<div class="zl-zeile zl-ereignisse" style="height:' + (spuren.length * 22 + 6) + 'px">' + ev.join("") + "</div>");
    // axis
    h.push('<div class="zl-zeile zl-achse">');
    for (var t = START; t <= HEUTE; t++) {
      var d = datum(t);
      if (d[0] === 1 || t === START) h.push('<span class="zl-monat" style="left:' + x(t) + 'px">' + d[1] + "</span>");
      if (d[0] % 5 === 0 || d[0] === 1) h.push('<span class="zl-tick" style="left:' + (x(t) + px / 2) + 'px">' + d[0] + "</span>");
    }
    h.push("</div>");
    h.push('<div class="zl-heute-linie" style="left:' + (x(HEUTE) + px / 2) + 'px"><span>heute</span></div>');
    h.push('<div class="zl-krieg-linie" style="left:' + x(F(3)) + 'px"></div>');
    h.push("</div>");
    box.innerHTML = h.join("");
    box.scrollLeft = box.scrollWidth;
  })();

  // --- Legend
  (function () {
    var box = el("zl-legende"); if (!box) return;
    box.innerHTML = ARTEN.map(function (a) { return '<span><i class="zl-art-' + a[0] + '"></i>' + esc(a[1]) + "</span>"; }).join("") +
      '<span><i class="zl-sym zl-fest"></i>Feiertag</span><span><i class="zl-sym zl-krieg"></i>Krieg</span><span><i class="zl-sym zl-gruppe"></i>Ereignis</span>';
  })();

  // --- Calendar
  (function () {
    var box = el("zl-kalender"); if (!box) return;
    var h = [];
    MONATE.forEach(function (m) {
      h.push('<section class="zl-monatsblatt"><h3>' + m[0] + ' <small>' + JAHR + "</small></h3><div class=\"zl-raster\">");
      WOCHE.forEach(function (w) { h.push('<span class="zl-wt" title="' + w + '">' + w.slice(0, 2) + "</span>"); });
      var erster = m[2] + 1;
      var leer = WOCHE.indexOf(wochentag(erster));
      for (var i = 0; i < leer; i++) h.push("<span></span>");
      for (var d = 1; d <= m[1]; d++) {
        var t = m[2] + d, o = ortAm(t), k = kapitelAm(t), e = ereignisseAm(t);
        var cls = ["zl-tag"];
        if (t < START || t > HEUTE) cls.push("zl-aus");
        else if (o) cls.push("zl-art-" + farbe(o[3]));
        if (t === HEUTE) cls.push("zl-heutetag");
        var tip = d + ". " + m[0] + " · " + wochentag(t);
        if (o && t >= START && t <= HEUTE) tip += "\n" + o[2] + (o[4] ? " – " + o[4] : "");
        k.forEach(function (n) { tip += "\nKapitel " + n + ": " + titel(n).replace(/^\S+\s/, ""); });
        e.forEach(function (x) { tip += "\n" + (x[4] ? "um diesen Tag: " : "") + x[2] + " – " + x[3]; });
        var starts = k.filter(function (n) { return KAPITEL_DATUM[n][0] === t; });
        var inhalt = '<b>' + d + "</b>";
        if (starts.length) inhalt += '<span class="zl-kapnr">' + starts.join(" ") + "</span>";
        if (e.length) inhalt += '<span class="zl-punkte">' + e.map(function (x) { return '<i class="zl-sym zl-' + x[1] + '"></i>'; }).join("") + "</span>";
        // every day of a chapter opens it; on a day where chapters begin, the first of them
        var ziel = starts.length ? starts[0] : k[k.length - 1];
        var tag = ziel && t >= START && t <= HEUTE ? "a" : "span";
        h.push("<" + tag + ' class="' + cls.join(" ") + '" title="' + esc(tip) + '"' + (tag === "a" ? ' href="' + recapUrl(ziel) + '"' : "") + ">" + inhalt + "</" + tag + ">");
      }
      h.push("</div></section>");
    });
    box.innerHTML = h.join("");
  })();

  // --- Chapter chronicle
  (function () {
    var box = el("zl-chronik"); if (!box) return;
    var h = ['<ol class="zl-liste">'];
    var monat = "";
    Object.keys(KAPITEL_DATUM).forEach(function (n) {
      var s = KAPITEL_DATUM[n], o = ortAm(s[1]);
      var m = datum(s[0])[1];
      if (m !== monat) { h.push('<li class="zl-liste-monat">' + m + " " + JAHR + "</li>"); monat = m; }
      var dauer = s[1] - s[0] + 1;
      // journeys that begin within the chapter (a journey starting on its last day belongs to the next one)
      var reise = ORTE.filter(function (x) { return x[4] && x[0] >= s[0] && x[0] <= s[1] && (x[0] < s[1] || s[0] === s[1]); })
        .map(function (x) { return esc(x[4]); });
      var ev = EREIGNISSE.filter(function (e) { return e[0] >= s[0] && e[0] <= s[1] && e[1] !== "fest"; })
        .map(function (e) { return '<span class="zl-chip zl-' + e[1] + '">' + (e[4] ? "um den " : "") + datumText(e[0]) + ": " + esc(e[2]) + "</span>"; });
      h.push('<li class="zl-eintrag zl-art-rand-' + farbe(o ? o[3] : "") + '"><div class="zl-eintrag-datum">' + spanne(s[0], s[1]) +
        "<small>" + (dauer > 1 ? dauer + " Tage" : wochentag(s[0])) + "</small></div>" +
        '<div class="zl-eintrag-text"><a href="' + recapUrl(n) + '"><span class="zl-nr">' + n + "</span> " + esc(titel(n)) + "</a>" +
        (reise.length ? '<p>' + reise.join(" · ") + "</p>" : "") + (ev.length ? "<p>" + ev.join(" ") + "</p>" : "") + "</div></li>");
    });
    h.push("</ol>");
    box.innerHTML = h.join("");
  })();
})();
