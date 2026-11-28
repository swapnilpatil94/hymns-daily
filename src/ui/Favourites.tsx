import { hymnByNumber } from '../data/hymns'
import { useApp } from '../state'
import { HymnRow } from './HymnRow'
import type { Hymn } from '../types'

const toHymns = (ns: number[]): Hymn[] => ns.map(hymnByNumber).filter((h): h is Hymn => !!h)

export function Favourites() {
  const { data, t } = useApp()
  const favs = toHymns(data.favourites)
  const recents = toHymns(data.recents)
  return (
    <div className="screen pad">
      <h1>{t.favourites}</h1>
      {favs.length ? favs.map((h) => <HymnRow key={h.n} hymn={h} />) : <p className="empty">{t.noFavourites}</p>}
      <h1>{t.recents}</h1>
      {recents.length ? recents.map((h) => <HymnRow key={h.n} hymn={h} />) : <p className="empty">{t.noRecents}</p>}
    </div>
  )
}
