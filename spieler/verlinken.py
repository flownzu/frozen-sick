# Verlinkt in docs/ die erste Nennung jedes Lexikon-Eintrags pro Seite.
# Idempotent: Seiten, die schon auf einen Eintrag verlinken, bleiben für diesen Eintrag unverändert.
# Neue Lexikon-Einträge hier in ALIASE ergänzen (längste Schreibweise zuerst).
import os, re, pathlib

DOCS = pathlib.Path(__file__).parent / "docs"

ALIASE = {
    "lexikon/orte/Palebank-Village.md": ["Palebank Village", "Palebank"],
    "lexikon/orte/Eiselcross.md": ["Eiselcross", "Salsvault", "Syrinlya"],
    "lexikon/orte/Graukiel.md": ["Graukiel"],
    "lexikon/orte/Jigow.md": ["Jigow"],
    "lexikon/orte/Xhorhas.md": ["Xhorhas", "Tiefpfaden", "Tiefpfade"],
    "lexikon/orte/Rosohna.md": ["Rosohna", "Lucid Bastion"],
    "lexikon/orte/Zadash.md": ["Zadash", "Halls of Erudition"],
    "lexikon/orte/Alfield.md": ["Alfield"],
    "lexikon/orte/Rexxentrum.md": ["Rexxentrum"],
    "lexikon/fraktionen/Cerberus-Assembly.md": ["Cerberus Assembly", "Assembly"],
    "lexikon/fraktionen/Volstrucker.md": ["Volstrucker", "Vollstrucker"],
    "lexikon/fraktionen/Shadow-Network.md": ["Shadow Network", "Shadow-Network"],
    "lexikon/fraktionen/Kryn-Dynasty.md": ["Kryn Dynasty", "Kryn-Dynastie", "Dynasty", "Dynastie"],
    "lexikon/fraktionen/Dwendalian-Empire.md": ["Dwendalian Empire", "Empire", "Imperium"],
    "lexikon/fraktionen/Aurora-Watch.md": ["Aurora Watch"],
    "lexikon/fraktionen/Cobalt-Soul.md": ["Cobalt Soul"],
    "lexikon/fraktionen/Arcana-Pansophical.md": ["Arcana Pansophical"],
    "lexikon/religion/Luxon.md": ["Luxon"],
    "lexikon/religion/Raven-Queen.md": ["Matron of Ravens", "Raven Queen"],
    "lexikon/religion/Knowing-Mentor.md": ["Ioun"],
    "lexikon/themen/Luxon-Beacons.md": ["Luxon Beacons", "Luxon Beacon", "Beacons", "Beacon"],
    "lexikon/themen/Frozen-Sick.md": ["Frozen Sick"],
    "lexikon/themen/Projekt-VESTRIS.md": ["Projekt VESTRIS", "VESTRIS"],
    "lexikon/personen/Tazna-Bel-Vereth.md": ["Taz’na Bel’Vereth", "Taz’na"],
    "lexikon/personen/Leylas-Kryn.md": ["Leylas Kryn", "Bright Queen", "Leylas"],
    "lexikon/personen/Essek-Thelyss.md": ["Essek Thelyss", "Essek"],
    "lexikon/personen/Vaeril-Quorra.md": ["Vaeril Quorra", "Quorra"],
    "lexikon/personen/Nasim-Wisetree.md": ["Nasim Wisetree", "Nasim"],
    "lexikon/personen/Folker-Lighttrapper.md": ["Folker Lighttrapper", "Lighttrapper", "Folker"],
    "lexikon/personen/Malrik-Dornell.md": ["Malrik Dornell", "Malrik"],
    "lexikon/personen/Laisa-Torven.md": ["Laisa Torven", "Laisa"],
    "lexikon/personen/Pumat-Sol.md": ["Pumat Sol"],
    "lexikon/personen/Vurelis-Xol-Daeth.md": ["Vurelis Xol’Daeth", "Vurelis"],
    "lexikon/personen/The-Buyer.md": ["The Buyer", "Buyer"],
    "lexikon/personen/Ferol-Sal.md": ["Ferol Sal"],
    "lexikon/personen/Bertrand-Dwendal.md": ["Bertrand Dwendal", "Dwendal"],
    "lexikon/personen/Biznuk-und-Tiznuk.md": ["Biz’nuk"],
    "lexikon/personen/Mauzi.md": ["Mauzi"],
}

LINK = re.compile(r"\[[^\]]*\]\([^)]*\)")
# (Ziel, Alias) global nach Länge sortiert, damit „Luxon Beacon“ vor „Luxon“ greift
PAARE = sorted(((z, a) for z, al in ALIASE.items() for a in al), key=lambda p: -len(p[1]))


def verlinke(seite: pathlib.Path) -> bool:
    rel_seite = seite.relative_to(DOCS).as_posix()
    zeilen = seite.read_text(encoding="utf-8").split("\n")
    text = "\n".join(zeilen)
    erledigt = {z for z in ALIASE if z == rel_seite or f"({os.path.relpath(DOCS / z, seite.parent).replace(os.sep, '/')})" in text}
    geaendert = False
    for i, zeile in enumerate(zeilen):
        if zeile.startswith("#"):
            continue
        for ziel, alias in PAARE:
            if ziel in erledigt:
                continue
            href = os.path.relpath(DOCS / ziel, seite.parent).replace(os.sep, "/")
            muster = re.compile(r"(?<![\w’])" + re.escape(alias) + r"(s|’)?(?![\w’])")
            teile, pos, neu = [], 0, None
            for m in LINK.finditer(zeile):
                teile.append((zeile[pos:m.start()], True))
                teile.append((m.group(0), False))
                pos = m.end()
            teile.append((zeile[pos:], True))
            for j, (stueck, frei) in enumerate(teile):
                if frei and (t := muster.search(stueck)):
                    teile[j] = (stueck[:t.start()] + f"[{t.group(0)}]({href})" + stueck[t.end():], False)
                    neu = "".join(s for s, _ in teile)
                    break
            if neu:
                zeile = zeilen[i] = neu
                erledigt.add(ziel)
                geaendert = True
    if geaendert:
        seite.write_text("\n".join(zeilen), encoding="utf-8")
    return geaendert


if __name__ == "__main__":
    for seite in sorted(DOCS.rglob("*.md")):
        if verlinke(seite):
            print("verlinkt:", seite.relative_to(DOCS).as_posix())
