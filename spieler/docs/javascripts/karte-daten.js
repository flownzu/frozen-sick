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
    { name: "Salsvault", x: 922, y: 206, lexikon: "orte/Eiselcross", anker: "salsvault", schauplatz: [2] },
    { name: "Syrinlya", x: 1024, y: 241, lexikon: "orte/Eiselcross", anker: "syrinlya", schauplatz: [2, 3] },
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
    { kapitel: [2], art: "see", punkte: [[1222, 308], [1228, 285], [1205, 255], [1175, 208], [1120, 202], [1065, 222], [1024, 241]] },
    { kapitel: [2], art: "land", punkte: [[1024, 241], [1005, 253], [970, 255], [935, 249], [919, 230], [922, 206]] },
    { kapitel: [3], art: "land", punkte: [[922, 206], [924, 232], [938, 254], [972, 260], [1008, 257], [1024, 241]] },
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

  // General knowledge about each settlement: [inhabitants, region, rule, short text].
  // From the published canon (Explorer’s Guide, Kurzprofil of the dossiers in orte/);
  // only what anyone in Exandria knows. Settlements with a glossary entry show that instead of the text.
  STADT_INFO: {
    "Alfield": ["3.410", "Marrow Valley", "Dwendalian Empire", ""],
    "Allowak’s Sanctuary": ["532", "Eiselcross", "", "Abgelegene Siedlung im Inneren von Eiselcross."],
    "Asarius": ["48.025", "Xhorhas", "Kryn Dynasty", "Die „Stadt der Bestien“, militärisches und kulturelles Zentrum der Wastefolk im Nordwesten von Xhorhas. Eine Palisade aus angespitztem Holz umgibt die Stadt; hier werden Moorbounder als Reittiere gezüchtet."],
    "Ashguard Garrison": ["5.270", "Marrow Valley", "Dwendalian Empire", "Festung auf einem steilen Pass südlich der Brokenveil Bluffs, Gegenstück zur Rockguard Garrison weiter nördlich."],
    "Balenpost": ["205", "Eiselcross", "", "Kleiner Außenposten auf Eiselcross, von dem aus Expeditionen ins Innere der Insel aufbrechen."],
    "Bazzoxan": ["2.610", "Xhorhas", "Kryn Dynasty", ""],
    "Berleben": ["3.230", "Marrow Valley", "Dwendalian Empire", "Halb im Sumpf versunkene Stadt im Labenda Swamp am Ounterloch, nordöstlich von Zadash. Ganze Viertel stehen auf Stelzen und Plattformen, verbunden durch Brücken."],
    "Bladegarden": ["9.910", "Marrow Valley", "Dwendalian Empire", "Wichtigste Festung im Osten des Empire. Hier wird der Großteil der Righteous Brand ausgebildet, ebenso die Crownsguard des Marrow Valley; eine nüchterne Garnisonsstadt mit wenig Luxus."],
    "Blumenthal": ["3.850", "Zemni Fields", "Dwendalian Empire", ""],
    "Boroftkrah": ["3.060", "Greying Wildlands", "unabhängig", "Bewegliche Zeltstadt am Südrand der Rime Plains, überwiegend von Orks und Halborks bewohnt. Sie verehren den Stormlord; jeder Wehrfähige ist kampfausgebildet."],
    "Brokenbank": ["1.520", "Menagerie Coast", "Clovis Concord", "Hafen auf einer Insel der Swavain Islands, erste große Zoll- und Versorgungsstation für Handelsschiffe zur Menagerie Coast. Vom Concord nicht als offizielle Stadt anerkannt."],
    "Bysaes Tyl": ["19.090", "Zemni Fields", "Dwendalian Empire", "Einzige elfische Stadt im Empire, am Nordrand der Pearlbow Wilderness. Neben einem Starosta der Krone regiert ein Rat aus Ältesten; die Stadt teilt sich in den Waldboden und die Baumkronen."],
    "Charis": ["950", "Xhorhas", "", "Kleines Dorf von Halblingen und Drachenblütigen im Süden von Xhorhas, in dem Besitz geteilt wird."],
    "Darktow": ["1.306", "Menagerie Coast", "The Revelry", "Hafen auf Darktow Isle, Heimat der Piratenunion The Revelry. Einlaufende Schiffe melden ihre Beute und zahlen Tribut."],
    "Deastok": ["10.090", "Marrow Valley", "Dwendalian Empire", "Wohlhabende, ummauerte Stadt im Truscan Vale am Rand des Cyrengreen Forest, Schwesterstadt von Kamordah."],
    "Druvenlode": ["12.110", "Zemni Fields", "Dwendalian Empire", "Große Bergbaustadt südlich von Rexxentrum an der Amber Road, wichtigste Quelle für Edelmetalle im Empire, vor allem für Silber."],
    "Felderwin": ["8.180", "Marrow Valley", "Dwendalian Empire", "Ackerbaustadt südöstlich von Zadash und Zentrum der Halblinge im Empire. Liefert einen großen Teil der Nahrung des Empire."],
    "Feolinn": ["12.700", "Menagerie Coast", "Clovis Concord", "Küstenstadt nördlich von Port Zoon mit vielen Grünflächen, die „Gartenstadt“. Bekannt für Weine aus den Plumgroves und für Willowshade-Öl, das Versteinerung heilt."],
    "Grimgolir": ["19.090", "Marrow Valley", "Dwendalian Empire", "Zwergische Bergfestung in den Dunrock Mountains am Ostrand des Marrow Valley. Ihre Soldaten und Minen sind so begehrt, dass Grimgolir im Empire besondere Autonomie genießt."],
    "Gwardan": ["18.900", "Menagerie Coast", "Clovis Concord", "Nördlichster Stadtstaat der Menagerie Coast, überwiegend elfisch. Berühmt für Schmiede und Metallurgen, die die reichen Minen der Umgebung nutzen."],
    "Hupperdook": ["12.090", "Marrow Valley", "Dwendalian Empire", "Industriestadt der Gnome, in einen Berg am Ostende der Silberquel Ridge gebaut. Hier entsteht der Großteil der Kriegsmaschinen des Empire."],
    "Icehaven": ["5.090", "Zemni Fields", "Dwendalian Empire", "Einziger Hafen des Empire, an den Frigid Depths. Hier liegen die rund zwölf Schiffe, die das Eis befahren können; Reisende nach Eiselcross kommen hier durch."],
    "Igrathad": ["6.750", "Xhorhas", "unabhängig", "Die Many Hosts of Igrathad: sieben verstreute Dörfer von Goblins, Orks und Riesen im Süden von Xhorhas, einst ein umkämpftes Schlachtfeld."],
    "Jigow": ["13.210", "Xhorhas", "Kryn Dynasty", ""],
    "Kamordah": ["7.440", "Marrow Valley", "Dwendalian Empire", "Weinbaustadt in den Bromkiln Hills im nördlichen Truscan Vale, gebaut aus hellem Fels und versteinertem Holz."],
    "New Haxon": ["1.250", "Blightshore", "Dwendalian Empire", "Einziger Außenposten des Empire auf Blightshore, betrieben von der Cerberus Assembly mit Söldnern. Ausgangspunkt imperialer Expeditionen; die neuen Bauten stehen zwischen den Ruinen von Old Haxon."],
    "Nicodranas": ["31.900", "Menagerie Coast", "Clovis Concord", ""],
    "Nogvurot": ["15.270", "Zemni Fields", "Dwendalian Empire", "Stadt östlich von Rexxentrum an der Glory Run Road, gegründet zur Bewachung der Quannah Breach. Fast die Hälfte der Bevölkerung gehört zur Reserve der Righteous Brand."],
    "Odessloe": ["6.970", "Zemni Fields", "Dwendalian Empire", "Fischer- und Holzfällerstadt am Erdeloch, die Rexxentrum und die Umgebung mit Fisch und Holz versorgt."],
    "Othe": ["8.320", "Menagerie Coast", "Clovis Concord", "Kleinster Stadtstaat des Clovis Concord, aus einer schamanischen Stätte der Ki’Nau gewachsen. Von Mooren umgeben und spirituelles Zentrum der Coast."],
    "Palebank Village": ["690", "Greying Wildlands", "Diarchy of Uthodurn", ""],
    "Palma Flora": ["1.780", "Menagerie Coast", "Clovis Concord", "Kleiner Urlaubsort an der Südspitze der Vezdali-Halbinsel, beliebt bei Händlern aus Port Damali. Bekannt für ein jährliches Haifangturnier."],
    "Port Damali": ["82.110", "Menagerie Coast", "Clovis Concord", ""],
    "Port Zoon": ["19.120", "Menagerie Coast", "Clovis Concord", "Industrie- und Wissenschaftsstadt des Clovis Concord nordwestlich von Nicodranas. Gildenschulen machen sie zum guten Ort, ein Handwerk zu lernen; ein gewaltiger Tempel des All-Hammer überragt die Stadt."],
    "Pride’s Call": ["16.090", "Zemni Fields", "Dwendalian Empire", "Stadt der Hügelzwerge am Fuß der Cyrios Mountains im Westen des Empire, bekannt für ihre Pride-Seide."],
    "Rexxentrum": ["205.200", "Zemni Fields", "Dwendalian Empire", ""],
    "Rockguard Garrison": ["6.800", "Marrow Valley", "Dwendalian Empire", "Grenzfestung zu Xhorhas, gemeinsam von der Krone und Grimgolir errichtet. Sie wurde seit Generationen nicht eingenommen."],
    "Rosohna": ["113.190", "Xhorhas", "Kryn Dynasty", ""],
    "Rotthold": ["8.800", "Blightshore", "keine", "Hafenstadt im äußersten Süden von Blightshore und größte Siedlung der Region, Umschlagplatz vor allem für illegalen Handel. Leuchtend rotes Moos überzieht die Häuser; eine Miliz verteidigt die Stadt."],
    "Shadycreek Run": ["14.770", "Greying Wildlands", "unabhängig", "Unabhängige Stadt nördlich der Quannah Breach, außerhalb der Gesetze des Empire. Gilt als Zuflucht für Kriminelle; mächtige Familien ringen um Einfluss."],
    "Syrinlya": ["182", "Eiselcross", "", ""],
    "Talonstadt": ["1.810", "Marrow Valley", "Dwendalian Empire", "Zeltstadt von Flüchtlingen südlich von Bladegarden, vor allem Ravenites, die nach dem Fall Draconias kamen. Das Empire beschränkt sie auf das zugewiesene Land."],
    "Tomb of the Worm": ["345", "Eiselcross", "", "Siedlung von Wildfolk in einer Eishöhle auf Eiselcross."],
    "Trostenwald": ["8.900", "Marrow Valley", "Dwendalian Empire", ""],
    "Tussoa": ["15.110", "Menagerie Coast", "Clovis Concord", "Grenzstadt am Tyodan River, aus einem Ki’Nau-Fischerdorf gewachsen. Wenig politisch und stolz auf ein einfaches Leben."],
    "Urzin": ["5.930", "Xhorhas", "Kryn Dynasty", "Wandernde Stadt auf den Panzern von rund vierzig Horizonback-Schildkröten, die langsam durch den Brokenveil Marsh zieht."],
    "Uthodurn": ["26.240", "Greying Wildlands", "Diarchy of Uthodurn", "Stadt in den Flotket Alps nördlich des Ivory Lake, Zuflucht von Zwergen und Elfen und Zentrum höchster Schmiedekunst. Regiert wird sie von einer Doppelmonarchie."],
    "Vol’antim": ["3.890", "Cyrios Mountains", "", "Abgeschiedene Felsensiedlung der Aarakocra im Herzen der Cyrios Mountains."],
    "Vurmas": ["193", "Eiselcross", "", "Schwimmender Außenposten aus drei miteinander vertäuten Schiffen vor Eiselcross."],
    "Xarzith Kitril": ["9.110", "Xhorhas", "Scars of Scale and Tooth", "Neue Stadt der Ravenites am Südende der Dreemoth Ravine, nach dem Fall Draconias gebaut. Häuser an beiden Schluchtwänden, Minen und Schmieden; die Stadt wächst ständig."],
    "Yrrosa": ["3.220", "Zemni Fields", "Dwendalian Empire", "Große, heruntergekommene Ortschaft in verschneiten Feldern, mit vielen Gasthäusern ein Rastplatz für Reisende."],
    "Zadash": ["89.210", "Marrow Valley", "Dwendalian Empire", ""]
  },

  // Rulers with a glossary entry.
  HERRSCHAFT_LEXIKON: {
    "Dwendalian Empire": "fraktionen/Dwendalian-Empire",
    "Kryn Dynasty": "fraktionen/Kryn-Dynasty",
    "Clovis Concord": "fraktionen/Clovis-Concord",
    "The Revelry": "fraktionen/The-Revelry"
  },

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
