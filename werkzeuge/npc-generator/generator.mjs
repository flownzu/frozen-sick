// NPC-Generator: würfelt zusammenpassende Figuren aus tabellen.mjs und daten.json.
// Jedes Feld hat einen eigenen Zufall aus Seed + Feldname. Deshalb lässt sich ein
// einzelnes Feld neu würfeln, ohne dass sich der Rest der Figur ändert.
import { readFileSync } from 'node:fs'
import * as T from './tabellen.mjs'

const D = JSON.parse(readFileSync(new URL('./daten.json', import.meta.url), 'utf8'))
export const FELDER = ['name', 'aussehen', 'kleidung', 'auftritt', 'wesen', 'herkunft', 'glaube', 'kontakte', 'anliegen', 'geheimnis', 'stimme']
export const ALTER = ['jung', 'mittel', 'alt']

// --- Zufall
function rng(text) {
  let h = 1779033703 ^ text.length
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = (h + 0x6d2b79f5) | 0
    let t = Math.imul(h ^ (h >>> 15), 1 | h)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
class Zufall {
  constructor(text) { this.r = rng(text); this.r(); this.r() }
  zahl(a, b) { return a + Math.floor(this.r() * (b - a + 1)) }
  chance(p) { return this.r() < p }
  aus(liste) { return liste[Math.floor(this.r() * liste.length)] }
  gewichtet(paare) {
    const summe = paare.reduce((s, [, g]) => s + g, 0)
    let x = this.r() * summe
    for (const [w, g] of paare) if ((x -= g) < 0) return w
    return paare.at(-1)[0]
  }
}
export const neuerSeed = () => Math.random().toString(36).slice(2, 8).padEnd(6, '0')

// --- Text
const PRON = { m: { er: 'er', ihn: 'ihn', ihm: 'ihm', sein: 'sein' }, w: { er: 'sie', ihn: 'sie', ihm: 'ihr', sein: 'ihr' } }
const gross = (s) => s.charAt(0).toUpperCase() + s.slice(1)
function text(s, g, kontakt = '') {
  return s
    .replace(/\{K\}/g, kontakt)
    .replace(/\{(er|ihn|ihm|sein)\}/g, (_, k) => PRON[g][k])
    .replace(/\{(Er|Ihn|Ihm|Sein)\}/g, (_, k) => gross(PRON[g][k.toLowerCase()]))
    .replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, w) => (g === 'm' ? m : w))
}
const norm = (s) => String(s ?? '').trim().toLowerCase()

// --- Eingaben auflösen
function region(ort) {
  const o = norm(ort)
  if (!o) return 'kueste'
  if (T.REGIONEN[o]) return o
  for (const [id, r] of Object.entries(T.REGIONEN)) if (norm(r.name) === o || r.orte.includes(o)) return id
  // „Fischmarkt in Nicodranas“: längster enthaltener Ortsname gewinnt
  const treffer = Object.entries(T.REGIONEN).flatMap(([id, r]) => r.orte.filter((x) => o.includes(x)).map((x) => [id, x.length]))
  if (treffer.length) return treffer.sort((a, b) => b[1] - a[1])[0][0]
  throw new Error(`Ort „${ort}“ ist keiner Region zugeordnet. Nimm einen Ort aus der Region oder eine von: ${Object.keys(T.REGIONEN).join(', ')}`)
}
function volkId(volk) {
  const v = norm(volk)
  if (T.VOELKER[v]) return v
  if (T.VOLK_ALIAS[v]) return T.VOLK_ALIAS[v]
  const t = Object.entries(T.VOELKER).find(([, x]) => norm(x.m) === v || norm(x.w) === v)
  if (t) return t[0]
  throw new Error(`Volk „${volk}“ kenne ich nicht. Möglich: ${Object.keys(T.VOELKER).join(', ')}`)
}
function berufAus(beruf) {
  const b = norm(beruf)
  const gleich = T.BERUFE.find((x) => [x.id, norm(x.m), norm(x.w)].includes(b))
  if (gleich) return gleich
  if (b.length < 4) return null
  return T.BERUFE.find((x) => norm(x.m).includes(b) || norm(x.w).includes(b)) ?? T.BERUFE.find((x) => b.includes(norm(x.m)) || b.includes(norm(x.w))) ?? null
}
function pruefe(wert, erlaubt, was) {
  if (wert && !erlaubt.includes(norm(wert))) throw new Error(`${was} „${wert}“ gibt es nicht. Möglich: ${erlaubt.join(', ')}`)
  return wert ? norm(wert) : undefined
}

// --- Namen
function name(z, volk, g, reg, stand, familie) {
  const N = D.namen
  const W = g === 'm' ? 'männlich' : 'weiblich'
  const vn = (liste) => z.aus(liste)
  const mensch = () => {
    const wo = T.REGIONEN[reg].menschen
    if (wo === 'kueste') return [vn(N['Menagerie-Coast'].Vornamen[W]), familie ?? z.aus(N['Menagerie-Coast'].Familiennamen['Handelshäuser'])]
    if (wo === 'norden') return [vn(N['Greying-Wildlands'].Vornamen[W]), familie ?? z.aus(N['Greying-Wildlands'].Familiennamen.Namen)]
    if (wo === 'marquet') {
      const ab = N.Marquet['Familien und Herkunft']
      return [vn(N.Marquet.Vornamen[W]), familie ?? z.aus([...ab['Händlerfamilien (nach Ware)'], ...ab.Abstammung.filter((a) => a.startsWith(g === 'm' ? 'ibn' : 'bint'))])]
    }
    const e = N['Dwendalian-Empire']
    return [vn(e.Vornamen[W]), familie ?? z.aus(stand === 'adel' ? e.Familiennamen.Adel : e.Familiennamen['Bürger'])]
  }
  const H = N['Halblinge-und-Gnome']
  switch (volk) {
    case 'mensch': return mensch()
    case 'halbelf': { const [v, f] = mensch(); return [z.chance(0.35) ? vn(N.Elfen.Vornamen[W]) : v, f] }
    case 'elf': return [vn(N.Elfen.Vornamen[W]), familie ?? z.aus(z.chance(0.6) ? N.Elfen['Häuser'].Elfisch : N.Elfen['Häuser']['Übersetzt'])]
    case 'drow': {
      if (reg === 'dynastie') return [vn(N['Kryn-Drow'].Vornamen[W]), familie ?? z.aus(N['Kryn-Drow']['Häuser']['Den …'])]
      const a = N['Kryn-Drow']['Drow außerhalb der Dynasty']
      return [vn(a[W]), familie ?? z.aus(a['Häuser'])]
    }
    case 'zwerg': return [vn(N.Zwerge.Vornamen[W]), familie ?? z.aus(N.Zwerge.Familiennamen.Namen)]
    case 'halbling': return [vn(H.Halblinge[W]), familie ?? z.aus(H.Halblinge.Familiennamen)]
    case 'gnom': return [vn(H.Gnome[`Rufnamen ${W}`]), familie ?? z.aus(H.Gnome.Familiennamen)]
    case 'orkisch': return [vn(N.Orks.Vornamen[W]), familie ?? z.aus(N.Orks.Clans.Clannamen)]
    case 'halbork': return z.chance(0.5) ? [vn(N.Orks.Vornamen[W]), familie ?? mensch()[1]] : mensch()
    case 'tiefling': {
      if (z.chance(0.3)) return [z.aus(N.Tieflinge.Tugendnamen.englisch), familie ?? '']
      return [vn(N.Tieflinge['Infernalische Namen'][W]), familie ?? (z.chance(0.5) ? mensch()[1] : '')]
    }
    case 'goliath': return [z.aus(N.Riesenvoelker.Goliaths.Vornamen), familie ?? z.aus(N.Riesenvoelker.Goliaths.Klane), z.aus(N.Riesenvoelker.Goliaths.Beinamen)]
    case 'firbolg': return [z.aus(N.Riesenvoelker.Firbolgs.Namen), '']
    case 'goblin': return [z.aus(N.Goblinoide.Goblins.Namen), '']
    case 'hobgoblin': return [vn(N.Goblinoide.Hobgoblins[W]), '']
    case 'bugbear': return [z.aus(N.Goblinoide.Bugbears.Namen), '']
    case 'tabaxi': { const [, voll, kurz] = z.aus(N.Tabaxi.Namen['Voller Name (Kurzform)']).match(/^(.+?) \((.+)\)$/); return [voll, '', kurz] }
    case 'drachenbluetig': return [vn(N.Drachenbluetige.Vornamen[W]), familie ?? z.aus(N.Drachenbluetige.Clannamen[reg === 'dynastie' || reg === 'blightshore' ? 'Draconic' : 'Common'])]
    case 'echsenmensch': return [z.aus(N.Echsenvoelker.Echsenmenschen.Namen), '', z.aus(N.Echsenvoelker.Echsenmenschen.Tatnamen)]
    case 'kobold': return [z.aus(N.Echsenvoelker.Kobolde.Namen), '']
    case 'aarakocra': return [z.aus(N.Vogelvoelker.Aarakocra.Rufnamen), '']
    case 'kenku': return [z.aus(N.Vogelvoelker.Kenku['Geräuschnamen']), '']
  }
}
const voll = ([v, f, b]) => [v, f].filter(Boolean).join(' ') + (b ? ` („${b}“)` : '')

// --- Aussehen
function aussehen(z, volk, g, alter, reg, gruppe) {
  const v = T.VOELKER[volk]
  const heimat = T.REGIONEN[reg].menschen
  const teile = [z.aus(T.STATUR[v.statur ?? 'normal'])]
  if (v.huelle === 'haut') {
    teile.push(z.aus(v.haut ?? T.HAUT[heimat]))
    if (volk !== 'goblin' || z.chance(0.5)) {
      const farbe = alter === 'alt' && volk !== 'drow' ? z.aus(T.HAARFARBEN_ALT) : z.aus(v.haare ?? T.HAARFARBEN[heimat])
      let frisur = z.aus(T.FRISUR[g])
      if (alter === 'jung') while (frisur.includes('licht')) frisur = z.aus(T.FRISUR[g])
      teile.push(`${farbe} Haare, ${frisur}`)
    }
    teile.push(`${z.aus(v.augen ?? T.AUGEN)} Augen`)
    if (v.bart && g === 'm') teile.push(z.aus(volk === 'zwerg' ? T.BART_ZWERG : T.BART))
  } else {
    teile.push(z.aus(v.huellen))
  }
  if (v.extra) teile.push(z.aus(v.extra))
  const passt = T.MERKMALE.filter((m) => (!m.haut || v.huelle === 'haut') && (!m.alt || alter !== 'jung') && (!m.g || m.g.includes(gruppe)))
  // Doppeltes vermeiden (zweimal Nase, zweimal Augen, zweimal Sommersprossen)
  const frei = passt.filter((m) => !['Nase', 'Sommersprossen', 'Ohr', 'Haltung'].some((w) => m.t.includes(w) && teile.some((t) => t.includes(w) || (w === 'Haltung' && t.includes('gebeugt')))))
  return { beschreibung: teile.join(', '), merkmal: z.aus(frei).t }
}

// --- Stimme
function stimme(z, beruf, neigung, wunsch, meiden) {
  const g = T.STIMME_GRUPPE[beruf.gruppe] ?? {}
  const w = T.STIMME_WESEN[neigung] ?? {}
  // „knapp“ und „sachlich“ dürfen am häufigsten vorkommen, „trocken“ selten (27-Sprechweisen.md)
  const grund = { knapp: 2, sachlich: 2, trocken: 0.4 }
  let wahl = D.grundarten.filter((a) => !meiden.has(a.name))
  if (!wahl.length) wahl = D.grundarten
  const art = wunsch ? D.grundarten.find((a) => a.name === wunsch) : z.gewichtet(wahl.map((a) => [a, neigung === 'leise' && ['plaudernd', 'großspurig', 'aufbrausend'].includes(a.name) ? 0 : (grund[a.name] ?? 1) + (g[a.name] ?? 0) + (w[a.name] ?? 0)]))
  const stand = D.staende[T.STAND[beruf.stand]]
  return { grundart: art.name, art: art.art, beispiel: art.beispiel, anrede: stand.anrede, sprache: stand.sprache, eigenheit: z.chance(0.35) ? z.aus(D.eigenheiten) : null }
}

// --- Eine Figur
function figur(opt, seed, meiden) {
  const z = (feld) => new Zufall(`${seed}|${feld}|${opt.neu?.[feld] ?? 0}`)
  const reg = region(opt.ort)
  const R = T.REGIONEN[reg]
  const basis = z('basis')
  // Reihenfolge der Würfe ist fest, damit Vorgaben die übrigen Felder nicht verschieben
  const gewuerfelt = { volk: basis.gewichtet(Object.entries(R.voelker)), g: basis.chance(0.5) ? 'm' : 'w', alter: basis.gewichtet([['jung', 3], ['mittel', 5], ['alt', 2]]), jahre: basis.r() }
  const volk = opt.volk ? volkId(opt.volk) : gewuerfelt.volk
  const g = opt.geschlecht ? (norm(opt.geschlecht).startsWith('w') ? 'w' : 'm') : gewuerfelt.g
  const alter = opt.alter ?? gewuerfelt.alter
  const V = T.VOELKER[volk]
  const i = ALTER.indexOf(alter)
  const jahre = Math.floor(V.alter[i] + gewuerfelt.jahre * (V.alter[i + 1] - V.alter[i]))

  let beruf = opt.beruf ? berufAus(opt.beruf) : null
  let berufName
  if (opt.beruf && !beruf) {
    beruf = { gruppe: { gelehrt: 'gelehrt', wache: 'wache', adel: 'adel', unterwelt: 'unterwelt', }[opt.stand] ?? 'allgemein', stand: opt.stand ?? 'handwerk', geld: 2 }
    berufName = opt.beruf
  }
  if (!beruf) {
    const moeglich = T.BERUFE.filter((b) => (!b.regionen.length || b.regionen.includes(reg)) && (!opt.stand || b.stand === opt.stand) && !(alter === 'jung' && ['veteran', 'ratsmitglied', 'kapitaen'].includes(b.id)))
    beruf = z('beruf').gewichtet(moeglich.map((b) => [b, b.gewicht]))
  }
  // „Gerber in Nicodranas“: genauer Wunsch bleibt stehen, sonst die Form zum Geschlecht
  berufName ??= g === 'm' ? beruf.m : beruf.w
  const G = T.GRUPPEN[beruf.gruppe]

  const n = opt.name ? opt.name.trim().split(/\s+(.+)/).filter(Boolean) : name(z('name'), volk, g, reg, beruf.stand)
  const kurz = volk === 'tabaxi' && n[2] ? n[2] : n[0]

  const zw = z('wesen')
  const wesen = zw.aus(T.WESEN)
  const druck = zw.aus(wesen.t === 'schüchtern' ? T.DRUCK.filter((d) => d !== 'wird laut') : T.DRUCK)
  const schwaeche = zw.aus(T.SCHWAECHE.filter((s) => !(wesen.t === 'gewissenhaft' && /spät|schiebt/.test(s)) && !(wesen.t === 'pflichtbewusst' && /spät|schiebt/.test(s))))
  const wichtig = zw.aus(T.WICHTIG)

  // Kontakte: eine Person aus der Familie, zwei aus dem Berufsumfeld
  const zk = z('kontakte')
  const fam = zk.aus(T.FAMILIE[alter].filter((f) => !(g === 'm' && f === 'Ehemann') && !(g === 'w' && f === 'Ehefrau')))
  const famG = T.WEIBLICHE_VERWANDTE.includes(fam) ? 'w' : 'm'
  const namen = new Set([n[0]])
  const neuerName = (v, gg, familie, stand = 'handwerk') => {
    for (let k = 0; ; k++) {
      const x = name(zk, v, gg, reg, stand, familie)
      if (!namen.has(x[0]) || k > 20) { namen.add(x[0]); return x }
    }
  }
  const familienname = ['Cousin', 'Cousine', 'Tante', 'Onkel', 'Tochter', 'Enkel', 'Enkelin'].includes(fam) && zk.chance(0.4) ? undefined : n[1] || undefined
  const kontakte = [{ name: voll(neuerName(volk, famG, familienname, beruf.stand).slice(0, 2)), rolle: fam, verhaeltnis: text(zk.aus(T.FAMILIENLAGE), g), familie: true }]
  const rollen = [...G.kontakte]
  const verh = [...T.VERHAELTNIS]
  for (let k = 0; k < 2; k++) {
    const kg = zk.chance(0.5) ? 'm' : 'w'
    const [m, w] = rollen.splice(zk.zahl(0, rollen.length - 1), 1)[0].split('|')
    const kv = zk.chance(0.4) ? volk : zk.gewichtet(Object.entries(R.voelker))
    const V2 = T.VOELKER[kv]
    // Rollen mit nur einer Form („Marktfrau“) legen das Geschlecht fest
    const g2 = /frau$|magd$|Hebamme/.test(m) ? 'w' : kg
    kontakte.push({ name: voll(neuerName(kv, g2, undefined, /^Rival/.test(m) ? beruf.stand : 'handwerk').slice(0, 2)), rolle: g2 === 'm' ? m : w, volk: g2 === 'm' ? V2.m : V2.w, verhaeltnis: text(verh.splice(zk.zahl(0, verh.length - 1), 1)[0].t, g) })
  }

  const zg = z('geheimnis')
  const allgemein = T.GEHEIMNISSE.filter((x) => (!x.empire || reg === 'empire') && !x.nicht?.includes(beruf.stand)).map((x) => x.t)
  const roh = zg.chance(0.55) ? zg.aus(G.geheimnis) : zg.aus(allgemein)
  const geheimK = kontakte[zg.zahl(1, 2)].name
  const geheimnis = { text: text(roh, g, geheimK), weiss: roh.includes('{K}') ? null : zg.aus(T.MITWISSER) }

  const zgl = z('glaube')
  const gott = zgl.gewichtet(Object.entries(R.glaube))
  const fromm = beruf.gruppe === 'tempel' ? 'dient' : zgl.gewichtet([['fromm', 3], ['feiertags', 5], ['kaum', 2]])
  const glaube = { dient: `verehrt ${gott}, von Berufs wegen`, fromm: `verehrt ${gott} und meint es ernst`, feiertags: `verehrt ${gott}, vor allem an Feiertagen`, kaum: 'hat mit Göttern wenig am Hut' }[fromm]

  const za = z('auftritt')
  const geld = za.aus(T.GELD[beruf.geld])
  return {
    status: 'IDEA', seed, name: voll(n), rufname: kurz, volk: g === 'm' ? V.m : V.w, geschlecht: g === 'm' ? 'männlich' : 'weiblich', alter: jahre, altersstufe: alter,
    beruf: berufName, stand: T.STAND[beruf.stand], ort: opt.ort ?? R.name, region: R.name, geld,
    aussehen: { ...aussehen(z('aussehen'), volk, g, alter, reg, beruf.gruppe), kleidung: text(z('kleidung').aus(G.kleidung), g) },
    tut: text(za.aus(G.tut), g),
    wesen: { alltag: wesen.t, druck: text(druck, g), schwaeche: text(schwaeche, g), wichtig: text(wichtig, g) },
    herkunft: text(z('herkunft').aus((beruf.stand === 'adel' ? T.HERKUNFT_ADEL : T.HERKUNFT).filter((h) => alter !== 'jung' || !/früher|schon so lange/.test(h))), g), glaube, kontakte,
    anliegen: text(z('anliegen').aus(G.anliegen), g), geheimnis,
    stimme: stimme(z('stimme'), beruf, wesen.neigung, opt.grundart, meiden),
    ...(V.hinweis ? { hinweis: V.hinweis } : {}),
    _g: g,
  }
}

/** Würfelt eine oder mehrere Figuren. In einem Aufruf klingt jede anders. */
export function wuerfeln(eingabe = {}) {
  const opt = { ...eingabe }
  opt.stand = pruefe(opt.stand, Object.keys(T.STAND), 'Stand')
  opt.alter = pruefe(opt.alter, ALTER, 'Alter')
  opt.grundart = pruefe(opt.grundart, D.grundarten.map((a) => a.name), 'Grundart')
  if (opt.geschlecht && !/^[mw]/.test(norm(opt.geschlecht))) throw new Error('Geschlecht: „männlich“ oder „weiblich“')
  const neu = {}
  for (const [feld, wert] of Object.entries(opt.neu ?? {})) {
    if (!FELDER.includes(feld)) throw new Error(`Feld „${feld}“ gibt es nicht. Möglich: ${FELDER.join(', ')}`)
    neu[feld] = Number(wert) || 0
  }
  opt.neu = neu
  const anzahl = Math.min(8, Math.max(1, Number(opt.anzahl) || 1))
  const seed = norm(opt.seed) || neuerSeed()
  const meiden = new Set((opt.vermeide_grundarten ?? []).map((a) => pruefe(a, D.grundarten.map((x) => x.name), 'Grundart')))
  const figuren = []
  const vergeben = new Set()
  for (let i = 0; i < anzahl; i++) {
    let f
    // gleicher Rufname in einer Gruppe: mit verändertem Seed noch einmal
    for (let k = 0; k < 20; k++) {
      f = figur(opt, anzahl === 1 ? seed : `${seed}-${i + 1}${k ? `.${k}` : ''}`, meiden)
      if (!vergeben.has(f.rufname)) break
    }
    vergeben.add(f.rufname)
    meiden.add(f.stimme.grundart)
    figuren.push(f)
  }
  if (opt.gruppe && figuren.length > 1) {
    const z = new Zufall(`${seed}|gruppe`)
    const wahl = [...T.GRUPPENBEZIEHUNG]
    figuren.forEach((a, i) => {
      if (i === figuren.length - 1 && figuren.length === 2) return
      const b = figuren[(i + 1) % figuren.length]
      const [hin, her] = wahl.splice(z.zahl(0, wahl.length - 1), 1)[0]
      ;(a.gruppe ??= []).push(text(hin, a._g, b.rufname))
      ;(b.gruppe ??= []).push(text(her, b._g, a.rufname))
    })
  }
  for (const f of figuren) delete f._g
  return { seed, eingabe: { ...eingabe, seed }, figuren }
}

export function alsText({ eingabe, figuren }) {
  const bloecke = figuren.map((f) => [
    `## ${f.name}`,
    `${f.volk}, ${f.alter} Jahre (${f.altersstufe}), ${f.beruf} · ${f.ort} · ${f.geld}`,
    '',
    `- **Aussehen:** ${gross(f.aussehen.beschreibung)}. Kleidung: ${f.aussehen.kleidung}. Auffällig: ${f.aussehen.merkmal}.`,
    `- **Gerade:** ${f.tut}`,
    `- **Anliegen:** ${f.anliegen}`,
    `- **Wesen:** ${f.wesen.alltag}; unter Druck: ${f.wesen.druck}; Schwäche: ${f.wesen.schwaeche}; wichtig: ${f.wesen.wichtig}`,
    `- **Stimme:** ${f.stimme.grundart} (${f.stimme.art}) · Anrede: ${f.stimme.anrede} · ${f.stimme.sprache}${f.stimme.eigenheit ? ` · Eigenheit: ${f.stimme.eigenheit}` : ''}`,
    `- **Herkunft:** ${f.herkunft}`,
    `- **Glaube:** ${f.glaube}`,
    '- **Kontakte:**',
    ...f.kontakte.map((k) => `  - ${k.name}, ${k.rolle}${k.volk ? ` (${k.volk})` : ''} – ${k.verhaeltnis}`),
    ...(f.gruppe ? [`- **In der Gruppe:** ${f.gruppe.join('; ')}`] : []),
    `- **Geheimnis (DM):** ${f.geheimnis.text}${f.geheimnis.weiss ? `. Davon weiß: ${f.geheimnis.weiss}` : ''}`,
    ...(f.hinweis ? [`- **Hinweis:** ${f.hinweis}`] : []),
  ].join('\n'))
  return `${bloecke.join('\n\n')}\n\n---\nStatus: IDEA, kein Kanon. Noch einmal genau so: ${JSON.stringify(eingabe)}`
}

export function optionen() {
  return {
    regionen: Object.fromEntries(Object.entries(T.REGIONEN).map(([id, r]) => [id, { name: r.name, orte: r.orte }])),
    voelker: Object.keys(T.VOELKER), berufe: T.BERUFE.map((b) => b.m), stand: Object.keys(T.STAND), alter: ALTER,
    grundarten: D.grundarten.map((a) => a.name), felder: FELDER, namenStand: D.stand,
  }
}
