# Builds the DM view (dm/README.md) from the knowledge base.
# Copies every Markdown file of the repository into dm/_build/docs/ with its path unchanged,
# so the relative links between dossiers keep working, generates the dashboard (index.md),
# the session overview, the idea board and folder indexes, and writes the Zensical config with the navigation.
# Reads nothing it writes back: the knowledge base stays the only source.
import hashlib, json, os, pathlib, re, shutil, subprocess, sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = pathlib.Path(__file__).resolve().parent.parent
DM = ROOT / "dm"
BUILD = DM / "_build"
DOCS = BUILD / "docs"

SKIP_DIRS = {".git", ".github", ".claude", ".obsidian", ".trash", "spieler", "dm", "__pycache__", "node_modules"}
SKIP_FILES = {"CLAUDE.md", "_TEMPLATE.md"}
ASSET_EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".pdf"}

# SC not shown under "Gruppe" and on the dashboard (DM, 20.12.2026); their page is still built for links.
HIDDEN_SC = {"17-SC-Kharne.md"}


def active_sc(base):
    return [p for p in sorted(base.glob("1[2-8]-SC-*.md")) if p.name not in HIDDEN_SC]


FOLDER_TITLES = {
    "npcs": "NPCs", "fraktionen": "Fraktionen", "orte": "Orte", "religion": "Religion",
    "geschichte": "Geschichte", "artefakte": "Artefakte", "namen": "Namen",
    "encounter": "Encounter", "sessions": "Sessions",
}


def read(rel):
    p = ROOT / rel
    return p.read_text(encoding="utf-8") if p.exists() else ""


def title_of(text, fallback):
    for line in text.splitlines():
        if line.startswith("# "):
            t = line[2:].strip()
            t = re.sub(r"^(Frozen Sick|Encounter|Namen|HANDOUT)\s+[–-]\s+", "", t)
            t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)  # strip links in titles
            return t.replace("<", "‹").replace(">", "›")  # placeholders like <Titel> are no HTML
    return fallback


def section(text, heading, level=None):
    """Body of the first heading whose text is `heading`, up to the next heading of the same or higher level."""
    lines = text.splitlines()
    for i, line in enumerate(lines):
        m = re.match(r"^(#+)\s+(.*)$", line)
        if m and m.group(2).strip() == heading:
            lvl = len(m.group(1))
            out = []
            for l in lines[i + 1:]:
                m2 = re.match(r"^(#+)\s", l)
                if m2 and len(m2.group(1)) <= lvl:
                    break
                out.append(l)
            return "\n".join(out).strip()
    return ""


def subsections(body, level):
    """(heading, body) for each heading of exactly `level` inside body."""
    res, cur, buf = [], None, []
    for l in body.splitlines():
        m = re.match(r"^(#+)\s+(.*)$", l)
        if m and len(m.group(1)) == level:
            if cur is not None:
                res.append((cur, "\n".join(buf).strip()))
            cur, buf = m.group(2).strip(), []
        elif cur is not None:
            buf.append(l)
    if cur is not None:
        res.append((cur, "\n".join(buf).strip()))
    return res


def indent(text, n=4):
    return "\n".join((" " * n + l) if l.strip() else "" for l in text.splitlines())


# ---------------------------------------------------------------- encounter pages

def slug(s):
    s = s.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        s = s.replace(a, b)
    return "enc-" + re.sub(r"[^a-z0-9]+", "-", s).strip("-")


FIELD_RE = re.compile(r"^- \*\*([^*]+?):\*\*\s?(.*)$")
TAB_ORDER = ["Ablauf", "Schnipsel", "Skalierung", "Gruppe", "Anknüpfung"]


def parse_fields(lines):
    """Top-level '- **Feld:** text' bullets with their indented continuation lines."""
    fields, cur = [], None
    for l in lines:
        m = FIELD_RE.match(l)
        if m:
            cur = [m.group(1).strip(), [m.group(2)]]
            fields.append(cur)
        elif cur is not None:
            cur[1].append(l[2:] if l.startswith("  ") else l)
        elif l.strip():
            fields.append(["", [l]])
            cur = fields[-1]
    return fields


def render_encounter(title, typ, body_lines):
    fields = parse_fields(body_lines)
    text = "\n".join(body_lines)
    clock = "*Clock*" in text or "**Clock:**" in text
    played = re.search(r"Gespielt:\s*([^\n]*)", text)
    out = [f"### {title} {{ #{slug(title)} }}", ""]
    meta = [f'<span class="enc-chip enc-chip--{typ.lower()}">{typ}</span>']
    if clock:
        meta.append('<span class="enc-chip enc-chip--clock">Clock</span>')
    if played:
        meta.append(f'<span class="enc-chip enc-chip--played">Gespielt: {played.group(1).strip()}</span>')
    out += ['<p class="enc-meta">' + " ".join(meta) + "</p>", ""]

    tabs, herkunft = [], None
    for name, lines in fields:
        base = re.sub(r"\s*\(.*\)$", "", name)
        note = re.search(r"\((.*)\)$", name)
        # Markdown needs a blank line between the field's first paragraph and its sub-list
        first, more = lines[0], [l for l in lines[1:]]
        body = (first + ("\n\n" + "\n".join(more) if any(l.strip() for l in more) else "")).strip()
        if base == "Bild":
            out += ['!!! quote "Bild"', "", indent(body), ""]
        elif base == "Herkunft":
            herkunft = body
        elif base == "Gespielt":
            continue
        elif not base:
            out += [body, ""]
        else:
            if note:
                body = f"*{note.group(1)}*\n\n" + body
            tabs.append((base, body))
    tabs.sort(key=lambda t: TAB_ORDER.index(t[0]) if t[0] in TAB_ORDER else len(TAB_ORDER))
    for name, body in tabs:
        out += [f'=== "{name}"', "", indent(body), ""]
    if herkunft:
        out += [f'<p class="enc-herkunft">Herkunft: {herkunft}</p>', ""]
    return out, {"title": title, "typ": typ, "clock": clock, "played": bool(played)}


ENC_TITLES = {}


def encounter_titles():
    """Title of every encounter -> region file name, for jump links between cards."""
    titles = {}
    for f in sorted((ROOT / "encounter").glob("*.md")):
        if f.name == "README.md":
            continue
        for l in f.read_text(encoding="utf-8").splitlines():
            if l.startswith("### "):
                t = l[4:].strip()
                titles[t] = f.name
                # inside „…“ a title's own quotes are written as ‚…‘
                titles[t.replace("„", "‚").replace("“", "‘")] = f.name
    return titles


def link_titles(line, own_file, titles):
    """„Titel“ of another encounter becomes a jump link to its card."""
    def repl(m):
        t = m.group(1)
        if t not in titles:
            return m.group(0)
        target = "" if titles[t] == own_file else titles[t]
        anchor = slug(t.replace("‚", "„").replace("‘", "“"))
        return f"„[{t}]({target}#{anchor})“"
    return re.sub(r"„([^„“]+)“", repl, line)


def transform_encounter_page(text, own_file="", titles=None):
    """Turns a region file into cards: overview with jump links on top, one card per encounter."""
    titles = titles or {}
    lines = [l if l.startswith("#") else link_titles(l, own_file, titles) for l in text.splitlines()]
    head, rest = [], []
    for i, l in enumerate(lines):
        if l.startswith("## "):
            rest = lines[i:]
            break
        head.append(l)
    else:
        return text

    body, index, typ, cur = [], [], None, None

    def flush():
        if cur:
            rendered, info = render_encounter(cur[0], typ, cur[1])
            body.extend(rendered)
            index.append(info)

    for l in rest:
        if l.startswith("## "):
            flush(); cur = None
            typ = l[3:].strip()
            body += ["", f'## {typ} {{ #typ-{slug(typ)[4:]} }}', ""]
        elif l.startswith("### "):
            flush()
            cur = [l[4:].strip(), []]
        elif cur is not None:
            cur[1].append(l)
        else:
            body.append(l)
    flush()

    over = ['<div class="enc-tools"></div>', "", "| Begegnung | Typ | |", "|---|---|---|"]
    for e in index:
        flags = []
        if e["clock"]:
            flags.append('<span class="enc-chip enc-chip--clock">Clock</span>')
        if e["played"]:
            flags.append('<span class="enc-chip enc-chip--played">gespielt</span>')
        name = f"~~{e['title']}~~" if e["played"] else e["title"]
        over.append(f"| [{name}](#{slug(e['title'])}) | {e['typ']} | {' '.join(flags)} |")
    return "\n".join(head + over + [""] + body) + "\n"


# ---------------------------------------------------------------- copy

def copy_sources():
    if BUILD.exists():
        shutil.rmtree(BUILD)
    DOCS.mkdir(parents=True)
    pages = []
    global ENC_TITLES
    ENC_TITLES = encounter_titles()
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS and not d.startswith("."))
        rel_dir = pathlib.Path(dirpath).relative_to(ROOT)
        for fn in sorted(filenames):
            src = pathlib.Path(dirpath) / fn
            rel = rel_dir / fn
            ext = src.suffix.lower()
            if ext == ".md" and fn not in SKIP_FILES:
                text = src.read_text(encoding="utf-8")
                depth = len(rel.parts) - 1
                # The repository README would clash with the dashboard (index.md): served as Repo-README.md.
                up = "../" * depth
                text = text.replace(f"]({up}README.md", f"]({up}Repo-README.md")
                target = "Repo-README.md" if str(rel) == "README.md" else str(rel).replace("\\", "/")
                if target.startswith("encounter/") and fn != "README.md":
                    text = transform_encounter_page(text, fn, ENC_TITLES)
                (DOCS / target).parent.mkdir(parents=True, exist_ok=True)
                (DOCS / target).write_text(text, encoding="utf-8")
                pages.append(target)
            elif ext in ASSET_EXT:
                (DOCS / rel).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, DOCS / rel)
    # styles, scripts, fonts
    shutil.copytree(DM / "assets", DOCS / "dm-assets")
    shutil.copytree(ROOT / "spieler" / "docs" / "assets" / "fonts", DOCS / "dm-assets" / "fonts")
    return pages


# ---------------------------------------------------------------- sessions

def session_info(rel):
    text = (DOCS / rel).read_text(encoding="utf-8")
    # both spellings occur: "**Lifecycle:** COMMITTED" and "**Lifecycle: COMMITTED**"
    life = re.search(r"\*\*Lifecycle:(?:\*\*)?\s*([A-Z]+(?: [A-Z]+)*)", text)
    datum = re.search(r"Geplantes Spieldatum:(?:\*\*)?\s*([^\n·(]+)", text)
    if datum:
        datum = datum.group(1).strip().rstrip(".")
    else:  # the file name starts with the play date
        y, m, d = re.match(r"sessions/(\d{4})-(\d\d)-(\d\d)", rel).groups()
        datum = f"{d}.{m}.{y}"
    return {
        "rel": rel,
        "title": re.sub(r"^SESSION\s*(XX\s*)?[–-]\s*", "", title_of(text, rel)),
        "life": life.group(1).strip() if life else "unbekannt",
        "datum": datum,
    }


def sessions(pages):
    res = [session_info(p) for p in pages
           if p.startswith("sessions/") and re.match(r"sessions/\d{4}-\d\d-\d\d-", p)]
    return sorted(res, key=lambda s: s["rel"], reverse=True)


def badge(life):
    cls = {"PREP": "prep", "BUILT": "prep", "READY": "prep", "LIVE": "live", "COMMITTED": "done"}.get(life.split()[0] if life else "", "neutral")
    return f'<span class="dm-life dm-life--{cls}">{life}</span>'


# ---------------------------------------------------------------- idea board

def ideas():
    try:
        out = subprocess.run(
            ["gh", "issue", "list", "--state", "open", "--limit", "300",
             "--json", "number,title,labels,updatedAt,url"],
            cwd=ROOT, capture_output=True, text=True, encoding="utf-8", timeout=60)
        if out.returncode != 0:
            return None
        return json.loads(out.stdout)
    except Exception:
        return None


def write_ideas(items):
    lines = ["# Ideen-Board", "",
             "Offene Tickets aus GitHub Issues, Stand des letzten Builds. Alles hier ist `IDEA` oder `DESIGN / PROPOSAL`.", ""]
    if items is None:
        lines.append("*Das Board konnte beim Build nicht geladen werden (`gh` nicht verfügbar oder nicht angemeldet).*")
    else:
        groups = {}
        for it in items:
            labels = [l["name"] for l in it["labels"]]
            art = next((l.split(":", 1)[1] for l in labels if l.startswith("art:")), "ohne Art")
            groups.setdefault(art, []).append((it, labels))
        for art in sorted(groups, key=lambda a: (a == "ohne Art", a)):
            lines += [f"## {art.capitalize()}", "", "| Nr. | Ticket | Labels |", "|---|---|---|"]
            for it, labels in sorted(groups[art], key=lambda x: -x[0]["number"]):
                lab = " ".join(f'<span class="dm-label">{l}</span>' for l in labels if not l.startswith("art:"))
                t = it["title"].replace("|", "\\|")
                lines.append(f'| {it["number"]} | [{t}]({it["url"]}) | {lab} |')
            lines.append("")
    (DOCS / "ideen.md").write_text("\n".join(lines), encoding="utf-8")


# ---------------------------------------------------------------- folder indexes

def write_folder_indexes(pages):
    for folder, label in FOLDER_TITLES.items():
        files = sorted(p for p in pages if p.startswith(folder + "/") and p.count("/") == 1)
        if not files or (DOCS / folder / "index.md").exists() or (DOCS / folder / "README.md").exists():
            continue
        lines = [f"# {label}", ""]
        for p in files:
            t = title_of((DOCS / p).read_text(encoding="utf-8"), p)
            lines.append(f"- [{t}]({pathlib.PurePosixPath(p).name})")
        (DOCS / folder / "index.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
        pages.append(f"{folder}/index.md")


# ---------------------------------------------------------------- dashboard

def encounter_region(position):
    best = None
    for f in sorted((ROOT / "encounter").glob("*.md")):
        if f.name in ("README.md", "CLAUDE.md"):
            continue
        name = f.stem.replace("-", " ")
        if name.lower() in position.lower():
            if best is None or len(name) > len(best.stem):
                best = f
    return best


def encounter_list(f):
    text = f.read_text(encoding="utf-8")
    out, typ = [], None
    for line in text.splitlines():
        if line.startswith("## "):
            typ = line[3:].strip()
        elif line.startswith("### "):
            out.append([typ, line[4:].strip(), False])
        elif out and "Gespielt:" in line:
            out[-1][2] = True
    return out


def write_dashboard(sess, idea_items):
    head = read("00-Kampagnenstatus.md")
    cw = read("CURRENT_WORK.md")
    position = section(head, "Position")
    datum = section(head, "Datum")
    akt = section(head, "Aktueller Akt")
    letzter = section(head, "Unmittelbar letzter gespielter Stand")
    fronten = subsections(section(head, "AKTIVE FRONTEN / CLOCKS"), 2)

    # planning header of CURRENT_WORK: the quoted block at the top
    cw_head = []
    for l in cw.splitlines()[1:]:
        if l.startswith(">"):
            cw_head.append(l[1:].strip())
        elif cw_head and not l.strip():
            break
    cw_head = [l for l in cw_head if l and "PLANNING STATE" not in l]

    clock_lines = [l.strip() for l in cw.splitlines() if re.search(r"\*\*Clock „", l)]

    L = ["---", "hide:", "  - navigation", "---", "", "# Frozen Sick – DM-Ansicht", "",
         '<p class="dm-sub">Erzeugt aus der Wissensbasis. Wahr ist, was in den Quellen steht; diese Seite ist nur eine Ansicht.</p>', ""]

    L += ['<div class="grid cards" markdown>', ""]
    L += ["-   :material-map-marker: **Wo & wann**", "", "    ---", "", indent(position), "", indent(datum), ""]
    L += ["-   :material-book-open-variant: **Akt & letzter Stand**", "", "    ---", "", indent(akt), "", indent(letzter), ""]
    L += ["</div>", ""]

    L += ["## Planung", "", '<div class="grid cards" markdown>', ""]
    L += ["-   :material-pencil-ruler: **Current Work**", "", "    ---", ""]
    L += [indent("- " + l.lstrip("- ")) for l in cw_head]
    L += ["", "    [:octicons-arrow-right-24: Current Work öffnen](CURRENT_WORK.md)", ""]
    L += ["-   :material-calendar-clock: **Sessions**", "", "    ---", ""]
    for s in sess[:6]:
        L.append(f'    - {badge(s["life"])} [{s["title"]}]({s["rel"]})' + (f' · {s["datum"]}' if s["datum"] else ""))
    L += ["", "    [:octicons-arrow-right-24: Alle Sessions](sessions-uebersicht.md)", ""]
    L += ["</div>", ""]

    if clock_lines:
        L += ["## Clocks", ""]
        L += [l if l.startswith("-") else "- " + l for l in clock_lines]
        L.append("")

    L += ["## Fronten", "", '<div class="grid cards" markdown>', ""]
    for name, body in fronten:
        status = re.search(r"\*\*Status:\*\*\s*(.*)", body)
        druck = re.search(r"\*\*Druck:\*\*\s*(.*)", body)
        L += [f"-   **{name}**", "", "    ---", ""]
        if status:
            L += [indent(status.group(1)), ""]
        if druck:
            L += [indent("*Druck:* " + druck.group(1)), ""]
    L += ["</div>", "", "[:octicons-arrow-right-24: Kampagnenstatus (HEAD)](00-Kampagnenstatus.md)", ""]

    region = encounter_region(position)
    if region:
        rel = f"encounter/{region.name}"
        enc = encounter_list(region)
        offen = [e for e in enc if not e[2]]
        L += [f"## Encounter hier: [{title_of(region.read_text(encoding='utf-8'), region.stem)}]({rel})", "",
              f"{len(offen)} von {len(enc)} noch nicht gespielt.", "", '<div class="dm-enc" markdown>', ""]
        for typ in dict.fromkeys(e[0] for e in enc):
            L.append(f"**{typ}**")
            L.append("")
            for t, name, gesp in [e for e in enc if e[0] == typ]:
                link = f"[{name}]({rel}#{slug(name)})"
                L.append(f"- {'~~' + link + '~~ (gespielt)' if gesp else link}")
            L.append("")
        L += ["</div>", ""]

    L += ["## Die Gruppe", ""]
    for p in active_sc(ROOT):
        t = title_of(p.read_text(encoding="utf-8"), p.stem)
        L.append(f"[{t}]({p.name}){{ .md-button }}")
    L.append("")

    if idea_items is not None:
        L += ["## Ideen-Board", "", f"{len(idea_items)} offene Tickets. "
              "[:octicons-arrow-right-24: Zum Board](ideen.md)", ""]
        for it in sorted(idea_items, key=lambda x: x["updatedAt"], reverse=True)[:5]:
            L.append(f'- [{it["title"]}]({it["url"]})')
        L.append("")

    (DOCS / "index.md").write_text("\n".join(L), encoding="utf-8")


def write_sessions_page(sess):
    L = ["# Sessions", "", "| Session | Status | Spieldatum |", "|---|---|---|"]
    for s in sess:
        L.append(f'| [{s["title"]}]({s["rel"]}) | {badge(s["life"])} | {s["datum"]} |')
    (DOCS / "sessions-uebersicht.md").write_text("\n".join(L) + "\n", encoding="utf-8")


# ---------------------------------------------------------------- navigation

def nav_entry(p):
    t = title_of((DOCS / p).read_text(encoding="utf-8"), p)
    return {t: p}


def folder_nav(folder, overview=None):
    entries = []
    if overview:
        entries.append({"Übersicht": overview})
    idx = f"{folder}/index.md" if (DOCS / folder / "index.md").exists() else (
        f"{folder}/README.md" if (DOCS / folder / "README.md").exists() else None)
    if idx and not overview:
        entries.append({"Übersicht": idx})
    files = sorted(p.relative_to(DOCS).as_posix() for p in (DOCS / folder).glob("*.md")
                   if p.name not in ("index.md", "README.md"))
    entries += [nav_entry(p) for p in files]
    return entries


def build_nav(sess, used):
    def e(p):
        return nav_entry(p) if (DOCS / p).exists() else None

    nav = [{"Dashboard": "index.md"}]
    nav.append({"Planung": [x for x in [
        e("CURRENT_WORK.md"), e("01-Kampagnen-Masterplan.md"), {"Ideen-Board": "ideen.md"},
        # only sessions that are not committed yet carry their status in the menu
        {"Sessions": [{"Übersicht": "sessions-uebersicht.md"}] +
            [{s["title"] + ("" if s["life"] == "COMMITTED" else f' · {s["life"]}'): s["rel"]} for s in sess]},
        {"Handouts": [nav_entry(p.relative_to(DOCS).as_posix())
                      for p in sorted((DOCS / "sessions").glob("HANDOUT-*.md"))]},
    ] if x]})
    nav.append({"Kampagne": [x for x in [e("00-Kampagnenstatus.md"), e("02-Recap.md"),
                                         e("10-Projekt-VESTRIS-Dossier.md"), e("19-Folker-Lighttrapper-Backstory.md")] if x]})
    nav.append({"Gruppe": [nav_entry(p.name) for p in active_sc(DOCS)]})
    nav.append({"Encounter": folder_nav("encounter")})
    welt = []
    for folder, overview in [("npcs", "20-NPCs.md"), ("fraktionen", "21-Fraktionen.md"), ("orte", "22-Orte.md"),
                             ("religion", "23-Religion.md"), ("geschichte", "24-Geschichte.md"),
                             ("artefakte", "25-Artefakte.md")]:
        if (DOCS / folder).exists():
            welt.append({FOLDER_TITLES[folder]: folder_nav(folder, overview if (DOCS / overview).exists() else None)})
    nav.append({"Welt": welt})
    nav.append({"Namen": folder_nav("namen", "26-Namen.md")})
    if e("27-Sprechweisen.md"):
        nav.append({"Sprechweisen": "27-Sprechweisen.md"})
    nav.append({"Workflow": [x for x in [e("CAMPAIGN_WORKFLOW.md"), e("CAMPAIGN_MEMORY.md"), e("Repo-README.md")] if x]})

    # everything not placed yet goes under "Weitere"
    def collect(n, acc):
        if isinstance(n, dict):
            for v in n.values():
                collect(v, acc)
        elif isinstance(n, list):
            for v in n:
                collect(v, acc)
        else:
            acc.add(n)
    placed = set()
    collect(nav, placed)
    generated_indexes = {f"{f}/index.md" for f in FOLDER_TITLES}
    rest = sorted(p for p in used if p not in placed and p not in HIDDEN_SC and p not in generated_indexes)
    if rest:
        nav.append({"Weitere": [nav_entry(p) for p in rest]})
    return nav


def write_config(nav):
    tmpl = (DM / "mkdocs.base.yml").read_text(encoding="utf-8")
    # Cache busting: each own asset gets ?v=<content hash>, so browsers fetch it again after a change
    for f in sorted((DM / "assets").glob("*.*")):
        digest = hashlib.sha1(f.read_bytes()).hexdigest()[:10]
        tmpl = tmpl.replace(f"dm-assets/{f.name}\n", f"dm-assets/{f.name}?v={digest}\n")
    # JSON is valid YAML: the nav goes in as one flow sequence.
    (BUILD / "mkdocs.yml").write_text(tmpl + "\nnav: " + json.dumps(nav, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    pages = copy_sources()
    write_folder_indexes(pages)
    sess = sessions(pages)
    items = ideas()
    write_ideas(items)
    write_sessions_page(sess)
    write_dashboard(sess, items)
    pages += ["index.md", "ideen.md", "sessions-uebersicht.md"]
    write_config(build_nav(sess, pages))
    print(f"{len(pages)} Seiten, {len(sess)} Sessions, Ideen: {'–' if items is None else len(items)}")


if __name__ == "__main__":
    main()
