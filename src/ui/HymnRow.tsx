import type { Hymn } from '../types'
import { duplicateIds } from '../data/hymns'
import { useApp } from '../state'

export function HymnRow({ hymn }: { hymn: Hymn }) {
  const { openHymn, data, t } = useApp()
  const fav = data.favourites.includes(hymn.n)
  return (
    <button className="row" onClick={() => openHymn(hymn.n)}>
      <span className="num">{t.num(hymn.number)}</span>
      <span className="rowtext">
        <span className="rowtitle" lang={hymn.lang}>{hymn.title}</span>
        <span className="rowsub">{duplicateIds.has(hymn.id) && hymn.tune ? t.tuneLabel(hymn.tune) : t.category(hymn.category)}</span>
      </span>
      {fav && <span aria-label={t.favourite} className="heart">♥</span>}
    </button>
  )
}
