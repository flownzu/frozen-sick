// Würfeltabellen des NPC-Generators. Werkzeug, kein Kanon.
//
// Platzhalter in Texten, je nach Geschlecht der Figur:
//   {er} er/sie · {ihn} ihn/sie · {ihm} ihm/ihr · {sein} sein/ihr (Endung anhängen: {sein}e, {sein}en)
//   {Er}, {Sein} am Satzanfang · {a|b} männliche|weibliche Form
//   {K} Name eines Kontakts

/** Regionen: welche Völker dort leben (Gewicht) und woran man glaubt (Gewicht). */
export const REGIONEN = {
  kueste: {
    name: 'Menagerie Coast',
    orte: ['nicodranas', 'port damali', 'port zoon', 'palma flora', 'feolinn', 'gwardan', 'tussoa', 'othe', 'brokenbank', 'darktow', 'menagerie coast', 'clovis concord', 'küste', 'auf see', 'schiff', 'hafen'],
    menschen: 'kueste',
    voelker: { mensch: 45, halbelf: 9, halbling: 8, tiefling: 7, zwerg: 5, gnom: 5, elf: 4, halbork: 5, tabaxi: 5, drachenbluetig: 3, kenku: 2, aarakocra: 1, goblin: 1 },
    glaube: { 'die Wildmother': 6, 'den Stormlord': 4, 'die Changebringer': 3, 'die Moonweaver': 2, 'die Lawbearer': 2, 'die Everlight': 2, 'die Raven Queen': 1 },
  },
  empire: {
    name: 'Dwendalian Empire',
    orte: ['rexxentrum', 'zadash', 'alfield', 'berleben', 'bladegarden', 'blumenthal', 'deastok', 'druvenlode', 'felderwin', 'grimgolir', 'hupperdook', 'icehaven', 'kamordah', 'nogvurot', 'pride\'s call', 'talonstadt', 'trostenwald', 'yrrosa', 'zemni fields', 'marrow valley', 'empire', 'dwendalian empire'],
    menschen: 'empire',
    voelker: { mensch: 62, zwerg: 10, halbling: 10, gnom: 7, halbelf: 5, elf: 2, halbork: 2, tiefling: 1, drachenbluetig: 1 },
    glaube: { 'den Dawnfather': 6, 'die Lawbearer': 4, 'den All-Hammer': 3, 'die Knowing Mentor': 2, 'den Platinum Dragon': 3, 'die Raven Queen': 2 },
  },
  norden: {
    name: 'Greying Wildlands und Eiselcross',
    orte: ['palebank', 'palebank village', 'greying wildlands', 'shadycreek run', 'boroftkrah', 'eiselcross', 'syrinlya', 'graukiel', 'vashlow', 'bysaes tyl', 'molaesmyr', 'norden'],
    menschen: 'norden',
    voelker: { mensch: 58, zwerg: 14, halbelf: 6, elf: 5, halbork: 5, goliath: 5, firbolg: 3, halbling: 2, orkisch: 2 },
    glaube: { 'die Wildmother': 4, 'den Stormlord': 4, 'die Raven Queen': 3, 'den All-Hammer': 2, 'den Dawnfather': 2 },
  },
  uthodurn: {
    name: 'Uthodurn',
    orte: ['uthodurn'],
    menschen: 'norden',
    voelker: { zwerg: 50, elf: 34, halbelf: 7, gnom: 5, mensch: 3, goliath: 1 },
    glaube: { 'den All-Hammer': 7, 'den Arch Heart': 6, 'die Wildmother': 2, 'die Lawbearer': 1 },
  },
  dynastie: {
    name: 'Kryn Dynasty und Xhorhas',
    orte: ['rosohna', 'asarius', 'bazzoxan', 'jigow', 'urzin', 'charis', 'new haxon', 'xhorhas', 'kryn dynasty', 'dynasty', 'dynastie'],
    menschen: 'empire',
    voelker: { drow: 34, goblin: 14, hobgoblin: 9, bugbear: 7, orkisch: 12, echsenmensch: 5, kobold: 4, tiefling: 6, drachenbluetig: 3, mensch: 3, goliath: 2 },
    glaube: { 'den Luxon': 12, 'die Moonweaver': 1, 'die Raven Queen': 1 },
  },
  blightshore: {
    name: 'Blightshore',
    orte: ['blightshore', 'rotthold', 'ghor veles'],
    menschen: 'empire',
    voelker: { mensch: 22, goblin: 14, orkisch: 14, kobold: 10, hobgoblin: 8, bugbear: 6, tiefling: 8, halbork: 6, zwerg: 4, drow: 5, echsenmensch: 3 },
    glaube: { 'die Changebringer': 3, 'die Raven Queen': 3, 'den Stormlord': 2 },
  },
  marquet: {
    name: 'Marquet',
    orte: ['marquet', 'ank\'harel'],
    menschen: 'marquet',
    voelker: { mensch: 62, tabaxi: 10, halbelf: 6, tiefling: 5, gnom: 4, halbling: 4, zwerg: 4, drachenbluetig: 3, elf: 2 },
    glaube: { 'die Knowing Mentor': 3, 'die Changebringer': 3, 'den Dawnfather': 2, 'die Raven Queen': 1 },
  },
}

/**
 * Völker. alter: [jung ab, mittel ab, alt ab, höchstens].
 * hülle: 'haut' (dazu passen Haare, Falten, Narben), 'schuppen', 'fell' oder 'federn'.
 */
export const VOELKER = {
  mensch: { m: 'Mensch', w: 'Mensch', alter: [17, 30, 56, 80], huelle: 'haut', bart: true },
  halbelf: { m: 'Halbelf', w: 'Halbelfe', alter: [20, 45, 110, 170], huelle: 'haut', bart: true, extra: ['leicht spitze Ohren', 'spitze Ohren, meist unter den Haaren'] },
  elf: { m: 'Elf', w: 'Elfe', alter: [100, 250, 500, 700], huelle: 'haut', extra: ['lange, spitze Ohren', 'schmale Hände und lange, spitze Ohren'] },
  drow: { m: 'Drow', w: 'Drow', alter: [100, 250, 500, 700], huelle: 'haut', haut: ['tiefgraue Haut', 'blaugraue Haut', 'fast schwarze Haut', 'dunkle Haut mit einem Stich ins Violette'], haare: ['weiße', 'silbergraue', 'hellgraue', 'fast farblose'], augen: ['blasslila', 'hellgraue', 'rötliche', 'silbrige'], extra: ['spitze Ohren mit schmalen Silberringen', 'lange, spitze Ohren'] },
  zwerg: { m: 'Zwerg', w: 'Zwergin', alter: [40, 90, 210, 330], huelle: 'haut', bart: true, statur: 'zwerg', extra: ['eine kräftige Nase', 'breite Hände', 'buschige Augenbrauen'] },
  halbling: { m: 'Halbling', w: 'Halblingsfrau', alter: [20, 45, 95, 140], huelle: 'haut', statur: 'klein', extra: ['ein rundes Gesicht', 'Grübchen in den Wangen', 'Sommersprossen bis zu den Ohren'] },
  gnom: { m: 'Gnom', w: 'Gnomin', alter: [40, 100, 250, 400], huelle: 'haut', bart: true, statur: 'klein', extra: ['eine große Nase', 'große, helle Augen', 'abstehende Ohren'] },
  halbork: { m: 'Halbork', w: 'Halborkin', alter: [16, 28, 50, 72], huelle: 'haut', bart: true, statur: 'gross', haut: ['graugrüne Haut', 'olivfarbene Haut', 'graue Haut'], extra: ['kurze Hauer', 'ein kräftiger Unterkiefer mit zwei kleinen Hauern'] },
  orkisch: { m: 'Ork', w: 'Orkin', alter: [14, 24, 40, 55], huelle: 'haut', statur: 'gross', haut: ['graue Haut', 'graugrüne Haut', 'dunkelgrüne Haut'], extra: ['lange Hauer, einer davon mit einem Kupferring', 'ein abgebrochener Hauer', 'breite, gelbliche Hauer'] },
  tiefling: { m: 'Tiefling', w: 'Tieflingsfrau', alter: [17, 30, 58, 88], huelle: 'haut', bart: true, haut: ['dunkelrote Haut', 'blassblaue Haut', 'violette Haut', 'braune Haut mit rötlichem Schimmer', 'graue Haut'], augen: ['einfarbig goldene', 'einfarbig schwarze', 'einfarbig weiße', 'bernsteinfarbene'], extra: ['nach hinten gebogene Hörner', 'kurze, gerade Hörner', 'eingerollte Hörner wie ein Widder', 'ungleich lange Hörner, das linke ist abgebrochen'] },
  goliath: { m: 'Goliath', w: 'Goliath', alter: [16, 28, 52, 78], huelle: 'haut', statur: 'riesig', haut: ['steingraue Haut mit dunkleren Flecken', 'graubraune Haut mit kleinen, harten Stellen wie Kiesel'], extra: ['dunkle Streifen über Stirn und Schultern', 'eine schwere, gerade Stirn'] },
  firbolg: { m: 'Firbolg', w: 'Firbolg', alter: [30, 90, 280, 460], huelle: 'haut', bart: true, statur: 'riesig', haut: ['graublaue Haut mit feinem Flaum', 'hellbraune Haut mit feinem Flaum'], extra: ['eine breite, flache Nase', 'lange, weiche Ohren'] },
  goblin: { m: 'Goblin', w: 'Goblinfrau', alter: [9, 18, 38, 55], huelle: 'haut', statur: 'klein', haut: ['gelbgrüne Haut', 'graugrüne Haut', 'orangebraune Haut'], augen: ['gelbe', 'rote', 'orange'], extra: ['breite Ohren, das eine mit einer Kerbe', 'riesige Ohren', 'spitze, etwas schiefe Zähne'] },
  hobgoblin: { m: 'Hobgoblin', w: 'Hobgoblinfrau', alter: [15, 27, 50, 72], huelle: 'haut', statur: 'gross', haut: ['dunkelorange Haut', 'rotbraune Haut', 'graurote Haut'], augen: ['gelbe', 'dunkelbraune'], extra: ['eine blaurote Nase', 'lange Eckzähne'] },
  bugbear: { m: 'Bugbear', w: 'Bugbear', alter: [14, 26, 50, 70], huelle: 'fell', statur: 'riesig', huellen: ['zottiges braunes Fell', 'rötliches, verfilztes Fell', 'dunkelgraues Fell'], extra: ['lange Arme', 'eine Nase wie ein Bär'] },
  tabaxi: { m: 'Tabaxi', w: 'Tabaxi', alter: [15, 28, 52, 75], huelle: 'fell', huellen: ['sandfarbenes Fell mit dunklen Tupfen', 'rötliches Fell mit Streifen', 'schwarzes Fell mit einem weißen Fleck am Hals', 'graues, getigertes Fell'], extra: ['grüne Augen', 'bernsteinfarbene Augen', 'ein Ohr mit einem kleinen Riss'] },
  drachenbluetig: { m: 'Drachenblütiger', w: 'Drachenblütige', alter: [15, 28, 55, 78], huelle: 'schuppen', statur: 'gross', huellen: ['kupferfarbene Schuppen', 'mattrote Schuppen', 'blauschwarze Schuppen', 'bronzene Schuppen', 'weißgraue Schuppen'], extra: ['ein kurzer Hornkamm', 'eine lange, schmale Schnauze', 'goldene Augen'] },
  echsenmensch: { m: 'Echsenmensch', w: 'Echsenfrau', alter: [14, 25, 45, 60], huelle: 'schuppen', statur: 'gross', huellen: ['grünbraune Schuppen', 'graugrüne Schuppen mit hellem Bauch', 'fast schwarze Schuppen'], extra: ['ein stumpfer Kamm auf dem Kopf', 'gelbe, seitlich sitzende Augen'] },
  kobold: { m: 'Kobold', w: 'Kobold', alter: [7, 20, 60, 100], huelle: 'schuppen', statur: 'klein', huellen: ['rostrote Schuppen', 'rotbraune Schuppen', 'schwarzbraune Schuppen'], extra: ['zwei kurze Hörnchen', 'eine lange, unruhige Schnauze'] },
  aarakocra: { m: 'Aarakocra', w: 'Aarakocra', alter: [5, 10, 20, 30], huelle: 'federn', statur: 'schmal', huellen: ['braunes Gefieder mit hellen Spitzen', 'graublaues Gefieder', 'rostrotes Gefieder'], extra: ['ein kurzer, dunkler Schnabel', 'ein gebogener gelber Schnabel'] },
  kenku: { m: 'Kenku', w: 'Kenku', alter: [13, 24, 42, 58], huelle: 'federn', statur: 'klein', huellen: ['schwarzes Gefieder', 'schwarzes Gefieder, am Hals schon grau', 'staubiges, dunkles Gefieder'], extra: ['ein kräftiger Schnabel', 'glänzend schwarze Augen'], hinweis: 'Kenku haben keine eigene Stimme: Die Sprechweise zeigt sich darin, wessen Sätze und Geräusche nachgeahmt werden.' },
}

/** Andere Schreibweisen für den Parameter „volk“. */
export const VOLK_ALIAS = {
  human: 'mensch', halfelf: 'halbelf', 'half-elf': 'halbelf', elfe: 'elf', dwarf: 'zwerg', halfling: 'halbling', gnome: 'gnom', 'half-orc': 'halbork', 'halb-ork': 'halbork', ork: 'orkisch', orc: 'orkisch', orkin: 'orkisch', dragonborn: 'drachenbluetig', drachenblütig: 'drachenbluetig', drachenblütiger: 'drachenbluetig', drachenblütige: 'drachenbluetig', lizardfolk: 'echsenmensch', kryn: 'drow',
}

export const STATUR = {
  normal: ['hager', 'schmal gebaut', 'mittelgroß und kräftig', 'groß und dünn', 'untersetzt', 'breitschultrig', 'rundlich', 'klein und drahtig', 'unauffällig gebaut', 'groß und schwer'],
  zwerg: ['breit und schwer', 'stämmig', 'für einen Zwerg auffallend schmal', 'untersetzt, mit kräftigen Armen', 'rundlich'],
  klein: ['drahtig', 'rundlich', 'schmächtig', 'kräftig für die Größe', 'zierlich'],
  gross: ['groß und breitschultrig', 'groß und hager', 'sehnig', 'schwer gebaut', 'kräftig, mit leichtem Bauch'],
  riesig: ['zwei Köpfe größer als alle anderen', 'so groß, dass jede Tür zum Problem wird', 'riesig und etwas gebeugt', 'groß und schwer gebaut'],
  schmal: ['leicht und schmal gebaut', 'hager', 'drahtig'],
}

export const HAUT = {
  kueste: ['sonnengebräunte Haut', 'olivfarbene Haut', 'braune Haut', 'dunkelbraune Haut', 'wettergegerbte Haut'],
  empire: ['helle Haut', 'blasse Haut', 'rötliche Haut', 'leicht gebräunte Haut', 'braune Haut'],
  norden: ['helle, windrote Haut', 'blasse Haut', 'raue, gerötete Haut', 'wettergegerbte Haut'],
  marquet: ['braune Haut', 'dunkelbraune Haut', 'goldbraune Haut', 'olivfarbene Haut'],
}

export const HAARFARBEN = {
  kueste: ['schwarze', 'dunkelbraune', 'braune', 'kastanienbraune', 'von der Sonne gebleichte'],
  empire: ['braune', 'dunkelblonde', 'aschblonde', 'hellbraune', 'rötliche', 'schwarze'],
  norden: ['blonde', 'rotblonde', 'hellbraune', 'rote', 'dunkelblonde'],
  marquet: ['schwarze', 'dunkelbraune', 'blauschwarze'],
}
export const HAARFARBEN_ALT = ['graue', 'weiße', 'eisengraue', 'dünne graue']

export const FRISUR = {
  m: ['kurz geschnitten', 'schulterlang', 'zu einem Zopf gebunden', 'zerzaust', 'streng nach hinten gekämmt', 'an den Schläfen kurz geschoren', 'lockig', 'schon ziemlich licht'],
  w: ['zu einem Zopf geflochten', 'hochgesteckt', 'kurz geschnitten', 'schulterlang', 'lockig', 'unter einem Tuch', 'zu einem unordentlichen Knoten gebunden', 'lang und offen'],
}
export const BART = ['ein kurzer Bart', 'ein Dreitagebart', 'ein gepflegter Schnurrbart', 'ein dichter Vollbart', 'glatt rasiert', 'glatt rasiert', 'ein Backenbart']
export const BART_ZWERG = ['ein geflochtener Bart', 'ein Bart bis zum Gürtel', 'ein kurz gestutzter Bart', 'ein Bart mit Brandflecken', 'ein Bart mit zwei Metallringen']
export const AUGEN = ['braune', 'dunkelbraune', 'graue', 'grüne', 'blaue', 'hellbraune', 'graublaue']

/** Auffälliges. haut: nur bei Völkern mit Haut. */
export const MERKMALE = [
  { t: 'Brandnarben auf dem linken Unterarm', haut: true, g: ['handwerk', 'wirtschaft', 'krieg'] },
  { t: 'eine schmale Narbe quer durch die Augenbraue', haut: true },
  { t: 'Sommersprossen im ganzen Gesicht', haut: true },
  { t: 'tiefe Augenringe', haut: true },
  { t: 'ein blauer Fleck am Kinn, ein paar Tage alt', haut: true },
  { t: 'eine verblasste Tätowierung am Hals', haut: true, g: ['hafen', 'unterwelt', 'krieg', 'reise'] },
  { t: 'eine schief verheilte Nase', haut: true },
  { t: 'ein Muttermal unter dem Auge', haut: true },
  { t: 'tiefe Lachfalten', haut: true, alt: true },
  { t: 'sonnenverbrannte Nase', haut: true, g: ['hafen', 'land', 'reise'] },
  { t: 'Tintenflecken bis zu den Handgelenken', g: ['amt', 'gelehrt'] },
  { t: 'am kleinen Finger der rechten Hand fehlt das letzte Glied' },
  { t: 'hinkt leicht' },
  { t: 'ein Goldzahn, der beim Reden aufblitzt', haut: true },
  { t: 'eine Brille mit gesprungenem Glas', g: ['amt', 'gelehrt', 'handwerk', 'heil'] },
  { t: 'mehrere Ringe an einer Hand, an der anderen keiner' },
  { t: 'ein steifes Knie' },
  { t: 'eine sehr aufrechte Haltung' },
  { t: 'riecht nach Pfeifentabak' },
  { t: 'riecht nach Kampfer und Salbe' },
  { t: 'ein frischer Verband um die Hand' },
  { t: 'trägt eine Kette mit einem kleinen Schlüssel um den Hals' },
  { t: 'zwei verschiedene Handschuhe' },
  { t: 'ein trübes Auge' },
  { t: 'hört auf dem linken Ohr schlecht und dreht den Kopf mit' },
  { t: 'auffallend gepflegte Hände' },
  { t: 'eine heisere Stimme' },
  { t: 'eine viel zu große Jacke, offenbar geerbt' },
  { t: 'ein schwarzes Trauerband am Arm' },
  { t: 'ein geflochtenes Armband, wie Kinder es machen' },
]

/**
 * Berufsgruppen: Kleidung, was die Figur gerade tut, Anliegen, Geheimnisse, Kontakte.
 * Alles in einer Gruppe passt zu allen Berufen der Gruppe.
 */
export const GRUPPEN = {
  // für frei eingegebene Berufe, die es unten nicht gibt
  allgemein: {
    kleidung: ['einfache, saubere Arbeitskleidung', 'ein geflickter Mantel', 'ein Wollhemd mit hochgekrempelten Ärmeln', 'ordentliche Kleidung, an den Ellbogen dünn'],
    tut: ['macht gerade Pause', 'sucht etwas und findet es nicht', 'unterhält sich mit jemandem', 'arbeitet weiter, während {er} redet', 'isst im Stehen'],
    anliegen: ['will eine offene Rechnung eintreiben', 'braucht bis morgen eine helfende Hand', 'will Neuigkeiten aus dem Krieg', 'will heute früher fertig werden'],
    geheimnis: ['nimmt Geld dafür, bei einer bestimmten Sache wegzusehen', 'hat bei der Arbeit etwas gefunden und behalten', 'macht die Arbeit schon lange nicht mehr richtig und hofft, dass es keiner merkt', 'deckt einen Fehler von {K}'],
    kontakte: ['Nachbar|Nachbarin', 'Gehilfe|Gehilfin', 'Wirt|Wirtin', 'Geldverleiher|Geldverleiherin', 'Vorgänger|Vorgängerin'],
  },
  hafen: {
    kleidung: ['ein ausgeblichenes Hemd mit hochgekrempelten Ärmeln', 'eine geteerte Jacke über einem Wollhemd', 'weite Leinenhosen und ein Strick als Gürtel', 'eine geflickte Weste mit Salzrändern'],
    tut: ['wickelt ein Tau auf', 'isst im Stehen ein Stück Brot mit Fisch', 'schaut aufs Wasser und zählt halblaut', 'flucht über einen Knoten', 'wartet auf ein Schiff, das überfällig ist'],
    anliegen: ['will Heuer oder Lohn, der seit zwei Wochen aussteht', 'sucht jemanden, der eine Kiste trägt, ohne zu fragen', 'will vor der nächsten Fahrt noch Schulden loswerden', 'braucht bis heute Abend einen Ersatzmann'],
    geheimnis: ['nimmt Geld dafür, nachts eine Laterne an die falsche Stelle zu hängen', 'hat eine Kiste aus einer Ladung unterschlagen und weiß bis heute nicht, was darin ist', 'hat gesehen, wie {K} nachts etwas Schweres ins Wasser geworfen hat', 'ist von einem Schiff desertiert und fährt seitdem unter falschem Namen'],
    kontakte: ['Bootsmann|Bootsfrau', 'Netzflicker|Netzflickerin', 'Zöllner|Zöllnerin', 'Hafenwirt|Hafenwirtin', 'Lotse|Lotsin'],
  },
  handwerk: {
    kleidung: ['eine Lederschürze über einem alten Hemd', 'Arbeitskleidung mit Flicken an den Knien', 'ein gutes Wams, das bei der Arbeit offen steht', 'eine Schürze mit zu vielen Taschen'],
    tut: ['prüft ein fertiges Stück gegen das Licht', 'sucht ein Werkzeug, das am eigenen Gürtel hängt', 'schimpft leise über schlechtes Material', 'arbeitet weiter, während {er} redet', 'fegt die Werkstatt'],
    anliegen: ['wartet auf Material, das wegen des Krieges nicht ankommt', 'muss einen Auftrag bis morgen fertig haben', 'sucht einen Lehrling, der länger bleibt als der letzte', 'will eine offene Rechnung eintreiben'],
    geheimnis: ['streckt das Material und hofft, dass es keiner merkt', 'hat ein Stück für einen Kunden gebaut, das nie jemand sehen sollte', 'hat die Meisterprüfung nie abgelegt, die Urkunde ist gefälscht', 'gibt die Arbeit von {K} als eigene aus'],
    kontakte: ['Lehrling|Lehrmädchen', 'Holzhändler|Holzhändlerin', 'Zunftmeister|Zunftmeisterin', 'Fuhrmann|Fuhrfrau', 'Schmied|Schmiedin'],
  },
  handel: {
    kleidung: ['ein sauberer Mantel mit abgewetztem Kragen', 'eine bestickte Weste', 'bunte Tücher und ein breiter Gürtel mit Geldbeutel', 'ordentliche, etwas altmodische Kleidung'],
    tut: ['zählt Münzen in kleine Stapel', 'räumt die Auslage zum dritten Mal um', 'feilscht nebenbei mit jemand anderem', 'schreibt etwas in ein schmales Heft', 'prüft eine Waage'],
    anliegen: ['will Ware loswerden, bevor der Preis fällt', 'sucht sicheres Geleit für eine Lieferung', 'braucht jemanden, der bei einem säumigen Kunden vorbeischaut', 'will wissen, welche Straßen noch frei sind'],
    geheimnis: ['verkauft an beide Kriegsparteien und führt zwei Bücher', 'ist so gut wie bankrott und lässt sich nichts anmerken', 'hat Diebesgut im Lager und kennt den Besitzer', 'zahlt {K} jeden Monat Schweigegeld'],
    kontakte: ['Geldverleiher|Geldverleiherin', 'Karawanenführer|Karawanenführerin', 'Buchhalter|Buchhalterin', 'Stammkunde|Stammkundin', 'Konkurrent|Konkurrentin'],
  },
  wirtschaft: {
    kleidung: ['eine fleckige Schürze', 'ein helles Hemd und ein Geschirrtuch über der Schulter', 'eine frische Schürze über einfacher Kleidung', 'aufgekrempelte Ärmel und eine Schürze mit Mehl daran'],
    tut: ['wischt einen Tisch, der schon sauber ist', 'rührt in einem Topf und probiert', 'trägt vier Krüge auf einmal', 'schreibt Schulden mit Kreide an ein Brett', 'schaut immer wieder zur Tür'],
    anliegen: ['will, dass der Gast am Ecktisch endlich geht', 'braucht Bier oder Mehl, die Lieferung ist ausgeblieben', 'sucht eine Aushilfe für den Abend', 'will Ruhe im Haus, weil oben jemand krank ist'],
    geheimnis: ['vermietet ein Hinterzimmer an Leute, nach denen keiner fragen soll', 'hört an den Tischen mit und verkauft, was {er} aufschnappt', 'versteckt {K} seit einer Woche im Keller', 'hat das Haus beim Kartenspiel gewonnen, und zwar nicht ehrlich'],
    kontakte: ['Brauer|Brauerin', 'Stammgast|Stammgast', 'Küchenhilfe|Küchenhilfe', 'Marktfrau|Marktfrau', 'Nachtwächter|Nachtwächterin'],
  },
  land: {
    kleidung: ['grobe Wolle und ein breiter Hut', 'eine geflickte Jacke mit Stroh daran', 'einfache Arbeitskleidung, an den Säumen voller Erde', 'ein schwerer Umhang aus Filz'],
    tut: ['schaut zum Himmel und schüttelt den Kopf', 'trägt zwei volle Eimer', 'redet mit einem Tier', 'schärft eine Sichel oder ein Messer', 'macht an einem Zaun Pause'],
    anliegen: ['sucht ein Tier, das seit gestern weg ist', 'braucht Hände, weil die jungen Leute im Krieg sind', 'will einen Streit um eine Grundstücksgrenze geklärt haben', 'will vor dem Wetter fertig werden'],
    geheimnis: ['hat beim Pflügen etwas Altes gefunden und wieder vergraben', 'versteckt einen Teil der Ernte vor den Steuereintreibern', 'füttert nachts etwas im Wald und sagt keinem, was es ist', 'hat die Scheune von {K} angezündet, es war ein Versehen'],
    kontakte: ['Nachbar|Nachbarin', 'Müller|Müllerin', 'Viehhändler|Viehhändlerin', 'Dorfältester|Dorfälteste', 'Knecht|Magd'],
  },
  amt: {
    kleidung: ['ein dunkler Rock mit Amtszeichen', 'ein geschlossener Kragen und Ärmelschoner', 'ordentliche Kleidung, zu warm für das Wetter', 'ein Amtsmantel mit einem Fettfleck'],
    tut: ['sucht ein Formular', 'siegelt ein Schriftstück', 'vergleicht zwei Listen, die nicht zusammenpassen', 'spitzt eine Feder', 'isst heimlich hinter einem Aktenstapel'],
    anliegen: ['will eine Unterschrift, die seit Tagen fehlt', 'will pünktlich Feierabend machen', 'sucht einen Fehler in den Büchern, bevor ihn jemand anders findet', 'will einen lästigen Vorgang an jemand anderen abgeben'],
    geheimnis: ['hat gegen Geld einen Namen aus einer Liste gestrichen', 'hat eine wichtige Akte verloren und nichts gemeldet', 'schreibt für jemanden von außerhalb Dienstpost ab', 'hat {K} zu dem Posten verholfen und wird jetzt damit erpresst'],
    kontakte: ['Vorgesetzter|Vorgesetzte', 'Kopist|Kopistin', 'Bote|Botin', 'Archivar|Archivarin', 'Anwalt|Anwältin'],
  },
  wache: {
    kleidung: ['eine Uniform, an der ein Knopf fehlt', 'ein Waffenrock über einem Kettenhemd', 'eine tadellos gepflegte Uniform', 'eine Rüstung mit einer frisch ausgebeulten Delle'],
    tut: ['lehnt am Speer und gähnt', 'reibt sich die kalten Hände', 'mustert jeden, der vorbeikommt', 'isst einen Apfel mit dem Messer', 'diskutiert mit der Ablösung'],
    anliegen: ['will die Schicht ohne Ärger hinter sich bringen', 'sucht jemanden nach einer sehr ungenauen Beschreibung', 'will befördert werden und braucht dafür eine Festnahme', 'will wissen, was an der Front wirklich los ist'],
    geheimnis: ['schaut für einen festen Betrag im Monat an einer bestimmten Tür vorbei', 'hat bei einem Einsatz den Falschen erschlagen, im Bericht steht etwas anderes', 'hat einen Gefangenen laufen lassen', 'deckt {K} bei einem Diebstahl aus der Waffenkammer'],
    kontakte: ['Hauptmann|Hauptfrau', 'Kamerad|Kameradin', 'Gefängniswärter|Gefängniswärterin', 'Spitzel|Informantin', 'Waffenmeister|Waffenmeisterin'],
  },
  krieg: {
    kleidung: ['Reste einer Uniform, die Abzeichen sind abgetrennt', 'ein gepolsterter Rock und ein abgenutzter Schwertgurt', 'ein Lederpanzer mit fremden Flicken', 'ein langer Mantel, darunter Waffen'],
    tut: ['putzt eine Waffe, die schon sauber ist', 'sitzt mit dem Rücken zur Wand', 'würfelt gegen sich selbst', 'näht einen Riss im Mantel', 'trinkt langsam und beobachtet den Eingang'],
    anliegen: ['sucht Arbeit, am liebsten weit weg von der Front', 'will erfahren, ob jemand aus der alten Einheit noch lebt', 'will ausstehenden Sold eintreiben', 'braucht für eine Sache noch zwei zuverlässige Leute'],
    geheimnis: ['ist desertiert und hofft, dass niemand fragt', 'hat Beute behalten, die der Einheit gehörte', 'hat unter falschem Namen gedient', 'hat {K} an der Front zurückgelassen und allen erzählt, da sei nichts mehr zu machen gewesen'],
    kontakte: ['Feldscher|Feldscherin', 'alter Kamerad|alte Kameradin', 'Werber|Werberin', 'Waffenhändler|Waffenhändlerin', 'Quartiermeister|Quartiermeisterin'],
  },
  gelehrt: {
    kleidung: ['eine lange Robe mit Wachsflecken', 'ein Rock mit ausgebeulten Taschen voller Zettel', 'gute, zerknitterte Kleidung', 'ein Wollschal, auch wenn es warm ist'],
    tut: ['liest im Gehen', 'sucht die Brille', 'streitet mit einer Randnotiz', 'kritzelt etwas auf einen Zettel', 'trägt einen zu hohen Bücherstapel'],
    anliegen: ['sucht ein bestimmtes Buch, das jemand nicht zurückgibt', 'braucht eine Probe von etwas Gefährlichem', 'will, dass endlich jemand {sein}e Arbeit liest', 'sucht Geld für eine Reise'],
    geheimnis: ['hat eine berühmte Arbeit zum Teil erfunden', 'besitzt ein verbotenes Buch und kann es nicht lesen', 'forscht für einen Geldgeber, dessen Namen {er} nicht kennt', 'hat {K} um eine Entdeckung gebracht'],
    kontakte: ['Schüler|Schülerin', 'Buchhändler|Buchhändlerin', 'Gönner|Gönnerin', 'Rivale|Rivalin', 'Bibliothekar|Bibliothekarin'],
  },
  tempel: {
    kleidung: ['ein schlichtes Gewand mit heiligem Symbol', 'eine Robe, am Saum nass vom Putzen', 'einfache Kleidung und ein Symbol an einer Schnur', 'ein altes Festgewand'],
    tut: ['füllt Öl in die Lampen', 'tröstet jemanden und sieht dabei müde aus', 'zählt die Spenden', 'fegt die Stufen', 'sortiert Kerzenstummel'],
    anliegen: ['sucht Betten und Decken für Flüchtlinge', 'braucht jemanden, der einen Toten nach Hause bringt', 'will das Dach vor dem Winter dicht haben', 'macht sich Sorgen um jemanden, der nicht mehr zum Gebet kommt'],
    geheimnis: ['hat seit Monaten nicht mehr gebetet', 'hat Spendengeld verliehen und bekommt es nicht zurück', 'versteckt Deserteure', 'kennt aus einem vertraulichen Gespräch ein Verbrechen von {K} und schweigt'],
    kontakte: ['Novize|Novizin', 'Küster|Küsterin', 'Totengräber|Totengräberin', 'reicher Spender|reiche Spenderin', 'Oberpriester|Oberpriesterin'],
  },
  heil: {
    kleidung: ['eine Schürze mit bunten Flecken', 'aufgekrempelte Ärmel und eine Umhängetasche voller Fläschchen', 'dunkle, saubere Kleidung', 'ein Kittel, der nach Kräutern riecht'],
    tut: ['zerstößt etwas im Mörser', 'wäscht sich gründlich die Hände', 'beschriftet Fläschchen', 'schaut den Leuten zuerst auf die Hände', 'kocht Tücher aus'],
    anliegen: ['braucht eine Zutat, die gerade nicht zu bekommen ist', 'will einen Kranken besuchen, den die Familie versteckt', 'sucht Hilfe beim Tragen eines Verletzten', 'will wissen, woher ein neues Mittel auf dem Markt kommt'],
    geheimnis: ['hat jemanden durch einen Irrtum vergiftet', 'nimmt selbst zu viel vom eigenen Schlafmittel', 'behandelt Leute, die von der Wache gesucht werden', 'verkauft {K} etwas, das kein Heilmittel ist'],
    kontakte: ['Hebamme|Hebamme', 'Kräutersammler|Kräutersammlerin', 'Stammpatient|Stammpatientin', 'Priester|Priesterin', 'Gehilfe|Gehilfin'],
  },
  kunst: {
    kleidung: ['ein auffälliger Rock, der bessere Zeiten gesehen hat', 'bunte Kleidung mit vielen Bändern', 'schwarze Kleidung und ein teurer Hut', 'ein Kostüm unter dem Reisemantel'],
    tut: ['stimmt ein Instrument', 'übt halblaut einen Text', 'zählt das Geld im Hut', 'zeichnet die Leute am Nebentisch', 'erzählt jemandem eine Geschichte zum zweiten Mal'],
    anliegen: ['braucht für heute Abend einen Ersatz', 'sucht jemanden, der die nächste Aufführung bezahlt', 'will eine Geschichte hören, die noch keiner kennt', 'will ein gestohlenes Instrument zurück'],
    geheimnis: ['trägt mit Liedern Nachrichten von Stadt zu Stadt', 'hat {sein} bekanntestes Stück gestohlen', 'ist in einer anderen Stadt zur Fahndung ausgeschrieben', 'schreibt anonym Spottverse über {K}'],
    kontakte: ['Theaterleiter|Theaterleiterin', 'Verehrer|Verehrerin', 'Musiker|Musikerin', 'Wirt|Wirtin', 'Instrumentenbauer|Instrumentenbauerin'],
  },
  reise: {
    kleidung: ['ein staubiger Reisemantel', 'Lederkleidung und ein breiter Gürtel mit Taschen', 'ein Umhang mit vielen Flicken', 'feste Kleidung, darüber ein nasser Mantel'],
    tut: ['reibt ein Pferd oder Maultier trocken', 'studiert eine abgegriffene Karte', 'isst, als wäre es die erste Mahlzeit heute', 'flickt einen Riemen', 'schläft im Sitzen und wacht beim kleinsten Geräusch auf'],
    anliegen: ['sucht Mitreisende, allein ist die Strecke zu gefährlich', 'muss einen Brief abliefern und findet den Empfänger nicht', 'will Neuigkeiten über eine gesperrte Straße', 'braucht ein neues Tier oder ein Rad'],
    geheimnis: ['schmuggelt Briefe über die Front', 'hat einen Brief geöffnet, den {er} nur überbringen sollte', 'führt Leute auf Wegen, die mit Räubern abgesprochen sind', 'soll {K} im Auftrag eines Fremden beobachten'],
    kontakte: ['Stallmeister|Stallmeisterin', 'Kartenzeichner|Kartenzeichnerin', 'Herbergswirt|Herbergswirtin', 'Kundschafter|Kundschafterin', 'Brückenwärter|Brückenwärterin'],
  },
  unterwelt: {
    kleidung: ['unauffällige graue Kleidung', 'ein guter Mantel, der eindeutig nicht für {ihn} geschneidert wurde', 'dunkle Kleidung mit weichen Sohlen', 'einfache Arbeitskleidung ohne einen einzigen Fleck'],
    tut: ['lässt eine Münze über die Finger wandern', 'liest einen Zettel und verbrennt ihn', 'steht an einer Ecke und tut, als würde {er} warten', 'beobachtet einen Hauseingang', 'mischt Karten'],
    anliegen: ['will eine Ware loswerden, bevor jemand danach fragt', 'sucht ein unbekanntes Gesicht für einen kleinen Auftrag', 'braucht für ein paar Tage ein Versteck', 'will wissen, wer die Neuen in der Gegend sind'],
    geheimnis: ['gibt der Wache Hinweise und lebt davon ganz gut', 'hat den eigenen Auftraggeber bestohlen', 'will aussteigen und spart heimlich', 'schützt {K}, ohne dass {K} davon weiß'],
    kontakte: ['Hehler|Hehlerin', 'bestechlicher Wachmann|bestechliche Wachfrau', 'Pfandleiher|Pfandleiherin', 'Geldeintreiber|Geldeintreiberin', 'Wirt|Wirtin'],
  },
  adel: {
    kleidung: ['Kleidung aus schwerem Stoff mit feiner Stickerei', 'ein teurer Mantel, bewusst schlicht gehalten', 'Kleidung nach der Mode von vor zehn Jahren, sehr gepflegt', 'ein heller Rock, der bei jedem Schmutz auffällt'],
    tut: ['lässt jemanden warten', 'riecht an einem Glas und trinkt nicht', 'diktiert einen Brief', 'betrachtet ein Bild und hört dabei zu', 'schickt gerade einen Diener weg'],
    anliegen: ['will eine peinliche Sache ohne Aufsehen erledigt haben', 'sucht einen Verbündeten in einem Familienstreit', 'will zu einem Empfang eingeladen werden', 'will wissen, was über das eigene Haus geredet wird'],
    geheimnis: ['lebt auf Kredit, das Silber ist schon verpfändet', 'hat ein Kind, von dem die Familie nichts weiß', 'schreibt sich mit jemandem auf der anderen Seite der Front', 'hat {K} um das Erbe gebracht'],
    kontakte: ['Leibdiener|Zofe', 'Verwalter|Verwalterin', 'Hauslehrer|Hauslehrerin', 'Bankier|Bankierin', 'Rivale|Rivalin'],
  },
}

/** Berufe: [id, männlich, weiblich, Gruppe, Stand, Geld 1–5, Regionen (leer = überall), Gewicht] */
export const BERUFE = [
  ['matrose', 'Matrose', 'Matrosin', 'hafen', 'arbeiter', 2, ['kueste', 'marquet'], 4],
  ['hafenarbeiter', 'Hafenarbeiter', 'Hafenarbeiterin', 'hafen', 'arbeiter', 1, ['kueste', 'marquet'], 4],
  ['fischer', 'Fischer', 'Fischerin', 'hafen', 'arbeiter', 2, ['kueste', 'norden', 'dynastie', 'blightshore'], 3],
  ['kapitaen', 'Kapitän', 'Kapitänin', 'hafen', 'handwerk', 4, ['kueste', 'marquet'], 1],
  ['faehrmann', 'Fährmann', 'Fährfrau', 'hafen', 'arbeiter', 2, ['kueste', 'empire', 'dynastie'], 1],
  ['schiffsbauer', 'Schiffsbauer', 'Schiffsbauerin', 'handwerk', 'handwerk', 3, ['kueste'], 2],
  ['seiler', 'Seiler', 'Seilerin', 'handwerk', 'handwerk', 2, [], 1],
  ['schmied', 'Schmied', 'Schmiedin', 'handwerk', 'handwerk', 3, [], 3],
  ['zimmermann', 'Zimmermann', 'Zimmerin', 'handwerk', 'handwerk', 3, [], 2],
  ['schneider', 'Schneider', 'Schneiderin', 'handwerk', 'handwerk', 3, [], 2],
  ['toepfer', 'Töpfer', 'Töpferin', 'handwerk', 'handwerk', 2, [], 1],
  ['gerber', 'Gerber', 'Gerberin', 'handwerk', 'arbeiter', 2, [], 1],
  ['steinmetz', 'Steinmetz', 'Steinmetzin', 'handwerk', 'handwerk', 3, [], 2],
  ['bergmann', 'Bergmann', 'Bergfrau', 'handwerk', 'arbeiter', 2, ['empire', 'uthodurn', 'norden'], 3],
  ['mechaniker', 'Mechaniker', 'Mechanikerin', 'handwerk', 'handwerk', 3, ['empire', 'uthodurn', 'kueste'], 1],
  ['goldschmied', 'Goldschmied', 'Goldschmiedin', 'handwerk', 'handwerk', 4, [], 1],
  ['kraemer', 'Krämer', 'Krämerin', 'handel', 'handwerk', 3, [], 4],
  ['marktverkaeufer', 'Marktverkäufer', 'Marktverkäuferin', 'handel', 'handwerk', 2, [], 4],
  ['tuchhaendler', 'Tuchhändler', 'Tuchhändlerin', 'handel', 'handwerk', 4, [], 1],
  ['gewuerzhaendler', 'Gewürzhändler', 'Gewürzhändlerin', 'handel', 'handwerk', 4, ['kueste', 'marquet', 'empire'], 1],
  ['pelzhaendler', 'Pelzhändler', 'Pelzhändlerin', 'handel', 'handwerk', 3, ['norden', 'uthodurn', 'empire'], 1],
  ['antiquar', 'Antiquitätenhändler', 'Antiquitätenhändlerin', 'handel', 'handwerk', 3, [], 1],
  ['wirt', 'Wirt', 'Wirtin', 'wirtschaft', 'handwerk', 3, [], 4],
  ['schankkraft', 'Schankknecht', 'Schankmagd', 'wirtschaft', 'arbeiter', 1, [], 3],
  ['koch', 'Koch', 'Köchin', 'wirtschaft', 'arbeiter', 2, [], 2],
  ['baecker', 'Bäcker', 'Bäckerin', 'wirtschaft', 'handwerk', 3, [], 2],
  ['brauer', 'Brauer', 'Brauerin', 'wirtschaft', 'handwerk', 3, ['empire', 'uthodurn', 'norden', 'kueste'], 1],
  ['bauer', 'Bauer', 'Bäuerin', 'land', 'arbeiter', 2, ['empire', 'dynastie', 'kueste', 'marquet', 'norden'], 4],
  ['hirte', 'Hirte', 'Hirtin', 'land', 'arbeiter', 1, ['empire', 'dynastie', 'marquet', 'norden'], 2],
  ['jaeger', 'Jäger', 'Jägerin', 'land', 'arbeiter', 2, ['norden', 'empire', 'dynastie', 'blightshore'], 2],
  ['pilzzuechter', 'Pilzzüchter', 'Pilzzüchterin', 'land', 'arbeiter', 2, ['uthodurn', 'dynastie'], 2],
  ['schreiber', 'Schreiber', 'Schreiberin', 'amt', 'gelehrt', 2, [], 3],
  ['zoellner', 'Zöllner', 'Zöllnerin', 'amt', 'gelehrt', 3, ['kueste', 'empire', 'uthodurn', 'dynastie', 'marquet'], 2],
  ['steuereinnehmer', 'Steuereinnehmer', 'Steuereinnehmerin', 'amt', 'gelehrt', 3, ['empire', 'kueste', 'dynastie', 'marquet'], 1],
  ['anwalt', 'Anwalt', 'Anwältin', 'amt', 'gelehrt', 4, ['kueste', 'empire', 'uthodurn', 'marquet'], 1],
  ['ratsmitglied', 'Ratsherr', 'Ratsfrau', 'amt', 'adel', 4, ['kueste', 'empire', 'uthodurn', 'marquet'], 1],
  ['wache', 'Wachmann', 'Wachfrau', 'wache', 'wache', 2, [], 4],
  ['offizier', 'Offizier', 'Offizierin', 'wache', 'wache', 4, [], 1],
  ['kerkermeister', 'Kerkermeister', 'Kerkermeisterin', 'wache', 'wache', 2, ['kueste', 'empire', 'uthodurn', 'dynastie', 'marquet'], 1],
  ['soeldner', 'Söldner', 'Söldnerin', 'krieg', 'wache', 2, [], 3],
  ['veteran', 'Kriegsveteran', 'Kriegsveteranin', 'krieg', 'wache', 1, [], 2],
  ['gelehrter', 'Gelehrter', 'Gelehrte', 'gelehrt', 'gelehrt', 3, [], 2],
  ['lehrer', 'Lehrer', 'Lehrerin', 'gelehrt', 'gelehrt', 2, [], 1],
  ['magier', 'Magier', 'Magierin', 'gelehrt', 'gelehrt', 4, [], 1],
  ['kartograf', 'Kartograf', 'Kartografin', 'gelehrt', 'gelehrt', 3, [], 1],
  ['priester', 'Priester', 'Priesterin', 'tempel', 'gelehrt', 2, [], 2],
  ['tempeldiener', 'Tempeldiener', 'Tempeldienerin', 'tempel', 'arbeiter', 1, [], 1],
  ['heiler', 'Heiler', 'Heilerin', 'heil', 'gelehrt', 2, [], 2],
  ['apotheker', 'Apotheker', 'Apothekerin', 'heil', 'gelehrt', 3, [], 2],
  ['kraeuterkundiger', 'Kräuterkundiger', 'Kräuterkundige', 'heil', 'handwerk', 2, [], 1],
  ['musiker', 'Musiker', 'Musikerin', 'kunst', 'handwerk', 2, [], 2],
  ['schauspieler', 'Schauspieler', 'Schauspielerin', 'kunst', 'handwerk', 2, ['kueste', 'empire', 'marquet'], 1],
  ['maler', 'Maler', 'Malerin', 'kunst', 'handwerk', 2, [], 1],
  ['bote', 'Bote', 'Botin', 'reise', 'arbeiter', 2, [], 2],
  ['fuhrmann', 'Fuhrmann', 'Fuhrfrau', 'reise', 'arbeiter', 2, [], 2],
  ['karawanenfuehrer', 'Karawanenführer', 'Karawanenführerin', 'reise', 'handwerk', 3, ['empire', 'marquet', 'dynastie', 'kueste'], 1],
  ['kundschafter', 'Kundschafter', 'Kundschafterin', 'reise', 'arbeiter', 2, ['norden', 'blightshore', 'dynastie', 'marquet'], 2],
  ['schmuggler', 'Schmuggler', 'Schmugglerin', 'unterwelt', 'unterwelt', 3, [], 1],
  ['hehler', 'Hehler', 'Hehlerin', 'unterwelt', 'unterwelt', 3, [], 1],
  ['taschendieb', 'Taschendieb', 'Taschendiebin', 'unterwelt', 'unterwelt', 1, [], 1],
  ['geldeintreiber', 'Geldeintreiber', 'Geldeintreiberin', 'unterwelt', 'unterwelt', 2, [], 1],
  ['adeliger', 'Adeliger', 'Adelige', 'adel', 'adel', 5, ['kueste', 'empire', 'uthodurn', 'dynastie', 'marquet'], 1],
  ['diplomat', 'Diplomat', 'Diplomatin', 'adel', 'adel', 5, ['kueste', 'empire', 'uthodurn', 'dynastie', 'marquet'], 1],
].map(([id, m, w, gruppe, stand, geld, regionen, gewicht]) => ({ id, m, w, gruppe, stand, geld, regionen, gewicht }))

/** Geldbeutel nach Stufe. */
export const GELD = {
  1: ['lebt von der Hand in den Mund', 'hat kaum genug für die Woche'],
  2: ['kommt gerade so zurecht', 'hat ein paar Münzen zurückgelegt'],
  3: ['hat ein ordentliches Auskommen', 'steht solide da, solange nichts Großes kaputtgeht'],
  4: ['ist wohlhabend', 'hat Geld und zeigt es nur, wenn es nützt'],
  5: ['ist reich', 'ist nach außen sehr reich'],
}

/** Wesen: im Alltag und unter Druck. neigung lenkt die Sprechweise. */
export const WESEN = [
  { t: 'geduldig', neigung: 'ruhig' }, { t: 'neugierig', neigung: 'offen' }, { t: 'gutmütig', neigung: 'offen' },
  { t: 'misstrauisch', neigung: 'zu' }, { t: 'gewissenhaft', neigung: 'ruhig' }, { t: 'bequem', neigung: 'zu' },
  { t: 'ehrgeizig', neigung: 'laut' }, { t: 'stolz', neigung: 'laut' }, { t: 'hilfsbereit', neigung: 'offen' },
  { t: 'eigensinnig', neigung: 'laut' }, { t: 'schüchtern', neigung: 'leise' }, { t: 'berechnend', neigung: 'zu' },
  { t: 'gelassen', neigung: 'ruhig' }, { t: 'ungeduldig', neigung: 'laut' }, { t: 'melancholisch', neigung: 'leise' },
  { t: 'pflichtbewusst', neigung: 'ruhig' }, { t: 'vorsichtig', neigung: 'leise' }, { t: 'gesellig', neigung: 'offen' },
]
export const DRUCK = [
  'wird laut', 'wird ganz still', 'sucht die Schuld bei anderen', 'macht Zusagen, die {er} nicht halten kann', 'will sofort weg',
  'wird übertrieben höflich', 'gibt schnell nach', 'stellt sich dumm', 'wird stur', 'denkt klarer als sonst',
  'bietet Geld an', 'redet immer weiter', 'greift nach dem Nächstbesten, das als Waffe taugt', 'ruft nach Hilfe',
]
export const SCHWAECHE = [
  'trinkt zu viel', 'kann schlecht Nein sagen', 'spielt um Geld', 'verspricht mehr, als {er} halten kann', 'ist schnell beleidigt',
  'glaubt jedes Gerücht', 'vergisst Namen sofort', 'schiebt Unangenehmes auf', 'ist geizig', 'muss immer recht behalten',
  'hat Angst vor Magie', 'hat Angst vor tiefem Wasser', 'isst ständig nebenher', 'kommt grundsätzlich zu spät', 'ist eitel',
]

/** Wichtig ist der Figur … */
export const WICHTIG = [
  'die eigene Familie', 'ein ruhiges Leben', 'gute Arbeit', 'das Ansehen in der Nachbarschaft', 'das eigene Geld', 'dass der Krieg aufhört',
  'ein altes Versprechen', 'die eigene Freiheit', 'Gerechtigkeit, auch im Kleinen', 'dass die Kinder es einmal besser haben', 'die Leute, mit denen {er} arbeitet', 'ein Haustier, über das {er} gern redet',
]

export const HERKUNFT = [
  'hat den Beruf von den Eltern übernommen', 'ist sehr jung von zu Hause weg und hat sich hochgearbeitet', 'ist vor zwei Jahren hergezogen und gilt immer noch als neu',
  'wollte eigentlich etwas ganz anderes werden', 'hat früher bei der Armee gedient', 'hat den Ort nie länger als eine Woche verlassen',
  'ist wegen einer Heirat hergekommen und nach der Trennung geblieben', 'ist bei Verwandten aufgewachsen', 'hat nach einem Brand noch einmal von vorn angefangen',
  'ist in den letzten Wochen vor dem Krieg hierher geflohen', 'war früher deutlich wohlhabender', 'macht die Arbeit schon so lange, dass keiner mehr weiß, wer es vorher war',
]

export const HERKUNFT_ADEL = [
  'ist in diesem Haus geboren und wird es wohl auch nie verlassen', 'hat eingeheiratet und bekommt das bei jeder Gelegenheit zu spüren', 'ist erst durch den Tod eines Verwandten an den Titel gekommen',
  'hat den Titel gekauft, und jeder weiß es', 'war lange im Ausland und kennt die halbe Verwandtschaft nur aus Briefen', 'war früher deutlich wohlhabender',
]

export const FAMILIE = {
  jung: ['Vater', 'Mutter', 'Bruder', 'Schwester', 'Cousin', 'Cousine', 'Tante', 'Onkel'],
  mittel: ['Ehemann', 'Ehefrau', 'Bruder', 'Schwester', 'Sohn', 'Tochter', 'Mutter', 'Vater'],
  alt: ['Ehemann', 'Ehefrau', 'Sohn', 'Tochter', 'Enkel', 'Enkelin', 'Bruder', 'Schwester'],
}
export const WEIBLICHE_VERWANDTE = ['Mutter', 'Schwester', 'Cousine', 'Tante', 'Ehefrau', 'Tochter', 'Enkelin']
export const FAMILIENLAGE = [
  'sie sehen sich fast jeden Tag', 'redet seit einem Streit ums Geld nicht mehr mit {ihm}', 'ist krank und braucht Pflege', 'ist an der Front, der letzte Brief ist einen Monat alt',
  'wohnt im selben Haus', 'hält von {sein}er Arbeit nicht viel', 'hilft manchmal aus', 'ist vor Kurzem weggezogen',
]
/** Verhältnis zu einem Kontakt aus dem Berufsumfeld. art: freund | last | neutral */
export const VERHAELTNIS = [
  { t: 'alte Freundschaft', art: 'freund' }, { t: 'schuldet {ihm} noch Geld', art: 'last' }, { t: '{er} steht bei dieser Person in der Schuld', art: 'last' },
  { t: 'sie trinken jede Woche zusammen', art: 'freund' }, { t: 'können sich nicht leiden, brauchen einander aber', art: 'last' }, { t: 'arbeiten seit Jahren zusammen', art: 'neutral' },
  { t: 'war einmal mehr als Freundschaft', art: 'last' }, { t: 'erzählt {ihm} immer den neuesten Klatsch', art: 'freund' }, { t: 'traut {ihm} nicht über den Weg', art: 'last' },
  { t: 'hat {ihm} einmal aus großem Ärger geholfen', art: 'freund' },
]
/** Beziehungen in einer Gruppe: Sicht von A auf B und von B auf A. */
export const GRUPPENBEZIEHUNG = [
  ['hat {K} Geld geliehen und will es zurück', 'schuldet {K} Geld und weicht aus'],
  ['ist mit {K} seit Jahren befreundet', 'ist mit {K} seit Jahren befreundet'],
  ['liefert an {K} und wird nie pünktlich bezahlt', 'bekommt Ware von {K} und findet sie zu teuer'],
  ['hält {K} für unfähig', 'merkt nicht, wie wenig {K} von {ihm} hält'],
  ['ist heimlich in {K} verliebt', 'ahnt nichts davon, dass {K} in {ihn} verliebt ist'],
  ['hat {K} bei einer Lüge ertappt und nichts gesagt', 'weiß, dass {K} etwas gegen {ihn} in der Hand hat'],
  ['hat {K} die Stelle besorgt', 'ist {K} dankbar und fühlt sich trotzdem verpflichtet'],
  ['streitet mit {K} um einen Gefallen, den keiner mehr richtig erklären kann', 'streitet mit {K} und würde sich gern vertragen'],
]

/** Geheimnisse, die zu jedem Beruf passen. empire: nur im Empire. */
export const GEHEIMNISSE = [
  { t: 'hat einen Bruder, der auf der anderen Seite der Front kämpft' },
  { t: 'lebt unter einem anderen Namen, der alte steht auf einem Haftbefehl' },
  { t: 'hat Spielschulden bei Leuten, die nicht lange warten' },
  { t: 'bekommt regelmäßig Briefe ohne Absender und verbrennt sie ungelesen' },
  { t: 'hat vor Jahren einen Unfall verschuldet, für den {K} gebüßt hat' },
  { t: 'kann nicht lesen und tut alles, damit es niemand merkt', nicht: ['gelehrt', 'adel'] },
  { t: 'ist schwer krank und hat es nur {K} erzählt' },
  { t: 'will in den nächsten Tagen heimlich verschwinden' },
  { t: 'hat gesehen, wer einen Einbruch in der Nachbarschaft begangen hat, und schweigt, weil es {K} war' },
  { t: 'ist noch mit jemand anderem verheiratet' },
  { t: 'betet zu einer Gottheit, die im Empire verboten ist', empire: true },
  { t: 'hat ein verstecktes Kind im Haus, das zaubern kann, und fürchtet die Assembly', empire: true },
  { t: 'versteckt im Haus jemanden, der eingezogen werden sollte', empire: true },
]
/** Wer davon weiß. */
export const MITWISSER = ['niemand', 'niemand', 'niemand sonst, aber einige wundern sich schon', 'jemand aus der Familie', 'jemand, der es bei Gelegenheit ausnutzen wird']

/** Welche Grundarten zu welcher Gruppe und welchem Wesen besser passen (Zusatzgewicht). */
export const STIMME_GRUPPE = {
  hafen: { grob: 4, knapp: 3 }, handwerk: { knapp: 3, sachlich: 2, 'umständlich': 2 }, handel: { 'geschäftig': 6, plaudernd: 2 }, wirtschaft: { plaudernd: 3, herzlich: 3, grob: 1 },
  land: { knapp: 4, grob: 2 }, amt: { amtlich: 6, 'umständlich': 2, unsicher: 2 }, wache: { amtlich: 4, knapp: 3, grob: 1 }, krieg: { knapp: 4, grob: 3, trocken: 1 },
  gelehrt: { 'umständlich': 5, 'förmlich': 2, sachlich: 2 }, tempel: { herzlich: 4, 'förmlich': 2, sachlich: 1 }, heil: { sachlich: 5, herzlich: 2 }, kunst: { 'großspurig': 5, plaudernd: 2, trocken: 1 },
  reise: { plaudernd: 3, knapp: 3, sachlich: 1 }, unterwelt: { ausweichend: 5, knapp: 2, 'geschäftig': 2 }, adel: { 'förmlich': 7, 'großspurig': 2, ausweichend: 1 },
}
export const STIMME_WESEN = {
  offen: { plaudernd: 3, herzlich: 3 }, ruhig: { sachlich: 3, knapp: 1 }, zu: { ausweichend: 3, knapp: 2 }, laut: { aufbrausend: 4, 'großspurig': 1, grob: 1 }, leise: { unsicher: 5 },
}

/** Stand → Zeile der Standtabelle in 27-Sprechweisen.md. */
export const STAND = {
  arbeiter: 'Arbeiter, Bauern, Matrosen',
  handwerk: 'Handwerker, Händler, Wirte',
  gelehrt: 'Schreiber, Gelehrte, Priester',
  wache: 'Soldaten und Wachen',
  adel: 'Adel, hohe Beamte',
  unterwelt: 'Unterwelt',
}
