// Würfelt viele Figuren und prüft sie auf Fehler. Aufruf: node pruefen.mjs
import { wuerfeln, alsText, optionen, FELDER } from './generator.mjs'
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
    const namen = [f.name, ...f.kontakte.map((k) => k.name)].map((x) => x.split(' ')[0])
    if (new Set(namen).size !== 4 && f.volk !== 'Kenku') melde('gleicher Rufname bei Figur und Kontakt', f)
    if (!f.geheimnis.weiss && !f.kontakte.some((k) => f.geheimnis.text.includes(k.name))) melde('Geheimnis nennt keinen Kontakt', f)
    if (f.geschlecht === 'männlich' && f.kontakte[0].rolle === 'Ehemann') melde('Rolle', f)
  }
}
for (const ort of Object.keys(o.regionen)) for (const volk of o.voelker) for (const geschlecht of ['männlich', 'weiblich']) for (const alter of o.alter) for (let i = 0; i < 4; i++) pruefe(wuerfeln({ ort, volk, geschlecht, alter, seed: `x${i}` }))
for (const b of T.BERUFE) for (const geschlecht of ['männlich', 'weiblich']) {
  const e = wuerfeln({ beruf: geschlecht === 'männlich' ? b.m : b.w, geschlecht, seed: 'b' })
  if (e.figuren[0].beruf !== (geschlecht === 'männlich' ? b.m : b.w)) melde(`Beruf ${b.id} falsch aufgelöst`)
  pruefe(e)
}
// frei gewürfelt
zaehl.grundart = {}
for (let i = 0; i < 3000; i++) {
  const e = wuerfeln({ ort: Object.keys(o.regionen)[i % 7] })
  pruefe(e)
  const f = e.figuren[0]
  if (f.region === 'Menagerie Coast') zaehl.volk[f.volk] = (zaehl.volk[f.volk] ?? 0) + 1
}
const frei = { ...zaehl.grundart }
// Gruppen: jede Stimme nur einmal, Beziehungen beidseitig
for (let i = 0; i < 300; i++) {
  const e = wuerfeln({ ort: 'Nicodranas', anzahl: 2 + (i % 7), gruppe: true, vermeide_grundarten: ['trocken'] })
  pruefe(e)
  const s = e.figuren.map((f) => f.stimme.grundart)
  if (new Set(s).size !== s.length || s.includes('trocken')) melde('Stimme doppelt oder nicht vermieden')
  if (e.figuren.some((f) => f.gruppe?.length !== (e.figuren.length === 2 ? 1 : 2))) melde('Gruppenbeziehung fehlt')
}
// Seed: gleich bleibt gleich, „neu“ ändert nur sein Feld
const teil = { name: ['name', 'rufname', 'kontakte', 'geheimnis'] /* Verwandte heißen mit */, aussehen: ['aussehen'], kleidung: ['aussehen'], auftritt: ['tut', 'geld'], wesen: ['wesen', 'stimme'], herkunft: ['herkunft'], glaube: ['glaube'], kontakte: ['kontakte', 'geheimnis'], anliegen: ['anliegen'], geheimnis: ['geheimnis'], stimme: ['stimme'] }
for (let i = 0; i < 60; i++) {
  const basis = { ort: 'Zadash', seed: `s${i}` }
  const a = wuerfeln(basis).figuren[0]
  if (JSON.stringify(a) !== JSON.stringify(wuerfeln(basis).figuren[0])) melde('Seed nicht wiederholbar', a)
  for (const feld of FELDER) {
    const b = wuerfeln({ ...basis, neu: { [feld]: 1 } }).figuren[0]
    for (const k of Object.keys(a)) if (!teil[feld].includes(k) && JSON.stringify(a[k]) !== JSON.stringify(b[k])) melde(`neu:${feld} ändert auch ${k}`, a)
  }
}
for (const [e, was] of [[{ ort: 'Fischmarkt in Nicodranas' }, 'Ort im Satz'], [{ beruf: 'Leuchtturmwärter', stand: 'arbeiter' }, 'freier Beruf'], [{ name: 'Baltasar Tavernier' }, 'fester Name']]) try { pruefe(wuerfeln(e)) } catch (x) { melde(`${was}: ${x.message}`) }
for (const e of [{ ort: 'Hogwarts' }, { volk: 'Klingone' }, { grundart: 'brüllend' }, { neu: { nase: 1 } }]) { let ok = false; try { wuerfeln(e) } catch { ok = true } if (!ok) melde(`falsche Eingabe angenommen: ${JSON.stringify(e)}`) }

console.log(`${n} Figuren geprüft`)
console.log('Grundarten frei gewürfelt:', Object.entries(frei).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / 30).toFixed(0)} %`).join(', '))
console.log('Völker an der Küste:', Object.entries(zaehl.volk).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v}`).join(', '))
if (fehler.size) { for (const [k, v] of fehler) console.log('FEHLER', k, v); process.exitCode = 1 } else console.log('keine Fehler')
