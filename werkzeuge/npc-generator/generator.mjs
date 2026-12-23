// NPC-Generator: würfelt grobe, in sich stimmige Figuren aus tabellen.mjs und stimmen.mjs.
// Namen, Orte und Bezüge zur Kampagne gehören nicht hierher, die ergänzt /npc-neu.
// Jedes Feld hat einen eigenen Zufall aus Seed + Feldname. Deshalb lässt sich ein
// einzelnes Feld neu würfeln, ohne dass sich der Rest der Figur ändert.
import * as T from './tabellen.mjs'
import { GRUNDARTEN, STAENDE, EIGENHEITEN } from './stimmen.mjs'

export const FELDER = ['aussehen', 'kleidung', 'auftritt', 'wesen', 'herkunft', 'glaube', 'kontakte', 'anliegen', 'geheimnis', 'stimme']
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
// Rolle mit Artikel in Fall 1, 3 und 4: „der alte Kamerad“, „dem alten Kameraden“, „den alten Kameraden“
const SCHWACH = /(Lotse|Bote|Kopist|Novize|Rivale|Gehilfe|Nachbar|Konkurrent|Stammkunde|Stammpatient|Kamerad)$/
export function faelle(rolle, g) {
  const w = rolle.split(' ')
  const nomen = w.pop()
  if (g === 'w') {
    // „die Vorgesetzte“ → „der Vorgesetzten“
    const dativ = /(Vorgesetzte|Dorfälteste)$/.test(nomen) ? `${nomen}n` : nomen
    return { 1: ['die', ...w, nomen].join(' '), 3: ['der', ...w.map((x) => `${x}n`), dativ].join(' '), 4: ['die', ...w, nomen].join(' ') }
  }
  const adj = /(Vorgesetzter|Dorfältester)$/.test(nomen)
  const n1 = adj ? nomen.slice(0, -1) : nomen
  const n3 = adj ? `${n1}n` : SCHWACH.test(nomen) ? nomen + (nomen.endsWith('e') || nomen === 'Nachbar' ? 'n' : 'en') : nomen
  const schwach = w.map((x) => x.replace(/er$/, 'en'))
  return { 1: ['der', ...w.map((x) => x.replace(/r$/, '')), n1].join(' '), 3: ['dem', ...schwach, n3].join(' '), 4: ['den', ...schwach, n3].join(' ') }
}
function text(s, g, k = {}) {
  return s
    .replace(/\{K([34]?)\}/g, (_, f) => k[f || 1])
    .replace(/\bvon dem /g, 'vom ')
    .replace(/\{(er|ihn|ihm|sein)\}/g, (_, x) => PRON[g][x])
    .replace(/\{(Er|Ihn|Ihm|Sein)\}/g, (_, x) => gross(PRON[g][x.toLowerCase()]))
    .replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, w) => (g === 'm' ? m : w))
}
const norm = (s) => String(s ?? '').trim().toLowerCase()

// --- Eingaben auflösen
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

// --- Aussehen
function aussehen(z, volk, g, alter, gruppe) {
  const v = T.VOELKER[volk]
  const teile = [z.aus(T.STATUR[v.statur ?? 'normal'])]
  if (v.huelle === 'haut') {
    teile.push(z.aus(v.haut ?? T.HAUT))
    if (volk !== 'goblin' || z.chance(0.5)) {
      const farbe = alter === 'alt' && volk !== 'drow' ? z.aus(T.HAARFARBEN_ALT) : z.aus(v.haare ?? T.HAARFARBEN)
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
  let wahl = GRUNDARTEN.filter((a) => !meiden.has(a.name))
  if (!wahl.length) wahl = GRUNDARTEN
  const art = wunsch ? GRUNDARTEN.find((a) => a.name === wunsch) : z.gewichtet(wahl.map((a) => [a, neigung === 'leise' && ['plaudernd', 'großspurig', 'aufbrausend'].includes(a.name) ? 0 : (grund[a.name] ?? 1) + (g[a.name] ?? 0) + (w[a.name] ?? 0)]))
  const stand = STAENDE[T.STAND[beruf.stand]]
  return { grundart: art.name, art: art.art, beispiel: art.beispiel, anrede: stand.anrede, sprache: stand.sprache, eigenheit: z.chance(0.35) ? z.aus(EIGENHEITEN) : null }
}

// --- Eine Figur
function figur(opt, seed, meiden) {
  const z = (feld) => new Zufall(`${seed}|${feld}|${opt.neu?.[feld] ?? 0}`)
  const basis = z('basis')
  // Reihenfolge der Würfe ist fest, damit Vorgaben die übrigen Felder nicht verschieben
  const gewuerfelt = { volk: basis.gewichtet(Object.entries(T.VOLK_GEWICHT)), g: basis.chance(0.5) ? 'm' : 'w', alter: basis.gewichtet([['jung', 3], ['mittel', 5], ['alt', 2]]), jahre: basis.r() }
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
    const moeglich = T.BERUFE.filter((b) => (!opt.umgebung || b.umgebungen.includes(opt.umgebung)) && (!opt.stand || b.stand === opt.stand) && !(alter === 'jung' && ['veteran', 'ratsmitglied', 'kapitaen'].includes(b.id)))
    if (!moeglich.length) throw new Error(`In der Umgebung „${opt.umgebung}“ gibt es keinen Beruf mit Stand „${opt.stand}“. Lass eins davon weg oder gib den Beruf an.`)
    beruf = z('beruf').gewichtet(moeglich.map((b) => [b, b.gewicht]))
  }
  berufName ??= g === 'm' ? beruf.m : beruf.w
  const G = T.GRUPPEN[beruf.gruppe]

  const zw = z('wesen')
  const wesen = zw.aus(T.WESEN)
  const druck = zw.aus(wesen.t === 'schüchtern' ? T.DRUCK.filter((d) => d !== 'wird laut') : T.DRUCK)
  const schwaeche = zw.aus(T.SCHWAECHE.filter((s) => !(wesen.t === 'gewissenhaft' && /spät|schiebt/.test(s)) && !(wesen.t === 'pflichtbewusst' && /spät|schiebt/.test(s))))
  const wichtig = zw.aus(T.WICHTIG)

  // Kontakte: eine Person aus der Familie, zwei aus dem Berufsumfeld
  const zk = z('kontakte')
  const fam = zk.aus(T.FAMILIE[alter].filter((f) => !(g === 'm' && f === 'Ehemann') && !(g === 'w' && f === 'Ehefrau')))
  const famG = T.WEIBLICHE_VERWANDTE.includes(fam) ? 'w' : 'm'
  const kontakte = [{ rolle: fam, verhaeltnis: text(zk.aus(T.FAMILIENLAGE), g), familie: true, _g: famG }]
  const rollen = [...G.kontakte]
  const verh = [...T.VERHAELTNIS]
  for (let k = 0; k < 2; k++) {
    const kg = zk.chance(0.5) ? 'm' : 'w'
    const [m, w] = rollen.splice(zk.zahl(0, rollen.length - 1), 1)[0].split('|')
    const kv = zk.chance(0.4) ? volk : zk.gewichtet(Object.entries(T.VOLK_GEWICHT))
    const V2 = T.VOELKER[kv]
    // Rollen mit nur einer Form („Marktfrau“) legen das Geschlecht fest
    const g2 = /frau$|magd$|Hebamme/.test(m) ? 'w' : kg
    kontakte.push({ rolle: g2 === 'm' ? m : w, volk: g2 === 'm' ? V2.m : V2.w, verhaeltnis: text(verh.splice(zk.zahl(0, verh.length - 1), 1)[0].t, g), _g: g2 })
  }

  const zg = z('geheimnis')
  const allgemein = T.GEHEIMNISSE.filter((x) => !x.nicht?.includes(beruf.stand)).map((x) => x.t)
  const roh = zg.chance(0.55) ? zg.aus(G.geheimnis) : zg.aus(allgemein)
  const wer = kontakte[zg.zahl(1, 2)]
  const geheimnis = { text: text(roh, g, faelle(wer.rolle, wer._g)), weiss: roh.includes('{K') ? null : zg.aus(T.MITWISSER) }

  const zgl = z('glaube')
  const raum = T.GLAUBENSRAUM[opt.glaubensraum ?? 'frei']
  const goetter = Object.entries(T.GLAUBE[beruf.gruppe])
  const erlaubt = raum ? goetter.filter(([x]) => raum.includes(x)) : goetter
  const gott = zgl.gewichtet(erlaubt.length ? erlaubt : raum.map((x) => [x, 1]))
  const fromm = beruf.gruppe === 'tempel' ? 'dient' : zgl.gewichtet([['fromm', 3], ['feiertags', 5], ['kaum', 2]])
  const glaube = { dient: `verehrt ${gott}, von Berufs wegen`, fromm: `verehrt ${gott} und meint es ernst`, feiertags: `verehrt ${gott}, vor allem an Feiertagen`, kaum: 'hat mit Göttern wenig am Hut' }[fromm]

  const za = z('auftritt')
  const geld = za.aus(T.GELD[beruf.geld])
  return {
    status: 'IDEA', seed, volk: g === 'm' ? V.m : V.w, geschlecht: g === 'm' ? 'männlich' : 'weiblich', alter: jahre, altersstufe: alter,
    beruf: berufName, stand: T.STAND[beruf.stand], umgebung: opt.umgebung ? T.UMGEBUNGEN[opt.umgebung] : undefined, geld,
    aussehen: { ...aussehen(z('aussehen'), volk, g, alter, beruf.gruppe), kleidung: text(z('kleidung').aus(G.kleidung), g) },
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
  opt.umgebung = pruefe(opt.umgebung, Object.keys(T.UMGEBUNGEN), 'Umgebung')
  opt.glaubensraum = pruefe(opt.glaubensraum, Object.keys(T.GLAUBENSRAUM), 'Glaubensraum')
  opt.stand = pruefe(opt.stand, Object.keys(T.STAND), 'Stand')
  opt.alter = pruefe(opt.alter, ALTER, 'Alter')
  opt.grundart = pruefe(opt.grundart, GRUNDARTEN.map((a) => a.name), 'Grundart')
  if (opt.geschlecht && !/^[mw]/.test(norm(opt.geschlecht))) throw new Error('Geschlecht: „männlich“ oder „weiblich“')
  const neu = {}
  for (const [feld, wert] of Object.entries(opt.neu ?? {})) {
    if (!FELDER.includes(feld)) throw new Error(`Feld „${feld}“ gibt es nicht. Möglich: ${FELDER.join(', ')}`)
    neu[feld] = Number(wert) || 0
  }
  opt.neu = neu
  const anzahl = Math.min(8, Math.max(1, Number(opt.anzahl) || 1))
  const seed = norm(opt.seed) || neuerSeed()
  const meiden = new Set((opt.vermeide_grundarten ?? []).map((a) => pruefe(a, GRUNDARTEN.map((x) => x.name), 'Grundart')))
  const figuren = []
  for (let i = 0; i < anzahl; i++) {
    const f = figur(opt, anzahl === 1 ? seed : `${seed}-${i + 1}`, meiden)
    meiden.add(f.stimme.grundart)
    figuren.push(f)
  }
  if (opt.gruppe && figuren.length > 1) {
    const z = new Zufall(`${seed}|gruppe`)
    const wahl = [...T.GRUPPENBEZIEHUNG]
    figuren.forEach((a, i) => {
      if (i === figuren.length - 1 && figuren.length === 2) return
      const j = (i + 1) % figuren.length
      const b = figuren[j]
      const [hin, her] = wahl.splice(z.zahl(0, wahl.length - 1), 1)[0]
      ;(a.gruppe ??= []).push(text(hin, a._g, { 1: `Figur ${j + 1}` }))
      ;(b.gruppe ??= []).push(text(her, b._g, { 1: `Figur ${i + 1}` }))
    })
  }
  for (const f of figuren) {
    delete f._g
    for (const k of f.kontakte) delete k._g
  }
  return { seed, eingabe: { ...eingabe, seed }, figuren }
}

export function alsText({ eingabe, figuren }) {
  const bloecke = figuren.map((f, i) => [
    `## ${figuren.length > 1 ? `Figur ${i + 1}: ` : ''}${f.volk}, ${f.alter} Jahre, ${f.beruf}`,
    `${gross(f.geschlecht)} · ${f.altersstufe}${f.umgebung ? ` · ${f.umgebung}` : ''} · ${f.geld}`,
    '',
    `- **Aussehen:** ${gross(f.aussehen.beschreibung)}. Kleidung: ${f.aussehen.kleidung}. Auffällig: ${f.aussehen.merkmal}.`,
    `- **Gerade:** ${f.tut}`,
    `- **Anliegen:** ${f.anliegen}`,
    `- **Wesen:** ${f.wesen.alltag}; unter Druck: ${f.wesen.druck}; Schwäche: ${f.wesen.schwaeche}; wichtig: ${f.wesen.wichtig}`,
    `- **Stimme:** ${f.stimme.grundart} (${f.stimme.art}) · Anrede: ${f.stimme.anrede} · ${f.stimme.sprache}${f.stimme.eigenheit ? ` · Eigenheit: ${f.stimme.eigenheit}` : ''}`,
    `- **Herkunft:** ${f.herkunft}`,
    `- **Glaube:** ${f.glaube}`,
    '- **Kontakte:**',
    ...f.kontakte.map((k) => `  - ${k.rolle}${k.volk ? ` (${k.volk})` : ''} – ${k.verhaeltnis}`),
    ...(f.gruppe ? [`- **In der Gruppe:** ${f.gruppe.join('; ')}`] : []),
    `- **Geheimnis (DM):** ${f.geheimnis.text}${f.geheimnis.weiss ? `. Davon weiß: ${f.geheimnis.weiss}` : ''}`,
    ...(f.hinweis ? [`- **Hinweis:** ${f.hinweis}`] : []),
  ].join('\n'))
  return `${bloecke.join('\n\n')}\n\n---\nRohfigur ohne Namen und ohne Bezug zur Kampagne. Status: IDEA. Noch einmal genau so: ${JSON.stringify(eingabe)}`
}

export function optionen() {
  return {
    umgebungen: T.UMGEBUNGEN, glaubensraum: Object.keys(T.GLAUBENSRAUM),
    voelker: Object.keys(T.VOELKER), berufe: T.BERUFE.map((b) => b.m), stand: Object.keys(T.STAND), alter: ALTER,
    grundarten: GRUNDARTEN.map((a) => a.name), felder: FELDER,
  }
}
