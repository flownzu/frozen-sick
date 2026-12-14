// Data for the interactive map (karte.md, CAMPAIGN_WORKFLOW.md section 17).
// Coordinates are pixels on assets/karte/wildemount.jpg (2048 × 1453, origin top left).
// Settlements were read off the labelled regional maps of the Explorer’s Guide and projected onto the poster map.
// Maintained at the session commit: add a new chapter to KAPITEL, its number to the
// places where it is set (schauplatz) and, if the group travelled, a leg to ROUTE.
window.KARTE = {
  // Recap chapters: number → [file name in recap/ without .md, title]
  KAPITEL: {
    1: ["01-Palebank-Village-und-Frozen-Sick", "🧊 Palebank Village und Frozen Sick"],
    2: ["02-Salsvault-und-die-Quelle-der-Seuche", "🧭 Salsvault und die Quelle der Seuche"],
    3: ["03-Syrinlya-Schmuggel-und-Angriff-auf-See", "🌊 Syrinlya, Schmuggel und Angriff auf See"],
    4: ["04-Abschied-Tarnung-und-das-Raetsel-von-Graukiel", "🌫️ Abschied, Tarnung und das Rätsel von Graukiel"],
    5: ["05-Jigow-und-die-ersten-Wahrheiten-ueber-VESTRIS", "🌴 Jigow und die ersten Wahrheiten über VESTRIS"],
    6: ["06-Durch-Xhorhas-Nyms-Vision-und-die-Ankunft-in-Rosohna", "🌌 Durch Xhorhas, Nyms Vision und die Ankunft in Rosohna"],
    7: ["07-Rosohna-und-der-Auftrag-der-Bright-Queen", "👑 Rosohna und der Auftrag der Bright Queen"],
    8: ["08-Durch-die-Tiefpfade-der-Penumbra-nach-Zadash", "🗻 Durch die Tiefpfade der Penumbra nach Zadash"],
    9: ["09-Schattenkontakte-und-Heist-Planung-in-Zadash", "🕯️ Schattenkontakte und Heist-Planung in Zadash"],
    10: ["10-Vorbereitung-des-Einbruchs", "📚 Vorbereitung des Einbruchs"],
    11: ["11-Infiltration-der-Halls-of-Erudition", "🏛️ Infiltration der Halls of Erudition"],
    12: ["12-Quorra-Beweise-und-die-Flucht-aus-Zadash", "🧬 Quorra, Beweise und die Flucht aus Zadash"],
    13: ["13-Die-Stimme-im-Stein", "📡 Die Stimme im Stein"],
    14: ["14-Rueckkehr-nach-Rosohna-und-Ryxxars-Verschwinden", "🏙️ Rückkehr nach Rosohna und Ryxxars Verschwinden"],
    15: ["15-Esseks-Besuch-und-Ryxxars-verzoegerte-Warnung", "📨 Esseks Besuch und Ryxxars verzögerte Warnung"],
    16: ["16-Die-Nacht-vor-der-Audienz", "🌙 Die Nacht vor der Audienz"],
    17: ["17-Die-Audienz-und-die-Phasenkapsel", "⏳ Die Audienz und die Phasenkapsel"],
    18: ["18-Der-Morgen-danach", "⚓ Der Morgen danach"]
  },

  // Places where the group was. schauplatz: chapters that take place there.
  // lexikon: page below lexikon/ without .md. bereich: true = area label, not a point.
  SCHAUPLAETZE: [
    { name: "Palebank Village", x: 1222, y: 308, lexikon: "orte/Palebank-Village", schauplatz: [1] },
    { name: "Eiselcross", x: 850, y: 150, lexikon: "orte/Eiselcross", schauplatz: [2], bereich: true, zusatz: "Salsvault" },
    { name: "Syrinlya", x: 1024, y: 241, lexikon: "orte/Eiselcross", anker: "syrinlya", schauplatz: [3] },
    { name: "Graukiel", x: 1588, y: 566, lexikon: "orte/Graukiel", schauplatz: [4] },
    { name: "Jigow", x: 1399, y: 708, lexikon: "orte/Jigow", schauplatz: [5] },
    { name: "Rosohna", x: 1491, y: 879, lexikon: "orte/Rosohna", schauplatz: [6, 7, 8, 14, 15, 16, 17, 18] },
    { name: "Tiefpfade der Penumbra", x: 1290, y: 945, lexikon: "orte/Xhorhas", anker: "die-tiefpfade-unter-der-penumbra", schauplatz: [8, 14], bereich: true },
    { name: "Alfield", x: 1051, y: 911, lexikon: "orte/Alfield", schauplatz: [8, 12] },
    { name: "Zadash", x: 1028, y: 835, lexikon: "orte/Zadash", schauplatz: [8, 9, 10, 11, 12] },
    { name: "Nicodranas", x: 958, y: 1157, lexikon: "orte/Nicodranas", schauplatz: [18] }
  ],

  // Journey in playing order. art: see (ship), land, tief (underground), teleport.
  ROUTE: [
    { kapitel: [2], art: "see", punkte: [[1222, 308], [1228, 285], [1205, 255], [1175, 208], [1120, 202], [1075, 230], [1035, 280], [980, 302], [930, 308]] },
    { kapitel: [2], art: "land", punkte: [[930, 308], [885, 245], [850, 150]] },
    { kapitel: [3], art: "see", punkte: [[930, 308], [985, 302], [1030, 274], [1040, 252], [1024, 241]] },
    { kapitel: [3, 4], art: "see", punkte: [[1024, 241], [1045, 228], [1090, 200], [1160, 188], [1240, 205], [1330, 245], [1515, 285], [1532, 430], [1560, 510], [1588, 540], [1588, 566]] },
    { kapitel: [5], art: "see", punkte: [[1588, 566], [1560, 572], [1530, 600], [1470, 650], [1418, 695], [1399, 708]] },
    { kapitel: [6], art: "land", punkte: [[1399, 708], [1410, 780], [1450, 840], [1491, 879]] },
    { kapitel: [8], art: "tief", punkte: [[1491, 879], [1400, 888], [1290, 902], [1170, 908], [1051, 911]] },
    { kapitel: [8], art: "land", punkte: [[1051, 911], [1028, 835]] },
    { kapitel: [12], art: "land", punkte: [[1028, 835], [1051, 911]] },
    { kapitel: [13, 14], art: "tief", punkte: [[1051, 911], [1170, 920], [1290, 916], [1400, 900], [1491, 879]] },
    { kapitel: [18], art: "teleport", punkte: [[1491, 879], [1230, 1075], [958, 1157]] }
  ],

  // Regions as labels; lexikon optional.
  REGIONEN: [
    { name: "Dwendalian Empire", x: 930, y: 700, lexikon: "fraktionen/Dwendalian-Empire" },
    { name: "Marrow Valley", x: 1140, y: 795 },
    { name: "Xhorhas", x: 1350, y: 667, lexikon: "orte/Xhorhas" },
    { name: "Blightshore", x: 1640, y: 940 },
    { name: "Menagerie Coast", x: 515, y: 900, lexikon: "orte/Menagerie-Coast" },
    { name: "Greying Wildlands", x: 1300, y: 275 },
    { name: "Eiselcross", x: 725, y: 300, lexikon: "orte/Eiselcross" }
  ],

  // Settlements of Wildemount: [name, x, y, kind]. Lexikon links come from LEXIKON_ORTE.
  STAEDTE: [
    ["Alfield", 1051, 911, "Kleinstadt"],
    ["Allowak’s Sanctuary", 875, 230, "Siedlung"],
    ["Asarius", 1310, 849, "Stadt"],
    ["Ashguard Garrison", 1248, 779, "Festung"],
    ["Balenpost", 922, 295, "Außenposten"],
    ["Bazzoxan", 1459, 792, "Kleinstadt"],
    ["Berleben", 1054, 759, "Kleinstadt"],
    ["Bladegarden", 1220, 751, "Stadt"],
    ["Blumenthal", 1029, 656, "Kleinstadt"],
    ["Boroftkrah", 1278, 537, "Siedlung"],
    ["Brokenbank", 654, 1171, "Siedlung"],
    ["Bysaes Tyl", 948, 492, "Stadt"],
    ["Charis", 1310, 1067, "Dorf"],
    ["Darktow", 395, 1292, "Kleinstadt"],
    ["Deastok", 895, 878, "Stadt"],
    ["Druvenlode", 1008, 672, "Stadt"],
    ["Felderwin", 1145, 852, "Siedlung"],
    ["Feolinn", 866, 1057, "Stadt"],
    ["Grimgolir", 1238, 660, "Stadt"],
    ["Gwardan", 624, 822, "Stadt"],
    ["Hupperdook", 1124, 703, "Stadt"],
    ["Icehaven", 821, 587, "Stadt"],
    ["Igrathad", 1274, 967, "Siedlung"],
    ["Jigow", 1399, 708, "Stadt"],
    ["Kamordah", 896, 810, "Stadt"],
    ["New Haxon", 1558, 1019, "Stadt"],
    ["Nicodranas", 958, 1157, "Stadt"],
    ["Nogvurot", 1104, 624, "Stadt"],
    ["Odessloe", 993, 619, "Stadt"],
    ["Othe", 845, 947, "Stadt"],
    ["Palebank Village", 1222, 308, "Siedlung"],
    ["Palma Flora", 701, 1070, "Siedlung"],
    ["Port Damali", 717, 997, "Stadt"],
    ["Port Zoon", 874, 1122, "Stadt"],
    ["Pride’s Call", 833, 749, "Stadt"],
    ["Rexxentrum", 1011, 636, "Stadt"],
    ["Rockguard Garrison", 1265, 703, "Festung"],
    ["Rosohna", 1491, 879, "Stadt"],
    ["Rotthold", 1510, 1084, "Stadt"],
    ["Shadycreek Run", 1124, 590, "Stadt"],
    ["Syrinlya", 1024, 241, "Außenposten"],
    ["Talonstadt", 1201, 835, "Siedlung"],
    ["Tomb of the Worm", 767, 200, "Siedlung"],
    ["Trostenwald", 1042, 953, "Stadt"],
    ["Tussoa", 727, 902, "Stadt"],
    ["Urzin", 1308, 727, "Siedlung"],
    ["Uthodurn", 1260, 393, "Stadt"],
    ["Vol’antim", 810, 818, "Siedlung"],
    ["Vurmas", 694, 178, "Siedlung"],
    ["Xarzith Kitril", 1242, 1138, "Stadt"],
    ["Yrrosa", 907, 663, "Kleinstadt"],
    ["Zadash", 1028, 835, "Stadt"]
  ],

  // Settlements with their own glossary entry (otherwise name only).
  LEXIKON_ORTE: {
    "Alfield": "orte/Alfield",
    "Bazzoxan": "orte/Bazzoxan",
    "Blumenthal": "orte/Blumenthal",
    "Jigow": "orte/Jigow",
    "Nicodranas": "orte/Nicodranas",
    "Palebank Village": "orte/Palebank-Village",
    "Port Damali": "orte/Port-Damali",
    "Rexxentrum": "orte/Rexxentrum",
    "Rosohna": "orte/Rosohna",
    "Syrinlya": "orte/Eiselcross",
    "Trostenwald": "orte/Trostenwald",
    "Zadash": "orte/Zadash"
  }
};
