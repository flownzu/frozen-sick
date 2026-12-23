// Würfelt viele Figuren und prüft sie auf Fehler. Aufruf: node pruefen.mjs
import { wuerfeln, alsText, optionen, faelle, FELDER } from './generator.mjs'
import * as T from './tabellen.mjs'

const o = optionen()
const fehler = new Map()
const melde = (was, f) => fehler.set(was, (fehler.get(was) ?? { n: 0, bsp: f?.seed })) && fehler.get(was).n++
const zaehl = { grundart: {}, volk: {} }
let n = 0
function pruefe(e) {
  for (const f of e.figuren) {
    n++
    zaehl.grundart[f.stimme.grundart] = (zaehl.grundart[f.stimme.grundart] ?? 0) + 1
    const t = alsText({ eingabe: {}, figuren: [f] })
    if (/undefined|null|NaN|\[object/.test(t)) melde('leerer Wert im Text', f)
    if (/[{}|]/.test(t.split('\n---')[0])) melde('Platzhalter nicht ersetzt', f)
    if (/ {2}[^-]|,,|\.\./.test(t.replace(/\n {2}- /g, '\n'))) melde('Satzzeichen', f)
    if (/Krieg(?!sveteran)|Empire|Dynasty|Xhorhas/.test(t)) melde('Kampagnenbezug im Text', f)
    if (f.glaube.includes('Luxon')) melde('Luxon ohne Vorgabe', f)
    if (f.geschlecht === 'männlich' && f.kontakte[0].rolle === 'Ehemann') melde('Rolle', f)
  }
}
for (const umgebung of Object.keys(o.umgebungen)) for (const volk of o.voelker) for (const geschlecht of ['männlich', 'weiblich']) for (const alter of o.alter) for (let i = 0; i < 4; i++) pruefe(wuerfeln({ umgebung, volk, geschlecht, alter, seed: `x${i}` }))
for (const b of T.BERUFE) for (const geschlecht of ['männlich', 'weiblich']) {
  const e = wuerfeln({ beruf: geschlecht === 'männlich' ? b.m : b.w, geschlecht, seed: 'b' })
  if (e.figuren[0].beruf !== (geschlecht === 'männlich' ? b.m : b.w)) melde(`Beruf ${b.id} falsch aufgelöst`)
  pruefe(e)
}
// frei gewürfelt
zaehl.grundart = {}
for (let i = 0; i < 3000; i++) {
  const e = wuerfeln()
  pruefe(e)
  const f = e.figuren[0]
  zaehl.volk[f.volk] = (zaehl.volk[f.volk] ?? 0) + 1
}
const frei = { ...zaehl.grundart }
// Gruppen: jede Stimme nur einmal, Beziehungen beidseitig
for (let i = 0; i < 300; i++) {
  const e = wuerfeln({ umgebung: 'hafen', anzahl: 2 + (i % 7), gruppe: true, vermeide_grundarten: ['trocken'] })
  pruefe(e)
  const s = e.figuren.map((f) => f.stimme.grundart)
  if (new Set(s).size !== s.length || s.includes('trocken')) melde('Stimme doppelt oder nicht vermieden')
  if (e.figuren.some((f) => f.gruppe?.length !== (e.figuren.length === 2 ? 1 : 2))) melde('Gruppenbeziehung fehlt')
}
// Seed: gleich bleibt gleich, „neu“ ändert nur sein Feld
const teil = { aussehen: ['aussehen'], kleidung: ['aussehen'], auftritt: ['tut', 'geld'], wesen: ['wesen', 'stimme'], herkunft: ['herkunft'], glaube: ['glaube'], kontakte: ['kontakte', 'geheimnis'], anliegen: ['anliegen'], geheimnis: ['geheimnis'], stimme: ['stimme'] }
for (let i = 0; i < 60; i++) {
  const basis = { umgebung: 'stadt', seed: `s${i}` }
  const a = wuerfeln(basis).figuren[0]
  if (JSON.stringify(a) !== JSON.stringify(wuerfeln(basis).figuren[0])) melde('Seed nicht wiederholbar', a)
  for (const feld of FELDER) {
    const b = wuerfeln({ ...basis, neu: { [feld]: 1 } }).figuren[0]
    for (const k of Object.keys(a)) if (!teil[feld].includes(k) && JSON.stringify(a[k]) !== JSON.stringify(b[k])) melde(`neu:${feld} ändert auch ${k}`, a)
  }
}
for (const [raum, muster] of [['empire', /Dawnfather|All-Hammer|Knowing|Lawbearer|Platinum|Raven|wenig/], ['dynastie', /Luxon|wenig/]]) for (let i = 0; i < 500; i++) {
  const f = wuerfeln({ glaubensraum: raum, seed: `g${i}` }).figuren[0]
  if (!muster.test(f.glaube)) melde(`Glaube passt nicht zu ${raum}: ${f.glaube}`, f)
}
pruefe(wuerfeln({ beruf: 'Leuchtturmwärter', stand: 'arbeiter' }))
for (const [rolle, g, soll] of [['alter Kamerad', 'm', 'der alte Kamerad|dem alten Kameraden|den alten Kameraden'], ['Bote', 'm', 'der Bote|dem Boten|den Boten'], ['Nachbar', 'm', 'der Nachbar|dem Nachbarn|den Nachbarn'], ['Vorgesetzter', 'm', 'der Vorgesetzte|dem Vorgesetzten|den Vorgesetzten'], ['reiche Spenderin', 'w', 'die reiche Spenderin|der reichen Spenderin|die reiche Spenderin'], ['Wirt', 'm', 'der Wirt|dem Wirt|den Wirt']]) {
  const f = faelle(rolle, g)
  if ([f[1], f[3], f[4]].join('|') !== soll) melde(`Beugung ${rolle}: ${[f[1], f[3], f[4]].join('|')}`)
}
for (const e of [{ umgebung: 'Hogwarts' }, { volk: 'Klingone' }, { grundart: 'brüllend' }, { neu: { nase: 1 } }]) { let ok = false; try { wuerfeln(e) } catch { ok = true } if (!ok) melde(`falsche Eingabe angenommen: ${JSON.stringify(e)}`) }

console.log(`${n} Figuren geprüft`)
console.log('Grundarten frei gewürfelt:', Object.entries(frei).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / 30).toFixed(0)} %`).join(', '))
console.log('Völker:', Object.entries(zaehl.volk).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v}`).join(', '))
if (fehler.size) { for (const [k, v] of fehler) console.log('FEHLER', k, v); process.exitCode = 1 } else console.log('keine Fehler')
