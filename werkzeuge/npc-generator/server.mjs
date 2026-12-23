#!/usr/bin/env node
// MCP-Server (stdio) für den NPC-Generator, ohne Abhängigkeiten.
// Ohne MCP: node server.mjs --cli '{"umgebung":"hafen","anzahl":3}'
import { createInterface } from 'node:readline'
import { wuerfeln, alsText, optionen, FELDER, ALTER } from './generator.mjs'

const o = optionen()
const TOOLS = [
  {
    name: 'npc_wuerfeln',
    description:
      'Würfelt grobe D&D-Figuren: Volk, Alter, Beruf, Aussehen, Wesen, Kontakte, Anliegen, Geheimnis, Glaube und Sprechweise. Alle Angaben sind freiwillig. ' +
      'Der Generator kennt die Kampagne nicht: kein Name, kein Ort, keine Bezüge. Das ergänzt Claude danach (Ablauf in /npc-neu), der Status bleibt IDEA, bis der DM die Figur übernimmt. ' +
      'Volk und glaubensraum hängen vom Ort ab und sollten vorgegeben werden, wenn der Ort feststeht. ' +
      'Gefällt nur ein Teil nicht: mit demselben seed und denselben Angaben noch einmal aufrufen und unter „neu“ das Feld hochzählen, z. B. {"geheimnis": 1}.',
    inputSchema: {
      type: 'object',
      properties: {
        umgebung: { type: 'string', enum: Object.keys(o.umgebungen), description: 'grobe Umgebung, lenkt den Beruf' },
        glaubensraum: { type: 'string', enum: o.glaubensraum, description: 'empire: nur die sechs im Dwendalian Empire erlaubten Gottheiten; dynastie: der Luxon; frei (Standard): alle übrigen, nie der Luxon' },
        beruf: { type: 'string', description: 'z. B. „Seiler“, „Wirtin“; auch freie Angaben wie „Leuchtturmwärter“ (dann möglichst stand dazu)' },
        volk: { type: 'string', enum: o.voelker },
        geschlecht: { type: 'string', enum: ['männlich', 'weiblich'] },
        alter: { type: 'string', enum: ALTER },
        stand: { type: 'string', enum: o.stand },
        grundart: { type: 'string', enum: o.grundarten, description: 'Sprechweise vorgeben' },
        vermeide_grundarten: { type: 'array', items: { type: 'string', enum: o.grundarten }, description: 'Sprechweisen der NPCs, die in der Szene schon vorkommen' },
        anzahl: { type: 'integer', minimum: 1, maximum: 8, description: 'mehrere auf einmal; jede Figur klingt anders' },
        gruppe: { type: 'boolean', description: 'bei anzahl > 1: Die Figuren kennen sich und haben Beziehungen untereinander' },
        seed: { type: 'string', description: 'aus einem früheren Ergebnis, um dieselbe Figur wiederzubekommen' },
        neu: { type: 'object', description: `Felder neu würfeln, Zahl hochzählen. Felder: ${FELDER.join(', ')}`, additionalProperties: { type: 'integer' } },
        format: { type: 'string', enum: ['text', 'json'] },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  { name: 'npc_optionen', description: 'Zeigt, welche Umgebungen, Völker, Berufe, Stände und Sprechweisen der NPC-Generator kennt.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true } },
]

function rufe(name, args = {}) {
  if (name === 'npc_optionen') return JSON.stringify(optionen(), null, 1)
  if (name !== 'npc_wuerfeln') throw new Error(`Unbekanntes Werkzeug: ${name}`)
  const { format, ...eingabe } = args
  const e = wuerfeln(eingabe)
  return format === 'json' ? JSON.stringify(e, null, 1) : alsText(e)
}

const cli = process.argv.indexOf('--cli')
if (cli > 0) {
  try {
    console.log(rufe('npc_wuerfeln', JSON.parse(process.argv[cli + 1] ?? '{}')))
  } catch (e) {
    console.error(e.message)
    process.exitCode = 1
  }
} else {
  const sende = (m) => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...m })}\n`)
  createInterface({ input: process.stdin }).on('line', (zeile) => {
    if (!zeile.trim()) return
    let m
    try { m = JSON.parse(zeile) } catch { return sende({ id: null, error: { code: -32700, message: 'Parse error' } }) }
    if (m.id === undefined) return // Benachrichtigung
    const { id, method, params } = m
    if (method === 'initialize') return sende({ id, result: { protocolVersion: params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'npc-generator', version: '1.0.0' } } })
    if (method === 'ping') return sende({ id, result: {} })
    if (method === 'tools/list') return sende({ id, result: { tools: TOOLS } })
    if (method === 'tools/call') {
      try {
        return sende({ id, result: { content: [{ type: 'text', text: rufe(params.name, params.arguments) }] } })
      } catch (e) {
        return sende({ id, result: { content: [{ type: 'text', text: e.message }], isError: true } })
      }
    }
    sende({ id, error: { code: -32601, message: `Unbekannte Methode: ${method}` } })
  })
}
