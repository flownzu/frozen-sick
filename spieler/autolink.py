# Links every mention of each glossary (Lexikon) entry in docs/ (DM, 22.11.2026).
# Skips headings, raw HTML lines, existing links and a page's own entry. Idempotent: linked text is not linked again.
# Add new glossary entries to ALIASES (longest spelling first).
import os, re, pathlib

DOCS = pathlib.Path(__file__).parent / "docs"

ALIASES = {
    "lexikon/gruppe/Alia.md": ["Alias", "Alia"],
    "lexikon/gruppe/Faith.md": ["Faith"],
    "lexikon/gruppe/Kharne.md": ["Kharne"],
    "lexikon/gruppe/Liora.md": ["Liora"],
    "lexikon/gruppe/Nym-Lueltar.md": ["Nym Lueltar", "Nym"],
    "lexikon/gruppe/Ryxxar.md": ["Ryxxar"],
    "lexikon/gruppe/Teclis-Aenerion.md": ["Teclis Aenerion", "Teclis"],
    "lexikon/orte/Palebank-Village.md": ["Palebank Village", "Palebank"],
    "lexikon/orte/Eiselcross.md": ["Eiselcross", "Salsvault", "Syrinlya"],
    "lexikon/orte/Graukiel.md": ["Graukiel"],
    "lexikon/orte/Jigow.md": ["Jigow"],
    "lexikon/orte/Xhorhas.md": ["Xhorhas", "Tiefpfaden", "Tiefpfade"],
    "lexikon/orte/Rosohna.md": ["Rosohna", "Lucid Bastion"],
    "lexikon/orte/Zadash.md": ["Zadash", "Halls of Erudition"],
    "lexikon/orte/Alfield.md": ["Alfield"],
    "lexikon/orte/Rexxentrum.md": ["Rexxentrum"],
    "lexikon/orte/Menagerie-Coast.md": ["Menagerie Coast"],
    "lexikon/orte/Nicodranas.md": ["Nicodranas"],
    "lexikon/fraktionen/Clovis-Concord.md": ["Clovis Concord", "Concord"],
    "lexikon/orte/Port-Damali.md": ["Port Damali"],
    "lexikon/orte/Bazzoxan.md": ["Bazzoxan"],
    "lexikon/orte/Trostenwald.md": ["Trostenwald"],
    "lexikon/orte/Blumenthal.md": ["Blumenthal"],
    "lexikon/orte/Wildemount.md": ["Wildemounts", "Wildemount"],
    "lexikon/orte/Tal-Dorei.md": ["Tal’Dorei", "Tal'Dorei"],
    "lexikon/fraktionen/Den-Kryn.md": ["Den Kryn"],
    "lexikon/fraktionen/Den-Mirimm.md": ["Den Mirimm"],
    "lexikon/fraktionen/Den-Thelyss.md": ["Den Thelyss"],
    "lexikon/fraktionen/Crownsguard.md": ["Crownsguard"],
    "lexikon/fraktionen/Zhelezo.md": ["Zhelezo"],
    "lexikon/fraktionen/The-Revelry.md": ["The Revelry", "Revelry"],
    "lexikon/fraktionen/Myriad.md": ["Myriad"],
    "lexikon/religion/Lord-of-the-Hells.md": ["Lord of the Hells", "Asmodeus"],
    "lexikon/religion/All-Hammer.md": ["All-Hammer", "Moradin"],
    "lexikon/religion/Arch-Heart.md": ["Arch Heart", "Corellon"],
    "lexikon/religion/Changebringer.md": ["Changebringer", "Avandra"],
    "lexikon/religion/Dawnfather.md": ["Dawnfather", "Pelor"],
    "lexikon/religion/Everlight.md": ["Everlight", "Sarenrae"],
    "lexikon/religion/Lawbearer.md": ["Lawbearer", "Erathis"],
    "lexikon/religion/Moonweaver.md": ["Moonweaver", "Sehanine"],
    "lexikon/religion/Platinum-Dragon.md": ["Platinum Dragon", "Bahamut"],
    "lexikon/religion/Stormlord.md": ["Stormlord"],
    "lexikon/religion/Wildmother.md": ["Wildmother", "Melora"],
    "lexikon/religion/Chained-Oblivion.md": ["Chained Oblivion", "Tharizdun"],
    "lexikon/religion/Cloaked-Serpent.md": ["Cloaked Serpent", "Zehir"],
    "lexikon/religion/Crawling-King.md": ["Crawling King", "Torog"],
    "lexikon/religion/Ruiner.md": ["Ruiner", "Gruumsh"],
    "lexikon/religion/Scaled-Tyrant.md": ["Scaled Tyrant", "Tiamat"],
    "lexikon/religion/Spider-Queen.md": ["Spider Queen", "Lolth"],
    "lexikon/religion/Strife-Emperor.md": ["Strife Emperor"],
    "lexikon/religion/Whispered-One.md": ["Whispered One", "Vecna"],
    "lexikon/religion/Ukotoa.md": ["Uk’otoa", "Uk'otoa"],
    "lexikon/themen/Goetter.md": ["Betrayer Gods", "Prime Deities", "Calamity", "Divine Gate"],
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
    "lexikon/personen/Dairon.md": ["Dairon"],
    "lexikon/personen/Yudala-Fon.md": ["Yudala Fon"],
    "lexikon/personen/Loman-Turray.md": ["Loman Turray"],
    "lexikon/personen/Zeenoth.md": ["Zeenoth"],
    "lexikon/personen/Oliver-Schreiber.md": ["Oliver Schreiber"],
    "lexikon/personen/Wyatt-Maranoss.md": ["Wyatt Maranoss", "Plank King"],
    "lexikon/personen/Prinz-Eidys.md": ["Prinz Eidys", "Eidys"],
    "lexikon/personen/Trent-Ikithon.md": ["Trent Ikithon", "Trent"],
    "lexikon/personen/Ludinus-Daleth.md": ["Ludinus Da’leth", "Ludinus"],
    "lexikon/personen/Vess-DeRogna.md": ["Vess DeRogna"],
    "lexikon/personen/Zivan-Margolin.md": ["Zivan Margolin"],
    "lexikon/personen/Athesias-Uludan.md": ["Athesias Uludan", "Athesias"],
    "lexikon/personen/Wyatt-Fedar.md": ["Wyatt Fedar"],
    "lexikon/personen/Quana-Kryn.md": ["Quana Kryn", "Quana"],
    "lexikon/personen/Deirta-Thelyss.md": ["Deirta Thelyss", "Deirta"],
    "lexikon/personen/Verin-Thelyss.md": ["Verin Thelyss", "Verin"],
    "lexikon/personen/Durth-Mirimm.md": ["Durth Mirimm"],
    "lexikon/personen/Zhafe-Uludan.md": ["Zhafe Uludan", "Zhafe"],
    "lexikon/personen/Yussa-Errenis.md": ["Yussa Errenis", "Yussa"],
    "lexikon/personen/Yurek-Windkeeper.md": ["Yurek Windkeeper", "Yurek"],
    "lexikon/personen/Allura-Vysoren.md": ["Allura Vysoren", "Allura"],
    "lexikon/personen/Imathan-Talviel.md": ["Imathan Talviel", "Imathan"],
    "lexikon/personen/Simone-Fruunast.md": ["Simone Fruunast"],
    "lexikon/personen/Ignazio-Ostriani.md": ["Ignazio Ostriani", "Ostriani"],
    "lexikon/personen/Ilyrra-Vellisar.md": ["Ilyrra Vellisar", "Ilyrra"],
}

LINK = re.compile(r"\[[^\]]*\]\([^)]*\)")
# (target, alias) sorted globally by length so that "Luxon Beacon" wins over "Luxon"
PAIRS = sorted(((t, a) for t, al in ALIASES.items() for a in al), key=lambda p: -len(p[1]))


def autolink(page: pathlib.Path) -> bool:
    rel_page = page.relative_to(DOCS).as_posix()
    lines = page.read_text(encoding="utf-8").split("\n")
    changed = False
    for i, line in enumerate(lines):
        if line.startswith("#") or line.lstrip().startswith("<"):  # headings, raw HTML
            continue
        for target, alias in PAIRS:
            if target == rel_page:
                continue
            href = os.path.relpath(DOCS / target, page.parent).replace(os.sep, "/")
            pattern = re.compile(r"(?<![\w’])" + re.escape(alias) + r"(s|’)?(?![\w’])")
            out, pos = [], 0
            for m in LINK.finditer(line):
                out.append(pattern.sub(lambda t: f"[{t.group(0)}]({href})", line[pos:m.start()]))
                out.append(m.group(0))
                pos = m.end()
            out.append(pattern.sub(lambda t: f"[{t.group(0)}]({href})", line[pos:]))
            new = "".join(out)
            if new != line:
                line = lines[i] = new
                changed = True
    if changed:
        page.write_text("\n".join(lines), encoding="utf-8")
    return changed


if __name__ == "__main__":
    for page in sorted(DOCS.rglob("*.md")):
        if autolink(page):
            print("linked:", page.relative_to(DOCS).as_posix())
