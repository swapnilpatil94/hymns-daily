import { useCallback, useEffect, useState } from 'react'
import { AppProvider, loadStore, useApp } from './state'
import { showBanner } from './lib/ads'
import type { Persisted } from './lib/store'
import { Today } from './ui/Today'
import { HymnList } from './ui/HymnList'
import { HymnDetail } from './ui/HymnDetail'
import { Favourites } from './ui/Favourites'
import { Settings } from './ui/Settings'
import { icons } from './ui/Ornament'
import { PsalmList, PsalmReader } from './ui/Psalms'

type Tab = 'today' | 'hymns' | 'favs' | 'settings'
const TABS: Tab[] = ['today', 'hymns', 'favs', 'settings']
const TAB_BAR_DP = 64

/** `psalms` remembers which half of the Hymns tab is showing; `psalm` is the one being read. */
interface Route { tab: Tab; hymn: number | null; autoplay: boolean; psalms: boolean; psalm: number | null }

function Shell({ route, setRoute, openPsalm }: { route: Route; setRoute(r: Route): void; openPsalm(n: number): void }) {
  const { data, adsEnabled, lang, t } = useApp()
  const { theme } = data.settings
  const psalm = lang === 'mr' ? route.psalm : null // the Psalms are Marathi only
  const inDetail = route.hymn !== null || psalm !== null
  const bannerScreen = inDetail || route.tab === 'hymns'

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  // Adaptive banner on list + detail only. Lyrics scroll inside a container padded by the banner height.
  useEffect(() => {
    if (!adsEnabled || !bannerScreen) return
    let off = () => {}
    let dead = false
    void showBanner(inDetail ? 0 : TAB_BAR_DP, (px) => document.documentElement.style.setProperty('--banner-h', `${px}px`)).then((f) => { if (dead) f(); else off = f })
    return () => { dead = true; off() }
  }, [adsEnabled, bannerScreen, inDetail])

  return (
    <div className="app">
      <main className="main">
        {route.hymn !== null ? (
          <HymnDetail key={route.hymn} n={route.hymn} autoplay={route.autoplay} onBack={() => history.back()} />
        ) : psalm !== null ? (
          <PsalmReader key={psalm} n={psalm} onBack={() => history.back()} onGo={(n) => setRoute({ ...route, psalm: n })} />
        ) : route.tab === 'today' ? <Today />
        : route.tab === 'hymns' ? (
          <>
            {lang === 'mr' && (
              <div className="segments" role="group">
                {[false, true].map((on) => (
                  <button key={String(on)} className={route.psalms === on ? 'primary' : undefined} aria-pressed={route.psalms === on} onClick={() => setRoute({ ...route, psalms: on })}>{on ? t.psalmsSection : t.tabs.hymns}</button>
                ))}
              </div>
            )}
            {lang === 'mr' && route.psalms ? <PsalmList onOpen={openPsalm} /> : <HymnList />}
          </>
        )
        : route.tab === 'favs' ? <Favourites />
        : <Settings />}
      </main>
      {!inDetail && (
        <nav className="tabs" aria-label={t.mainNav}>
          {TABS.map((id) => (
            <button key={id} aria-current={route.tab === id} onClick={() => setRoute({ ...route, tab: id, hymn: null, autoplay: false, psalm: null })}>{icons[id]}<span>{t.tabs[id]}</span></button>
          ))}
        </nav>
      )}
    </div>
  )
}

export default function App() {
  const [initial, setInitial] = useState<Persisted | null>(null)
  const [route, setRoute] = useState<Route>({ tab: 'today', hymn: null, autoplay: false, psalms: false, psalm: null })

  useEffect(() => { void loadStore().then(setInitial) }, [])
  // Android hardware back / browser back leaves the hymn detail.
  useEffect(() => {
    const onPop = () => setRoute((r) => ({ ...r, hymn: null, autoplay: false, psalm: null }))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((n: number, autoplay: boolean) => {
    history.pushState({ hymn: n }, '')
    setRoute((r) => ({ ...r, hymn: n, autoplay, psalm: null }))
  }, [])
  const openPsalm = useCallback((n: number) => {
    history.pushState({ psalm: n }, '')
    setRoute((r) => ({ ...r, psalm: n }))
  }, [])

  if (!initial) return null
  return (
    <AppProvider initial={initial} onNavigate={navigate}>
      <Shell route={route} setRoute={setRoute} openPsalm={openPsalm} />
    </AppProvider>
  )
}
