# Ergänzt in den Solbera-Schriften (CFF/OTF) fehlende Zeichen aus vorhandenen Glyphen
# und speichert sie als WOFF:  Ä Ö Ü ä ö ü (Buchstabe + zwei Punkte), ß (s s),
# – (gestreckter Bindestrich), · (hochgesetzter Punkt). Nur was fehlt, wird gebaut.
# Aufruf: python schriften_ergaenzen.py quelle.otf ziel.woff
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen

src, dst = sys.argv[1], sys.argv[2]
f = TTFont(src)
gs = f.getGlyphSet()
cmap = dict(f.getBestCmap())
cff = f['CFF '].cff
top = cff.topDictIndex[0]
cs = top.CharStrings
upm = f['head'].unitsPerEm


def bounds(n):
    p = BoundsPen(gs)
    gs[n].draw(p)
    return p.bounds


neu, codes = {}, {}


def baue(name, uni, breite, teile):
    if uni in cmap:
        return
    pen = T2CharStringPen(breite, gs)
    for g, t in teile:
        gs[g].draw(TransformPen(pen, t))
    neu[name] = (pen.getCharString(private=top.Private, globalSubrs=cff.GlobalSubrs), int(breite))
    codes[uni] = name


punkt = cmap[ord('.')]
pb = bounds(punkt)
pw = pb[2] - pb[0]
for basis, uni, name in [('A', 0xC4, 'Adieresis'), ('O', 0xD6, 'Odieresis'), ('U', 0xDC, 'Udieresis'),
                         ('a', 0xE4, 'adieresis'), ('o', 0xF6, 'odieresis'), ('u', 0xFC, 'udieresis')]:
    b = cmap[ord(basis)]
    x0, y0, x1, y1 = bounds(b)
    s = 0.85 if basis.isupper() else 0.75
    d = pw * s
    abstand = (x1 - x0) * 0.30
    cx = (x0 + x1) / 2
    y = y1 + upm * 0.034 - pb[1] * s
    teile = [(b, (1, 0, 0, 1, 0, 0))]
    for xm in (cx - abstand / 2 - d / 2, cx + abstand / 2 - d / 2):
        teile.append((punkt, (s, 0, 0, s, xm - pb[0] * s, y)))
    baue(name, uni, gs[b].width, teile)

sg = cmap[ord('s')]
sw = gs[sg].width
baue('germandbls', 0xDF, 2 * sw, [(sg, (1, 0, 0, 1, 0, 0)), (sg, (1, 0, 0, 1, sw, 0))])

hy = cmap[ord('-')]
hb = bounds(hy)
baue('endash', 0x2013, gs[hy].width * 1.5, [(hy, (1.6, 0, 0, 1, -hb[0] * 0.6 + upm * 0.01, 0))])

hoehe = bounds(cmap[ord('x')])[3] if ord('x') in cmap else upm * 0.5
# mittig in die Dickte setzen, sonst klebt der Punkt am Wort davor
baue('periodcentered', 0xB7, gs[punkt].width, [(punkt, (1, 0, 0, 1, gs[punkt].width / 2 - (pb[0] + pb[2]) / 2, hoehe / 2 - (pb[1] + pb[3]) / 2))])

order = f.getGlyphOrder() + list(neu)
for n, (c, w) in neu.items():
    cs.charStrings[n] = len(cs.charStringsIndex)
    cs.charStringsIndex.append(c)
    f['hmtx'].metrics[n] = (w, 0)
f.setGlyphOrder(order)
top.charset = order
for t in f['cmap'].tables:
    if t.isUnicode():
        t.cmap.update(codes)
f['maxp'].numGlyphs = len(order)
f.flavor = 'woff'
f.save(dst)
print(dst.rsplit('/', 1)[-1], 'ergänzt:', ' '.join(chr(u) for u in codes) or '–')
