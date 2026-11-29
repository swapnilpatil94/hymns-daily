import { useMemo, useRef, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import { libraryFor, marathiVerses, verses } from '../data/hymns'
import { hymnOfDay, verseOfDay } from '../lib/rotation'
import { IRV_ATTRIBUTION, WEB_ATTRIBUTION, displayLines, formatRef } from '../lib/text'
import { STORE_URL } from '../lib/ids'
import { useApp } from '../state'
import { Cross, Divider } from './Ornament'

/** Website-only intro video. Not rendered in the Android app (the file is not even bundled there).
 * Pages serves it without byte-range support, which iPhone Safari needs for <video src>, so on tap we
 * fetch the ~2 MB file ourselves and play it from a blob: URL (allowed by the CSP media-src). */
function WebPromo() {
  const [src, setSrc] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)
  if (Capacitor.isNativePlatform()) return null
  const load = async () => {
    setBusy(true); setErr(false)
    try {
      const r = await fetch('/promo/hymns-daily-promo.mp4')
      if (!r.ok) throw new Error(String(r.status))
      setSrc(URL.createObjectURL(await r.blob()))
      setTimeout(() => void ref.current?.play().catch(() => {}), 50)
    } catch { setErr(true) } finally { setBusy(false) }
  }
  return (
    <section className="webpromo" aria-label="Hymns Daily introduction video">
      {src ? (
        <video ref={ref} controls playsInline src={src} poster="/promo/poster.jpg" />
      ) : (
        <button className="promoposter" onClick={() => void load()} disabled={busy} aria-label="Play the introduction video">
          <img src="/promo/poster.jpg" alt="" />
          <span className="promoplay">{busy ? '…' : '▶'}</span>
        </button>
      )}
      {err && <p className="muted" role="alert">The video could not load. Please try again.</p>}
      <p className="muted"><a href={STORE_URL} target="_blank" rel="noreferrer">Get the Android app on Google Play</a>. This site works offline too: add it to your home screen.</p>
    </section>
  )
}

export function Today() {
  const { openHymn, data, lang, t } = useApp()
  const { hymn, verse } = useMemo(() => {
    const d = new Date()
    return { hymn: hymnOfDay(libraryFor(lang).hymns, d), verse: verseOfDay(lang === 'mr' ? marathiVerses : verses, d) }
  }, [lang])
  const streak = data.streak.count
  return (
    <div className="screen pad">
      <header className="hero">
        <Cross />
        <h1>Hymns Daily</h1>
        <p className="tagline">{t.tagline}</p>
        <p className="muted streak" aria-live="polite">{streak > 0 ? t.streak(streak) : t.welcome}</p>
      </header>
      <WebPromo />
      <Divider />
      <section className="card hymncard">
        <h2 className="eyebrow">{t.hymnOfDay}</h2>
        <h3 lang={hymn.lang}>{hymn.title}</h3>
        <p className="muted">{t.category(hymn.category)} · {t.numberLabel(hymn.number)}</p>
        <p className="preview" lang={hymn.lang}>{displayLines(hymn.lang, hymn.verses[0]).slice(0, 2).join(' ')}</p>
        <div className="actions">
          {hymn.abcFile && <button className="primary" onClick={() => openHymn(hymn.n, true)}>{t.play}</button>}
          <button className={hymn.abcFile ? undefined : 'primary'} onClick={() => openHymn(hymn.n)}>{t.read}</button>
        </div>
      </section>
      <section className="window">
        <h2 className="eyebrow">{t.verseOfDay}</h2>
        <blockquote lang={lang}>{verse.text}</blockquote>
        <p className="muted" lang={lang}>{lang === 'mr' ? `${verse.ref} · ${IRV_ATTRIBUTION}` : `${formatRef(verse.ref)} · ${WEB_ATTRIBUTION}`}</p>
      </section>
    </div>
  )
}
