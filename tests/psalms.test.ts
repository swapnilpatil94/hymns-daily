import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import type { Psalm } from '../src/lib/psalms'
import { strings } from '../src/lib/i18n'

const { psalms } = JSON.parse(readFileSync('public/psalms-mr.json', 'utf8')) as { psalms: Psalm[] }

describe('Marathi Psalms', () => {
  it('has all 150 in order with the usual 2461 verses', () => {
    expect(psalms.map((p) => p.n)).toEqual(Array.from({ length: 150 }, (_, i) => i + 1))
    expect(psalms.flatMap((p) => p.verses)).toHaveLength(2461)
    expect(psalms[118].verses).toHaveLength(176)
  })
  it('holds clean Devanagari text with no markup left over', () => {
    for (const p of psalms) {
      for (const text of [p.title, ...p.verses.flatMap((v) => v.lines)]) expect(text, `psalm ${p.n}`).not.toMatch(/[\\|A-Za-z]/)
      for (const v of p.verses) expect(v.lines.join(' '), `psalm ${p.n}:${v.v}`).toMatch(/[ऀ-ॿ]/)
    }
  })
  it('is labelled in Marathi', () => expect(strings.mr.psalm(23)).toBe('स्तोत्र २३'))
})
