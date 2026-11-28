// Turns the plain-text typing files into Marathi records. Used by scripts/marathi-import.mjs, not by the app.
import { clearanceProblems, type MarathiRecord } from './marathi.ts'

/** Syllables (aksharas) in a line: independent vowels, plus consonants not joined to the next one by a virama. */
export function countAksharas(line: string): number {
  return line
    .normalize('NFC')
    .replace(/[‌‍]/g, '')
    .match(/[ऄ-औॐॠॡॲ-ॷ]|[क-हक़-य़ॸ-ॿ]़?(?![़्])/g)?.length ?? 0
}

export interface Typed {
  syllables: number[]
  proofreadBy: string
  /** "yes", "no", or the app hymn numbers whose tunes were sung. */
  tuneChecked: string
  title: string
  verses: string[][]
  refrain: string[]
}

const cleanLine = (line: string): string =>
  line.replace(/\|\|/g, '॥').replace(/\|/g, '।').replace(/^[0-9०-९]+[.)]?\s+/, '').replace(/\s+/g, ' ').trim()

export function parseTyped(text: string): Typed {
  const out: Typed = { syllables: [], proofreadBy: '', tuneChecked: 'no', title: '', verses: [], refrain: [] }
  let block: string[] | null = null
  for (const raw of text.replace(/^﻿/, '').split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const marker = /^\[(verse|refrain)\]$/i.exec(line)
    if (marker) {
      if (marker[1].toLowerCase() === 'refrain') block = out.refrain
      else out.verses.push((block = []))
      continue
    }
    if (block) { block.push(cleanLine(line)); continue }
    const [key, ...rest] = line.split(':')
    const value = rest.join(':').trim()
    if (key === 'syllables') out.syllables = value.split(/[\s,]+/).map(Number).filter((n) => n > 0)
    else if (key === 'proofread_by') out.proofreadBy = value
    else if (key === 'tune_checked') out.tuneChecked = value.toLowerCase()
    else if (key === 'title') out.title = value
  }
  out.verses = out.verses.filter((v) => v.length)
  return out
}

/** Likely typing slips. Poetry bends the count now and then, so these never block a hymn. */
export function typingWarnings(t: Typed): string[] {
  const out: string[] = []
  const per = t.syllables.length
  if (!per) return out
  t.verses.forEach((verse, v) => {
    if (verse.length % per) out.push(`verse ${v + 1}: ${verse.length} lines, expected ${per}`)
    verse.forEach((line, i) => {
      const got = countAksharas(line)
      const want = t.syllables[i % per]
      if (got !== want) out.push(`verse ${v + 1} line ${i + 1}: ${got} syllables, expected ${want}`)
    })
  })
  return out
}

export interface ImportRow {
  n: number
  hymn: number
  state: 'empty' | 'waiting' | 'ready'
  problems: string[]
  warnings: string[]
}

/** Merge typed text into the draft records. Only records that pass clearance are returned. */
export function importTyped(
  drafts: readonly MarathiRecord[],
  textFor: (hymn: number) => string | undefined,
  english: Parameters<typeof clearanceProblems>[1],
): { records: MarathiRecord[]; rows: ImportRow[] } {
  const records: MarathiRecord[] = []
  const rows = drafts.map((d): ImportRow => {
    const base = { n: d.n, hymn: d.source.number }
    const typed = parseTyped(textFor(d.source.number) ?? '')
    if (!typed.title && !typed.verses.length) return { ...base, state: 'empty', problems: [], warnings: [] }
    const sung = typed.tuneChecked.split(/[\s,]+/)
    const record: MarathiRecord = {
      ...d, title: typed.title, verses: typed.verses, refrain: typed.refrain, proofreadBy: typed.proofreadBy,
      tuneChecked: sung.includes('yes') || sung.includes(String(d.englishNumber)),
    }
    const problems = clearanceProblems(record, english)
    if (!problems.length) records.push(record)
    return { ...base, state: problems.length ? 'waiting' : 'ready', problems, warnings: typingWarnings(typed) }
  })
  return { records, rows }
}
