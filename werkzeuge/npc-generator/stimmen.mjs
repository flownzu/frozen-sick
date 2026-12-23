// Sprechweisen, einmal aus 27-Sprechweisen.md übernommen (23.12.2026). Eigenständige Kopie.
export const GRUNDARTEN = [
  {
    "name": "knapp",
    "art": "Antwortet auf die Frage und hört auf. Keine Erklärung, kein Nachsatz.",
    "beispiel": "„Ostriani.“"
  },
  {
    "name": "plaudernd",
    "art": "Kommt vom Thema ab, erzählt mehr als gefragt, findet manchmal zurück.",
    "beispiel": "„Das? Das war früher mal vom alten Belmaro, bei dem hab ich gelernt. Jetzt hat's Ostriani, glaub ich.“"
  },
  {
    "name": "amtlich",
    "art": "Feste Formeln, fragt zurück, will Namen und Grund wissen.",
    "beispiel": "„Auskünfte zu Eigentümern gibt es am Schalter. In welcher Sache denn?“"
  },
  {
    "name": "geschäftig",
    "art": "Will verkaufen oder fertig werden, lenkt alles aufs Geschäft.",
    "beispiel": "„Ostriani. Braucht Ihr Lagerplatz? Ich hätte da was, trocken und günstiger.“"
  },
  {
    "name": "grob",
    "art": "Duzt, flucht, sagt ohne Umweg, was ihn stört. Nicht unbedingt unfreundlich.",
    "beispiel": "„Ostriani, wem sonst. Und jetzt geh da weg, du stehst im Weg.“"
  },
  {
    "name": "förmlich",
    "art": "Vollständige Sätze, höfliche Anrede, Unangenehmes wird verpackt.",
    "beispiel": "„Das Haus gehört Herrn Ostriani. Darf ich fragen, weshalb Ihr Euch dafür interessiert?“"
  },
  {
    "name": "unsicher",
    "art": "Bricht ab, verbessert sich, schaut nach anderen, bevor er antwortet.",
    "beispiel": "„Das … ich glaube, Ostriani. Aber fragt lieber den Vormann.“"
  },
  {
    "name": "umständlich",
    "art": "Holt aus, nimmt es mit Einzelheiten genau, braucht lange bis zur Antwort.",
    "beispiel": "„Das vordere oder das hintere? Das vordere ist nämlich nur gepachtet. Das hintere gehört Ostriani.“"
  },
  {
    "name": "sachlich",
    "art": "Nennt, was er weiß und was nicht. Kein Gefühl, keine Verzierung.",
    "beispiel": "„Ostriani, seit zwei Jahren. Zwei Wachen nachts, mehr weiß ich nicht.“"
  },
  {
    "name": "ausweichend",
    "art": "Antwortet auf etwas anderes, fragt zurück, wird allgemein.",
    "beispiel": "„Ach, da wechselt das ja ständig. Seid Ihr neu in der Stadt?“"
  },
  {
    "name": "herzlich",
    "art": "Kümmert sich zuerst um die Leute, dann um die Frage.",
    "beispiel": "„Das ist dem Ostriani seins. Sag mal, du bist ja ganz nass, komm erst mal rein.“"
  },
  {
    "name": "aufbrausend",
    "art": "Laut, regt sich auf, wiederholt sich dabei auch mal.",
    "beispiel": "„Ostriani! Der hat mir die halbe Gasse zugestellt! Soll ich vielleicht fliegen?“"
  },
  {
    "name": "großspurig",
    "art": "Redet sich selbst groß, kennt angeblich jeden.",
    "beispiel": "„Ostriani, ein guter Freund von mir. Na ja, wir haben mal zusammen gegessen.“"
  },
  {
    "name": "trocken",
    "art": "Sagt Komisches, ohne eine Miene zu verziehen. Selten vergeben.",
    "beispiel": "„Ostriani. Steht groß dran, aber es fragt trotzdem jeder.“"
  }
]

export const STAENDE = {
  "Arbeiter, Bauern, Matrosen": {
    "anrede": "duzen und „ihr“",
    "sprache": "„nix“, „hab“, „krieg“; kurze Sätze, reden über das, was vor ihnen liegt"
  },
  "Handwerker, Händler, Wirte": {
    "anrede": "„ihr“, bei guter Kundschaft „Ihr“",
    "sprache": "Umgangssprache, aber vollständige Sätze; Preise, Ware, Kundschaft"
  },
  "Schreiber, Gelehrte, Priester": {
    "anrede": "„Ihr“",
    "sprache": "Hochsprache, Fachwörter, „ich habe“ statt „ich hab“"
  },
  "Soldaten und Wachen": {
    "anrede": "„Ihr“ im Dienst, sonst „ihr“",
    "sprache": "Anweisungen und Fragen; Mannschaft gröber, Offiziere förmlicher"
  },
  "Adel, hohe Beamte": {
    "anrede": "„Ihr“, bei Untergebenen „du“",
    "sprache": "ruhig, ganze Sätze; bitten, wo sie befehlen"
  },
  "Unterwelt": {
    "anrede": "„ihr“",
    "sprache": "nennen keine Namen, reden drum herum, bleiben oft freundlich"
  },
  "Kinder": {
    "anrede": "„du“",
    "sprache": "springen, fragen direkt, wiederholen, was Erwachsene sagen"
  }
}

export const EIGENHEITEN = [
  "arbeitet nebenher weiter und redet zwischendurch mit anderen",
  "fragt immer zuerst zurück",
  "lässt Sätze unfertig",
  "verspricht sich bei Namen",
  "spricht sehr leise oder viel zu laut",
  "redet von sich nie, nur von „den Leuten“",
  "benutzt ein Lieblingswort („halt“, „gell“, „Schätzchen“), dann aber kein zweiter in der Nähe",
  "nennt ständig Zahlen"
]
