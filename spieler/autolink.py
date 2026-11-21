# Links the first mention of each glossary (Lexikon) entry per page in docs/.
# Idempotent: pages that already link to an entry stay unchanged for that entry.
# Add new glossary entries to ALIASES (longest spelling first).
import os, re, pathlib

DOCS = pathlib.Path(__file__).parent / "docs"

ALIASES = {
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
# (target, alias) sorted globally by length so that "Luxon Beacon" wins over "Luxon"
PAIRS = sorted(((t, a) for t, al in ALIASES.items() for a in al), key=lambda p: -len(p[1]))


def autolink(page: pathlib.Path) -> bool:
    rel_page = page.relative_to(DOCS).as_posix()
    lines = page.read_text(encoding="utf-8").split("\n")
    text = "\n".join(lines)
    done = {t for t in ALIASES if t == rel_page or f"({os.path.relpath(DOCS / t, page.parent).replace(os.sep, '/')})" in text}
    changed = False
    for i, line in enumerate(lines):
        if line.startswith("#"):
            continue
        for target, alias in PAIRS:
            if target in done:
                continue
            href = os.path.relpath(DOCS / target, page.parent).replace(os.sep, "/")
            pattern = re.compile(r"(?<![\w’])" + re.escape(alias) + r"(s|’)?(?![\w’])")
            parts, pos, new = [], 0, None
            for m in LINK.finditer(line):
                parts.append((line[pos:m.start()], True))
                parts.append((m.group(0), False))
                pos = m.end()
            parts.append((line[pos:], True))
            for j, (chunk, free) in enumerate(parts):
                if free and (t := pattern.search(chunk)):
                    parts[j] = (chunk[:t.start()] + f"[{t.group(0)}]({href})" + chunk[t.end():], False)
                    new = "".join(s for s, _ in parts)
                    break
            if new:
                line = lines[i] = new
                done.add(target)
                changed = True
    if changed:
        page.write_text("\n".join(lines), encoding="utf-8")
    return changed


if __name__ == "__main__":
    for page in sorted(DOCS.rglob("*.md")):
        if autolink(page):
            print("linked:", page.relative_to(DOCS).as_posix())
