// Liest Namenslisten und Sprechweisen aus der Wissensbasis und schreibt daten.json.
// Namen, die in der Kampagne schon vorkommen, fallen heraus. Aufruf: node daten-bauen.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { STAND } from './tabellen.mjs'

const HIER = dirname(fileURLToPath(import.meta.url))
const REPO = join(HIER, '..', '..')
const lies = (p) => readFileSync(join(REPO, p), 'utf8').replace(/\r\n/g, '\n')

// --- Namen: Datei → Abschnitt → Zeile → Liste
const namen = {}
for (const datei of readdirSync(join(REPO, 'namen')).filter((d) => d.endsWith('.md'))) {
  const abschnitte = (namen[datei.replace('.md', '')] = {})
  let abschnitt = null
  for (const zeile of lies(`namen/${datei}`).split('\n')) {
    if (zeile.startsWith('## ')) abschnitt = zeile.slice(3).trim()
    const m = zeile.match(/^- \*\*(.+?):?\*\*:?\s*(.+)$/)
    if (!m || !abschnitt || abschnitt === 'Klang') continue
    const eintraege = m[2].split(/,\s*/).map((n) => n.trim().replace(/\.$/, '')).filter(Boolean)
    ;(abschnitte[abschnitt] ??= {})[m[1].replace(/:$/, '')] = eintraege
  }
}

// --- Vergebene Namen: alles, was als Wort in Dossiers, Encountern und Sessions steht
const quellen = ['00-Kampagnenstatus.md', '02-Recap.md', '20-NPCs.md', 'CURRENT_WORK.md']
for (const ordner of ['npcs', 'encounter', 'sessions', 'fraktionen', 'orte']) {
  quellen.push(...readdirSync(join(REPO, ordner)).filter((d) => d.endsWith('.md')).map((d) => `${ordner}/${d}`))
}
quellen.push(...readdirSync(REPO).filter((d) => /^\d\d-SC-.*\.md$/.test(d)))
const text = quellen.map(lies).join('\n')
const woerter = new Set(text.match(/[\p{L}’'-]+/gu))
const vergeben = (name) => (name.includes(' ') ? text.includes(name) : woerter.has(name) || woerter.has(`${name}s`))
let weg = 0
let gesamt = 0
for (const abschnitte of Object.values(namen)) {
  for (const zeilen of Object.values(abschnitte)) {
    for (const [k, liste] of Object.entries(zeilen)) {
      const frei = liste.filter((n) => !vergeben(n))
      gesamt += liste.length
      weg += liste.length - frei.length
      zeilen[k] = frei
    }
  }
}

// --- Sprechweisen: Grundarten, Standtabelle, Eigenheiten
const md = lies('27-Sprechweisen.md')
const abschnitt = (nr) => md.split(/^## /m).find((a) => a.startsWith(`${nr}.`)) ?? ''
const zeilen = (a) => a.split('\n').filter((z) => z.startsWith('|')).slice(2).map((z) => z.split('|').slice(1, -1).map((c) => c.trim()))
const grundarten = zeilen(abschnitt(1)).map(([name, art, beispiel]) => ({ name: name.replace(/\*/g, ''), art, beispiel }))
const stand = Object.fromEntries(zeilen(abschnitt(2)).map(([name, anrede, sprache]) => [name, { anrede, sprache }]))
const eigenheiten = abschnitt(4).split('\n').filter((z) => z.startsWith('- ')).map((z) => z.slice(2).trim())

if (grundarten.length < 10 || eigenheiten.length < 4) throw new Error('27-Sprechweisen.md: Tabelle nicht gefunden, Aufbau geändert?')
for (const zeile of Object.values(STAND)) if (!stand[zeile]) throw new Error(`27-Sprechweisen.md: Stand „${zeile}“ fehlt`)

writeFileSync(join(HIER, 'daten.json'), JSON.stringify({ stand: new Date().toISOString().slice(0, 10), namen, grundarten, staende: stand, eigenheiten }))
console.log(`${gesamt - weg} von ${gesamt} Namen frei, ${grundarten.length} Grundarten, ${eigenheiten.length} Eigenheiten → daten.json`)
