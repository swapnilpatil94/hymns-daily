import { useDeferredValue, useMemo, useState } from 'react'
import { libraries } from '../data/hymns'
import { azLetter, search } from '../lib/search'
import { normalize } from '../lib/text'
import { HymnRow } from './HymnRow'
import { VirtualList } from './VirtualList'
import { useApp } from '../state'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const marathiOrder = new Intl.Collator('mr')

export function HymnList() {
  const { lang, t } = useApp()
  const { hymns, searchIndex, categories, topics } = libraries[lang]
  const alpha = useMemo(() => [...hymns].sort((a, b) => lang === 'mr' ? marathiOrder.compare(a.title, b.title) : normalize(a.title).localeCompare(normalize(b.title))), [hymns, lang])
  const letters = useMemo(() => lang === 'en' ? LETTERS : [...new Set(alpha.map(azLetter))], [alpha, lang])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const [topic, setTopic] = useState('')
  const [sort, setSort] = useState<'num' | 'az'>('num')
  const [jump, setJump] = useState<number | null>(null)
  const dq = useDeferredValue(q)

  const results = useMemo(() => {
    const found = search(searchIndex, dq, { category: category || undefined, topic: topic || undefined })
    if (dq.trim() || sort === 'num') return found
    const set = new Set(found)
    return alpha.filter((h) => set.has(h))
  }, [dq, category, topic, sort, searchIndex, alpha])

  const showIndex = sort === 'az' && !dq.trim()
  return (
    <div className="screen list">
      <div className="filters">
        <input type="search" inputMode="search" placeholder={t.searchPlaceholder(hymns.length)} aria-label={t.searchLabel} value={q} onChange={(e) => setQ(e.target.value)} />
        <div className={topics.length ? 'chips' : 'chips notopics'}>
          <select aria-label={t.categoryLabel} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">{t.allCategories}</option>
            {categories.map((c) => <option key={c} value={c}>{t.category(c)}</option>)}
          </select>
          {topics.length > 0 && (
            <select aria-label={t.topicLabel} value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">{t.allTopics}</option>
              {topics.map((x) => <option key={x} value={x}>{x}</option>)}
            </select>
          )}
          <button onClick={() => setSort(sort === 'num' ? 'az' : 'num')}>{sort === 'num' ? `${t.num(1)}-${t.num(hymns.length)}` : t.azSort}</button>
        </div>
        <p className="muted count">{t.count(results.length)}</p>
      </div>
      <div className="listwrap">
        <VirtualList className="vlist" items={results} rowHeight={64} scrollToIndex={jump} render={(h) => <HymnRow hymn={h} />} />
        {showIndex && (
          <div className="azindex" aria-label={t.azIndex}>
            {letters.map((l) => (
              <button key={l} onClick={() => { const i = results.findIndex((h) => lang === 'mr' ? marathiOrder.compare(azLetter(h), l) >= 0 : azLetter(h) >= l); setJump(i < 0 ? results.length - 1 : i) ; setTimeout(() => setJump(null), 50) }}>{l}</button>
            ))}
          </div>
        )}
      </div>
      {results.length === 0 && <p className="empty">{t.noMatch}</p>}
    </div>
  )
}
