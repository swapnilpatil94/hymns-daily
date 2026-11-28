import type { Hymn } from '../types'

/** Marathi hymns are numbered from 1 for users; stored ids start here so they never collide with English ones. */
export const MR_ID_OFFSET = 1000
/** Same clearance window as the English content: printed by 1930, every author and translator died by 1955. */
export const LAST_PRINT_YEAR = 1930
export const LAST_DEATH_YEAR = 1955

/** One record of src/data/hymns.mr.json. See content/marathi/README.md. */
export interface MarathiRecord {
  n: number
  /** Shared by records that hold the same text set to different tunes. */
  id: string
  title: string
  /** Each verse is a list of lines, exactly as printed. */
  verses: string[][]
  refrain: string[]
  /** One of the English category keys, e.g. "MORNING". */
  category: string
  source: { book: string; number: number; printed: number }
  /** Every author and translator of this text. */
  contributors: { name: string; role: string; died: number | null }[]
  /** English hymn number whose tune this text uses; null for text only. */
  englishNumber: number | null
  /** Set once someone has sung the text against that tune. Audio stays hidden until then. */
  tuneChecked: boolean
  /** Initials of the Marathi reader who compared the typed text with the scan. */
  proofreadBy: string
}

const DEVANAGARI = /[ऀ-ॿ]/

/** Reasons a record may not ship. An empty list means it is cleared. */
export function clearanceProblems(r: MarathiRecord, english: readonly Hymn[]): string[] {
  const out: string[] = []
  if (!Number.isInteger(r.n) || r.n < 1) out.push('n must be a whole number from 1')
  if (!r.id) out.push('id is empty')
  if (!DEVANAGARI.test(r.title ?? '')) out.push('title must be in Devanagari')
  const blocks = [...(r.verses ?? []), ...(r.refrain?.length ? [r.refrain] : [])]
  if (!r.verses?.length) out.push('no verses')
  if (blocks.some((v) => !v.length || v.some((line) => !DEVANAGARI.test(line)))) out.push('every verse line must contain Devanagari text')
  if (!english.some((h) => h.category === r.category)) out.push(`unknown category "${r.category}"`)
  if (!r.source?.book || !Number.isInteger(r.source.number)) out.push('source book and hymn number are required')
  if (!(r.source?.printed <= LAST_PRINT_YEAR)) out.push(`source must be printed in ${LAST_PRINT_YEAR} or earlier`)
  if (!r.contributors?.length) out.push('at least one author or translator is required')
  for (const c of r.contributors ?? []) {
    if (typeof c.died !== 'number' || c.died > LAST_DEATH_YEAR) out.push(`${c.name || 'contributor'}: death year of ${LAST_DEATH_YEAR} or earlier is required`)
  }
  if (r.englishNumber !== null && !english.some((h) => h.n === r.englishNumber)) out.push(`no English hymn ${r.englishNumber}`)
  if (!r.proofreadBy?.trim()) out.push('not proofread')
  return out
}

/** Build app hymns from the records that pass clearance; anything else is left out. */
export function buildMarathi(records: readonly MarathiRecord[], english: readonly Hymn[]): Hymn[] {
  return records
    .filter((r) => clearanceProblems(r, english).length === 0)
    .map((r): Hymn => {
      const tune = english.find((h) => h.n === r.englishNumber)
      return {
        lang: 'mr', n: MR_ID_OFFSET + r.n, number: r.n, id: r.id, title: r.title.trim(),
        tune: tune?.tune ?? '', abcFile: r.tuneChecked ? tune?.abcFile : undefined,
        author: r.contributors.map((c) => c.name).join('; '), composer: tune?.composer ?? '',
        category: r.category, topics: [], scripture: '', meter: tune?.meter ?? '',
        verses: r.verses.map((v) => v.map((l) => l.trim()).join('\n')),
        refrain: r.refrain.map((l) => l.trim()).join('\n'),
        credit: r.contributors.map((c) => `${c.role}: ${c.name} (d. ${c.died})`).join('. '),
        source: `${r.source.book}, hymn ${r.source.number}`,
      }
    })
    .sort((a, b) => a.n - b.n)
}
