import raw from './hymns.json'
import rawMarathi from './hymns.mr.json'
import versesRaw from './verses_web.json'
import versesMarathiRaw from './verses_mr_irv.json'
import type { Hymn, Language, Verse } from '../types'
import { decodeEntities, formatVerse } from '../lib/text'
import { buildIndex, type SearchIndex } from '../lib/search'
import { buildMarathi, type MarathiRecord } from '../lib/marathi'

interface RawHymn {
  n: number; id: string; file: string; abc_file: string; title: string; credit: string; author: string; composer: string
  category: string; topics: string[]; scripture: string; meter: string; verses: string[]; refrain: string
}

const tuneName = (r: RawHymn): string => {
  const base = r.abc_file.replace(/\.abc$/, '')
  const t = base.startsWith(`${r.id}-`) ? base.slice(r.id.length + 1) : base
  return t.replace(/_/g, ' ')
}

/** The English hymnal. */
export const hymns: Hymn[] = (raw as RawHymn[])
  .map((r): Hymn => ({
    lang: 'en', n: r.n, number: r.n, id: r.id, tune: tuneName(r), title: decodeEntities(r.title), credit: decodeEntities(r.credit),
    author: decodeEntities(r.author), composer: decodeEntities(r.composer), category: r.category,
    topics: r.topics.map(decodeEntities), scripture: r.scripture, meter: r.meter,
    verses: r.verses.map(formatVerse), refrain: formatVerse(r.refrain), abcFile: r.abc_file,
  }))
  .sort((a, b) => a.n - b.n)

export interface Library {
  hymns: Hymn[]
  searchIndex: SearchIndex
  categories: string[]
  topics: string[]
}

const library = (list: Hymn[]): Library => ({
  hymns: list,
  searchIndex: buildIndex(list),
  categories: [...new Set(list.map((h) => h.category))].sort(),
  topics: [...new Set(list.flatMap((h) => h.topics))].sort(),
})

export const libraries: Record<Language, Library> = {
  en: library(hymns),
  mr: library(buildMarathi(rawMarathi as MarathiRecord[], hymns)),
}

/** Hymns to list in an interface language: its own once it has some, otherwise the English hymnal. */
export const libraryFor = (lang: Language): Library => (libraries[lang].hymns.length ? libraries[lang] : libraries.en)

export const verses: Verse[] = versesRaw as Verse[]
/** The same references in the same order, so both languages show the same verse on a given day. Refs are ready to display. */
export const marathiVerses: Verse[] = versesMarathiRaw as Verse[]
export const { searchIndex, categories, topics } = libraries.en

const byId = new Map([...libraries.en.hymns, ...libraries.mr.hymns].map((h) => [h.n, h]))
export const hymnByNumber = (n: number): Hymn | undefined => byId.get(n)
/** Other settings of the same hymn text with a different tune. */
export const alternatives = (h: Hymn): Hymn[] => libraries[h.lang].hymns.filter((x) => x.id === h.id && x.n !== h.n)
export const duplicateIds = new Set([...byId.values()].filter((h) => alternatives(h).length).map((h) => h.id))
