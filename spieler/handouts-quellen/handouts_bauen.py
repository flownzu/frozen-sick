"""Zeichnet die Schriftstück-Handouts der Spieler-Chronik als Bilder.

Aufruf aus spieler/:  python handouts-quellen/handouts_bauen.py
Ausgabe: docs/assets/handouts/<name>.webp (ohne Metadaten). Quellen: HERKUNFT.txt.
Der Wortlaut steht hier im Skript; er muss Spielerwissen sein.
"""

import math
import pathlib
import random

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

HIER = pathlib.Path(__file__).resolve().parent
ZIEL = HIER.parent / "docs" / "assets" / "handouts"
SCHRIFT = HIER / "schriften"
PAPIER = HIER / "papier"


def schrift(name, groesse):
    return ImageFont.truetype(str(SCHRIFT / name), groesse)


def papier(name, breite, hoehe, drehen=False):
    im = Image.open(PAPIER / name).convert("RGB")
    if drehen:
        im = im.rotate(90, expand=True)
    # auf Zielformat zuschneiden, dann skalieren
    zv = breite / hoehe
    w, h = im.size
    if w / h > zv:
        nw = int(h * zv)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / zv)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    return im.resize((breite, hoehe), Image.LANCZOS)


def tinte(grund, ebene, farbe, deckkraft=0.92, verlauf=0.5, koernig=True, seed=0, druck_min=150):
    """Legt eine Schrift-Maske (L) als Tinte auf das Papier: leicht verlaufen, ungleichmäßiger
    Druck (grobes Rauschen) und Körnung des Papiers (feines Rauschen), multipliziert."""
    maske = ebene.filter(ImageFilter.GaussianBlur(verlauf))
    if koernig:
        rnd = random.Random(seed)
        druck = rauschen(rnd, grund.size, 70).point(lambda v: druck_min + v * (255 - druck_min) // 255)
        korn = rauschen(rnd, grund.size, 3).point(lambda v: 185 + v * 70 // 255)
        maske = ImageChops.multiply(ImageChops.multiply(maske, druck), korn)
    maske = maske.point(lambda v: int(v * deckkraft))
    farbig = Image.new("RGB", grund.size, farbe)
    multipliziert = ImageChops.multiply(grund, farbig)
    return Image.composite(multipliziert, grund, maske)


def zeile(ebene, xy, text, font, winkel=0.0, fuellung=255):
    """Schreibt eine Zeile, leicht gedreht, in eine L-Maske."""
    l, t, r, b = font.getbbox(text)
    tmp = Image.new("L", (r + 40, b + 40), 0)
    ImageDraw.Draw(tmp).text((20, 20), text, font=font, fill=fuellung)
    if winkel:
        tmp = tmp.rotate(winkel, resample=Image.BICUBIC, expand=True)
    ebene.paste(fuellung, xy, tmp)
    return tmp.size


def handschrift(ebene, xy, text, font, rnd, buchstaben=True, drehung=3.0, huepfen=3.0, groesse=0.06, drift=4.0, schraeg=0.0):
    """Schreibt eine Zeile wie von Hand: die Grundlinie wandert, Wörter (oder einzelne
    Buchstaben) sind etwas gedreht, versetzt und unterschiedlich groß.
    buchstaben=False für Schreibschrift, damit die Verbindungen erhalten bleiben."""
    x, y = xy
    basis = 0.0
    for wort in text.split(" "):
        teile = list(wort) if buchstaben else [wort]
        wdreh = rnd.uniform(-drehung, drehung) * (0.4 if buchstaben else 1) + schraeg
        basis += rnd.uniform(-drift, drift) * 0.5
        basis = max(-drift * 2, min(drift * 2, basis))
        for i, teil in enumerate(teile):
            s = 1 + rnd.uniform(-groesse, groesse)
            f = font.font_variant(size=max(8, int(font.size * s)))
            l, t, r, b = f.getbbox(teil)
            tmp = Image.new("L", (r + 30, int(f.size * 1.8) + 30), 0)
            ImageDraw.Draw(tmp).text((15, 15), teil, font=f, fill=255)
            winkel = wdreh + (rnd.uniform(-drehung, drehung) if buchstaben else 0)
            tmp = tmp.rotate(winkel, resample=Image.BICUBIC, expand=True)
            dy = basis + rnd.uniform(-huepfen, huepfen) - (f.size - font.size) * 0.8
            ebene.paste(255, (int(x) - 15, int(y + dy) - 15), tmp)
            if buchstaben:
                vor = wort[: i + 1]
                x += (f.getlength(vor) - f.getlength(vor[:-1])) * 1.02 + rnd.uniform(-0.5, 1.0)
            else:
                x += f.getlength(teil)
        x += font.getlength(" ") * (rnd.uniform(0.85, 1.3) if buchstaben else rnd.uniform(1.25, 1.6))
    return x


def flecken(grund, rnd, anzahl, farbe, staerke):
    """Unregelmäßige Wasser- oder Rußflecken."""
    m = Image.new("L", grund.size, 0)
    d = ImageDraw.Draw(m)
    w, h = grund.size
    for _ in range(anzahl):
        x, y, r = rnd.randint(0, w), rnd.randint(0, h), rnd.randint(w // 14, w // 5)
        d.ellipse((x - r, y - r, x + r, y + r), fill=rnd.randint(20, 60))
    m = m.filter(ImageFilter.GaussianBlur(w / 25)).point(lambda v: int(min(255, v * staerke)))
    return Image.composite(ImageChops.multiply(grund, Image.new("RGB", grund.size, farbe)), grund, m)


def rauschen(rnd, groesse, koernung):
    """Weiches Zufallsrauschen (L), z. B. für ungleichmäßige Brandränder."""
    w, h = groesse
    klein = Image.new("L", (max(2, w // koernung), max(2, h // koernung)))
    klein.putdata([rnd.randint(0, 255) for _ in range(klein.width * klein.height)])
    return klein.resize(groesse, Image.BICUBIC).filter(ImageFilter.GaussianBlur(koernung / 3))


def ausfransen(punkte, rnd, schritte, zitter):
    """Verbindet Eckpunkte mit vielen kleinen, zufällig versetzten Zwischenpunkten."""
    aus = []
    for (x1, y1), (x2, y2) in zip(punkte, punkte[1:] + punkte[:1]):
        for i in range(schritte):
            t = i / schritte
            aus.append((x1 + (x2 - x1) * t + rnd.uniform(-zitter, zitter), y1 + (y2 - y1) * t + rnd.uniform(-zitter, zitter)))
    return aus


def speichern(im, name):
    ZIEL.mkdir(parents=True, exist_ok=True)
    pfad = ZIEL / f"{name}.webp"
    im.save(pfad, "WEBP", quality=86, method=6)
    print(pfad.relative_to(HIER.parent), im.size)


# ── Das Fragment aus Graukiel ─────────────────────────────────────────────
# Kalte, gleichmäßige Blockschrift eines Spähers. Ränder verbrannt.

def fragment():
    rnd = random.Random(4)
    W, H = 1200, 900
    grund = papier("braun.jpg", W, H)
    grund = flecken(grund, rnd, 10, (150, 110, 70), 2.2)

    font = schrift("ArchitectsDaughter.ttf", 46)
    text = Image.new("L", (W, H), 0)
    lesbar = ["…UNG DER LAGE IST GRAUKIEL", "ALS ORT FÜR EINE ANWENDUNG", "GEEIGNET. …"]
    y = 300
    for i, z in enumerate(lesbar):
        handschrift(text, (215, y), z, font, rnd, buchstaben=True, drehung=1.2, huepfen=1.2, groesse=0.025, drift=1.5)
        y += 88
    grund = tinte(grund, text, (40, 38, 42), 0.9, 0.7)

    # Umriss des Fragments mit verkohlter Kante
    ecken = [(170, 230), (420, 190), (700, 215), (1010, 200), (1080, 330), (1040, 520), (1065, 610), (780, 650), (520, 630), (230, 665), (120, 520), (150, 380)]
    umriss = ausfransen(ecken, rnd, 30, 22)
    maske = Image.new("L", (W, H), 0)
    ImageDraw.Draw(maske).polygon(umriss, fill=255)
    # Abstand zum Rand, mit Rauschen verbogen, damit der Brand unterschiedlich tief frisst
    abstand = maske.filter(ImageFilter.GaussianBlur(38))
    abstand = ImageChops.subtract(abstand, rauschen(rnd, (W, H), 30).point(lambda v: v // 3))
    # Papier außen weg, dann ein schmaler schwarzer Saum, dann Braunfärbung nach innen
    alpha = abstand.point(lambda v: 255 if v > 95 else 0).filter(ImageFilter.GaussianBlur(1.2))
    kohle = abstand.point(lambda v: 255 if v < 112 else int(max(0, (150 - v) * 6.7)))
    braun = abstand.point(lambda v: int(max(0, min(255, (215 - v) * 2.4))))
    grund = Image.composite(ImageChops.multiply(grund, Image.new("RGB", (W, H), (120, 70, 30))), grund, braun)
    grund = Image.composite(Image.new("RGB", (W, H), (18, 11, 6)), grund, kohle)
    aus = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    aus.paste(grund, (0, 0), alpha)
    aus = aus.rotate(-3, resample=Image.BICUBIC)
    speichern(aus.crop(aus.getbbox()), "graukiel-fragment")


# ── Esseks Briefentwurf ───────────────────────────────────────────────────
# Elegante Federschrift. Nur der eine Satz, ohne Unterschrift.

def entwurf():
    rnd = random.Random(17)
    W, H = 1100, 1450
    grund = papier("hell.jpg", W, H, drehen=True)
    grund = flecken(grund, rnd, 4, (225, 205, 170), 1.2)
    text = Image.new("L", (W, H), 0)
    y = 300
    for z in ("Majestät, ich hole zurück,", "was Euch genommen wurde.", "Urteilt danach über mich."):
        handschrift(text, (130, y), z, schrift("MrsSaintDelafield.ttf", 92), rnd, buchstaben=False, drehung=1.0, huepfen=2.5, groesse=0.03, drift=3)
        y += 132
    grund = tinte(grund, text, (22, 16, 44), 1.0, 0.6, seed=11, druck_min=185)
    speichern(grund, "esseks-briefentwurf")


# ── Ryxxars Zettel ────────────────────────────────────────────────────────
# Gekritzelte, schnelle Schrift. Halb verbrannt, mit Mending wieder zusammengefügt:
# das Papier ist ganz, die Brandspuren sind als Verfärbung geblieben.

def zettel():
    rnd = random.Random(23)
    W, H = 1200, 950
    grund = papier("braun.jpg", W, H)
    # Kästchen wie in einem Messbuch
    raster = Image.new("L", (W, H), 0)
    dr = ImageDraw.Draw(raster)
    for x in range(0, W, 38):
        dr.line((x, 0, x, H), fill=55, width=1)
    for y in range(0, H, 38):
        dr.line((0, y, W, y), fill=55, width=1)
    grund = tinte(grund, raster, (90, 100, 120), 0.5, 0.3, koernig=False)

    f = schrift("NothingYouCouldDo.ttf", 50)
    fk = schrift("NothingYouCouldDo.ttf", 44)
    text = Image.new("L", (W, H), 0)
    handschrift(text, (90, 70), "Messreihe Ph. III  (Gewölbe)", f, rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5, schraeg=1.2)
    tab = [("Nord", "4,7", "4,6"), ("Mitte", "5,2", "5,1"), ("Seitengang", "3,9", "– ?")]
    y = 190
    for a, b, c in tab:
        handschrift(text, (120, y), a, fk, rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5)
        handschrift(text, (470, y + rnd.randint(-6, 6)), b, fk, rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5)
        handschrift(text, (680, y + rnd.randint(-6, 6)), c, fk, rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5)
        y += 78
    handschrift(text, (90, 455), "Bauteile umgebaut, Halterungen leer.", fk, rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5, schraeg=-1.5)
    handschrift(text, (90, 535), "Jemand war vor mir hier + hat aufgeräumt!", fk, rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5, schraeg=-0.8)
    d = ImageDraw.Draw(text)
    d.line((430, 175, 430, 420), fill=230, width=3)  # Tabellenstrich
    for yy in (215, 293):  # Häkchen hinter den passenden Werten
        d.line([(800, yy + 18), (812, yy + 32), (842, yy - 4)], fill=230, width=4, joint="curve")
    grund = tinte(grund, text, (45, 40, 45), 0.88, 0.6)

    rot = Image.new("L", (W, H), 0)
    handschrift(rot, (110, 680), "Mit T. abgleichen, bevor das", schrift("NothingYouCouldDo.ttf", 54), rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5, schraeg=1.8)
    handschrift(rot, (150, 760), "in den Bericht geht!", schrift("NothingYouCouldDo.ttf", 54), rnd, buchstaben=True, drehung=4, huepfen=3, groesse=0.06, drift=5, schraeg=1.8)
    dr = ImageDraw.Draw(rot)
    pts = [(150 + i * 14, 862 + 7 * math.sin(i / 1.6) - i * 0.5) for i in range(42)]
    dr.line(pts, fill=255, width=4)
    grund = tinte(grund, rot, (150, 35, 30), 0.95, 0.5, seed=7)

    # alte Brandspur rechts unten, vom Mending verschlossen: nur noch Verfärbung und feine Nähte
    brand = Image.new("L", (W, H), 0)
    bd = ImageDraw.Draw(brand)
    bd.polygon(ausfransen([(1200, 380), (930, 560), (800, 950), (1200, 950)], rnd, 30, 25), fill=255)
    brand = ImageChops.multiply(brand.filter(ImageFilter.GaussianBlur(30)), rauschen(rnd, (W, H), 40).point(lambda v: 120 + v // 2))
    brand = brand.point(lambda v: int(v * 0.75))
    grund = Image.composite(ImageChops.multiply(grund, Image.new("RGB", (W, H), (150, 95, 50))), grund, brand)
    naht = Image.new("L", (W, H), 0)
    nd = ImageDraw.Draw(naht)
    for a, b in (((1200, 330), (870, 590)), ((870, 590), (760, 950)), ((0, 610), (520, 640))):
        punkte = ausfransen([a, b], rnd, 40, 5)[:40]
        nd.line(punkte, fill=255, width=2)
    hell = Image.new("RGB", (W, H), (245, 235, 205))
    grund = Image.composite(hell, grund, naht.filter(ImageFilter.GaussianBlur(1.2)).point(lambda v: int(v * 0.7)))
    speichern(grund.rotate(1.2, resample=Image.BICUBIC, fillcolor=(0, 0, 0)).crop((12, 12, W - 12, H - 12)), "ryxxars-zettel")


if __name__ == "__main__":
    fragment()
    entwurf()
    zettel()
