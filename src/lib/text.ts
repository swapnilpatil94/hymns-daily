import type { Language } from '../types'

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' }

export const decodeEntities = (s: string): string => s.replace(/&(?:amp|lt|gt|quot|nbsp|#39);/g, (m) => ENTITIES[m] ?? m)

/** Tidy a raw verse/refrain string: decode entities, fix spacing after punctuation, collapse whitespace. */
export function formatVerse(raw: string): string {
  return decodeEntities(raw)
    // Leftovers from the ABC lyric source: stray syllable markers and dashes written as "word- Word" or "word\-word".
    .replace(/[_*|~]/g, '')
    .replace(/heavy\\-\s*hearted/g, 'heavy-hearted')
    .replace(/(\w)\\-\s*/g, '$1 — ')
    .replace(/\b(Ho|i|clean)- (ly|dol|sing)\b/g, '$1$2')
    .replace(/(\w)- (?=[A-Z])/g, '$1 — ')
    .replace(/\s+/g, ' ')
    .replace(/([,;:!?.])(?=[A-Za-z])/g, '$1 ')
    .replace(/\s+([,;:!?.])/g, '$1')
    .trim()
}

/** Split a verse into display lines at sentence/clause punctuation followed by a capital letter (hymn line starts). */
export function verseLines(raw: string): string[] {
  return formatVerse(raw)
    .split(/(?<=[,;:!?.])\s+(?=[A-Z])/)
    .map((l) => l.trim())
    .filter(Boolean)
}

/** "1corinthians 13:4" -> "1 Corinthians 13:4"; "psalms 23:1" -> "Psalms 23:1". */
export function formatRef(ref: string): string {
  const m = /^(\d?)\s*([a-z]+(?:\s+of\s+[a-z]+)?)\s+(.+)$/i.exec(ref.trim())
  if (!m) return ref
  const [, num, book, rest] = m
  const name = book
    .split(/\s+/)
    .map((w) => (w === 'of' ? w : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join(' ')
  return `${num ? num + ' ' : ''}${name} ${rest}`
}

export const WEB_ATTRIBUTION = 'World English Bible (Public Domain)'
export const IRV_ATTRIBUTION = 'इंडियन रीवाइज्ड वर्जन (IRV) - मराठी © 2017, 2019 Bridge Connectivity Solutions · CC BY-SA 4.0'

/** Display lines of a verse or refrain. Marathi records keep the printed line breaks; English lines are inferred. */
export const displayLines = (lang: Language, text: string): string[] =>
  lang === 'en' ? verseLines(text) : text.split('\n').filter(Boolean)

/** ASCII digits to Devanagari digits: 12 -> १२. */
export const devanagariNumber = (n: number): string => String(n).replace(/\d/g, (d) => String.fromCharCode(0x966 + Number(d)))

/** Fold spellings that Marathi readers treat as the same word, so either one finds the hymn. Input must be NFD. */
function foldDevanagari(s: string): string {
  return s
    .replace(/[़‌‍]/g, '') // nukta and zero-width (non-)joiners
    .replace(/ी/g, 'ि').replace(/ू/g, 'ु') // long and short i / u vowel signs
    .replace(/ई/g, 'इ').replace(/ऊ/g, 'उ') // long and short independent I / U
    .replace(/ँ/g, 'ं') // chandrabindu -> anusvara
    // A nasal conjunct before a consonant of its own row is also written as anusvara (संत / सन्त).
    .replace(/(?:ङ्(?=[क-घ])|ञ्(?=[च-झ])|ण्(?=[ट-ढ])|न्(?=[त-ध])|म्(?=[प-भ]))/g, 'ं')
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966))
}

/** Lowercase, strip Latin diacritics and punctuation, fold Devanagari spelling variants, collapse whitespace. */
export function normalize(s: string): string {
  return foldDevanagari(decodeEntities(s).normalize('NFD').replace(/[̀-ͯ]/g, ''))
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ')
    .replace(/ं(?!\S)/g, '') // old spelling puts an anusvara on many word endings
    .replace(/\s+/g, ' ')
    .trim()
}
