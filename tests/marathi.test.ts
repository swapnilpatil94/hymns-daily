import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import abcjs from 'abcjs'
import records from '../src/data/hymns.mr.json'
import drafts from '../content/marathi/drafts.json'
import { hymns, marathiVerses, verses } from '../src/data/hymns'
import { stripAbcCredits, stripAbcText } from '../src/lib/abc'
import { strings } from '../src/lib/i18n'
import { MR_ID_OFFSET, buildMarathi, clearanceProblems, type MarathiRecord } from '../src/lib/marathi'
import { azLetter, buildIndex, search } from '../src/lib/search'
import { countAksharas, importTyped, parseTyped, typingWarnings } from '../src/lib/marathiTyping'
import { sanitize } from '../src/lib/store'
import { devanagariNumber, displayLines, normalize } from '../src/lib/text'

// Placeholder sentences written for these tests. They are not hymn text.
const sample: MarathiRecord = {
  n: 7, id: 'mr-sample', title: 'चाचणी शीर्षक',
  verses: [['ही पहिली चाचणी ओळ आहे', 'ही दुसरी चाचणी ओळ आहे'], ['संत आणि सन्त हे दोन्ही शब्द']],
  refrain: ['ही ध्रुवपदाची चाचणी ओळ'], category: 'MORNING',
  source: { book: 'Test book', number: 12, printed: 1878 },
  contributors: [{ name: 'Test Person', role: 'Translator', died: 1865 }],
  englishNumber: 25, tuneChecked: false, proofreadBy: 'TP',
}
const problems = (over: Partial<MarathiRecord>) => clearanceProblems({ ...sample, ...over }, hymns)

describe('Marathi content', () => {
  it('every shipped record is cleared and uniquely numbered', () => {
    const shipped = records as MarathiRecord[]
    for (const r of shipped) expect(clearanceProblems(r, hymns), `record ${r.n}`).toEqual([])
    expect(new Set(shipped.map((r) => r.n)).size).toBe(shipped.length)
  })
  it('drafts point at real tunes and categories, and cannot ship while empty', () => {
    for (const r of drafts as MarathiRecord[]) {
      expect(hymns.some((h) => h.n === r.englishNumber && h.category === r.category), `draft ${r.n}`).toBe(true)
    }
    expect(buildMarathi((drafts as MarathiRecord[]).filter((r) => !r.title), hymns)).toEqual([])
  })
  it('accepts a complete record', () => expect(problems({})).toEqual([]))
  it('rejects anything not cleared', () => {
    const who = { name: 'X', role: 'Translator' }
    expect(problems({ contributors: [{ ...who, died: null }] })).not.toEqual([])
    expect(problems({ contributors: [{ ...who, died: 1956 }] })).not.toEqual([])
    expect(problems({ contributors: [] })).not.toEqual([])
    expect(problems({ source: { ...sample.source, printed: 1931 } })).not.toEqual([])
    expect(problems({ proofreadBy: ' ' })).not.toEqual([])
    expect(problems({ title: 'Latin title' })).not.toEqual([])
    expect(problems({ verses: [] })).not.toEqual([])
    expect(buildMarathi([{ ...sample, proofreadBy: '' }], hymns)).toEqual([])
  })
  it('builds hymns with their own ids, kept line breaks, and audio only after a tune check', () => {
    const [h] = buildMarathi([sample], hymns)
    expect(h).toMatchObject({ lang: 'mr', n: MR_ID_OFFSET + 7, number: 7, abcFile: undefined })
    expect(displayLines('mr', h.verses[0])).toHaveLength(2)
    expect(buildMarathi([{ ...sample, tuneChecked: true }], hymns)[0].abcFile).toBe(hymns[24].abcFile)
    expect(azLetter(h)).toBe('च')
  })
})

describe('Devanagari search', () => {
  const index = buildIndex(buildMarathi([sample, { ...sample, n: 8, id: 'mr-other', title: 'दुसरे शीर्षक', verses: [['वेगळा मजकूर']], refrain: [] }], hymns))
  const found = (q: string) => search(index, q).map((h) => h.number)
  it('finds by title and by words in the text', () => {
    expect(found('चाचणी शीर्षक')).toEqual([7])
    expect(found('वेगळा')).toEqual([8])
  })
  it('returns nothing, not everything, for a word that is absent', () => {
    expect(found('अनुपस्थित')).toEqual([])
    expect(found('zzzz')).toEqual([])
  })
  it('accepts Devanagari and ASCII numbers', () => {
    expect(found(devanagariNumber(8))[0]).toBe(8)
    expect(found('8')[0]).toBe(8)
  })
  it('folds common spelling variants', () => {
    expect(normalize('गीतें')).toBe(normalize('गीते'))
    expect(normalize('संत')).toBe(normalize('सन्त'))
    expect(normalize('शीर्षक')).toBe(normalize('शिर्षक'))
    expect(normalize('दुसरी, ओळ।')).toBe(normalize('दूसरी ओळ'))
    expect(normalize('म्हणा')).toContain('म्ह')
  })
})

describe('Marathi interface', () => {
  it('translates every category', () => {
    for (const c of new Set(hymns.map((h) => h.category))) expect(strings.mr.category(c), c).toMatch(/[ऀ-ॿ]/)
  })
  it('keeps a stored language choice and rejects others', () => {
    expect(sanitize({ settings: { language: 'mr' } }).settings.language).toBe('mr')
    expect(sanitize({ settings: { language: 'xx' } }).settings.language).toBe('en')
  })
  it('removes English text from every score without breaking it', () => {
    for (const file of readdirSync('public/abc')) {
      const out = stripAbcText(readFileSync(`public/abc/${file}`, 'utf8'))
      expect(out, file).not.toMatch(/^(?:[wWT]:|%%(?:begintext|text|center)\b)/m)
      expect(abcjs.parseOnly(out)[0].lines.some((l) => 'staff' in l), file).toBe(true)
    }
  })
})

describe('typing files', () => {
  it('counts syllables', () => {
    const words: [string, number][] = [['नमुना', 3], ['प्रार्थना', 3], ['स्तुती', 2], ['संत', 2], ['ऱ्हस्व', 2], ['आणि', 2], ['ओळ आहे ।', 4]]
    for (const [word, n] of words) expect(countAksharas(word), word).toBe(n)
  })
  const typed = ['# comment', 'syllables: 4 4', 'proofread_by: TP', 'tune_checked: no', 'title: चाचणी शीर्षक', '[verse]', '१ नमुना ओळ |', 'नमुना ओळ ||', '[refrain]', 'चाचणी ओळ'].join('\r\n')
  it('reads titles, verses and refrains, tidying verse numbers and dandas', () => {
    const t = parseTyped(typed)
    expect(t).toMatchObject({ title: 'चाचणी शीर्षक', proofreadBy: 'TP', refrain: ['चाचणी ओळ'] })
    expect(t.verses).toEqual([['नमुना ओळ ।', 'नमुना ओळ ॥']])
  })
  it('warns about lines whose count looks wrong', () => {
    expect(typingWarnings(parseTyped(typed))).toEqual(['verse 1 line 1: 5 syllables, expected 4', 'verse 1 line 2: 5 syllables, expected 4'])
  })
  it('imports only finished, proofread text', () => {
    const draft = { ...sample, title: '', verses: [], refrain: [], proofreadBy: '' }
    const run = (text?: string) => importTyped([draft], () => text, hymns)
    expect(run(undefined).rows[0].state).toBe('empty')
    expect(run(typed.replace('proofread_by: TP', 'proofread_by:')).records).toEqual([])
    expect(run(typed).records).toHaveLength(1)
    expect(run(typed).records[0].tuneChecked).toBe(false)
    expect(run(typed.replace('tune_checked: no', 'tune_checked: 25')).records[0].tuneChecked).toBe(true)
  })
  it('has an unfilled or valid file for every draft', () => {
    for (const d of drafts as MarathiRecord[]) {
      const t = parseTyped(readFileSync(`content/marathi/typing/${d.source.number}.txt`, 'utf8'))
      expect(t.syllables.length, `${d.source.number}`).toBeGreaterThan(0)
    }
  })
})

describe('Marathi verse of the day', () => {
  it('has one clean verse for every English reference', () => {
    expect(marathiVerses).toHaveLength(verses.length)
    marathiVerses.forEach((v, i) => {
      const chapterVerse = verses[i].ref.split(' ').pop()!.replace(/\d/g, (d) => devanagariNumber(Number(d)))
      expect(v.ref.endsWith(` ${chapterVerse}`), v.ref).toBe(true)
      expect(v.text, v.ref).toMatch(/[\u0900-\u097f]/)
      expect(v.text, v.ref).not.toMatch(/[\\|A-Za-z]/)
    })
  })
})

describe('sheet music header', () => {
  it('drops composer and source lines from every score and keeps it playable', () => {
    for (const file of readdirSync('public/abc')) {
      const out = stripAbcCredits(readFileSync(`public/abc/${file}`, 'utf8'))
      expect(out, file).not.toMatch(/^[CS]:/m)
      expect(abcjs.parseOnly(out)[0].lines.some((l) => 'staff' in l), file).toBe(true)
    }
  })
})
