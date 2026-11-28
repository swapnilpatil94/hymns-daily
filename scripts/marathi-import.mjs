// Reads content/marathi/typing/*.txt, checks them, and writes the cleared hymns to src/data/hymns.mr.json.
// Usage: npm run marathi:import
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { importTyped } from '../src/lib/marathiTyping.ts'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const json = (path) => JSON.parse(read(path))

const drafts = json('content/marathi/drafts.json')
const textFor = (hymn) => {
  const path = `content/marathi/typing/${hymn}.txt`
  return existsSync(new URL(path, root)) ? read(path) : undefined
}
const { records, rows } = importTyped(drafts, textFor, json('src/data/hymns.json'))

for (const r of rows.filter((r) => r.state !== 'empty')) {
  console.log(`\nHymn ${r.hymn} (record ${r.n}): ${r.state === 'ready' ? 'READY' : 'NOT YET'}`)
  for (const p of r.problems) console.log(`  needed: ${p}`)
  for (const w of r.warnings) console.log(`  check:  ${w}`)
}

// Records added by hand (not listed in drafts.json) are kept as they are.
const drafted = new Set(drafts.map((d) => d.n))
const manual = json('src/data/hymns.mr.json').filter((r) => !drafted.has(r.n))
const all = [...manual, ...records].sort((a, b) => a.n - b.n)
writeFileSync(new URL('src/data/hymns.mr.json', root), `${JSON.stringify(all, null, 2)}\n`)

const count = (state) => rows.filter((r) => r.state === state).length
console.log(`\n${all.length} hymn record(s) in the app. Drafts: ${count('ready')} ready, ${count('waiting')} not yet, ${count('empty')} not typed.`)
