import { useCallback, useEffect, useRef, useState } from 'react'
import abcjs from 'abcjs'
import { alternatives, hymnByNumber } from '../data/hymns'
import { abcUrl, createPlayer, unlockAudio, type Player } from '../lib/audio'
import { devanagariNumber, displayLines } from '../lib/text'
import { stripAbcCredits, stripAbcText } from '../lib/abc'
import { shareText } from '../lib/share'
import { Divider, PauseIcon, PlayIcon, roman } from './Ornament'
import { STORE_URL } from '../lib/ids'
import { useApp } from '../state'
import type { Hymn } from '../types'

const share = (h: Hymn) =>
  shareText(h.title, `${h.title}\n\n${displayLines(h.lang, h.verses[0]).join('\n')}\n\nHymns Daily: ${STORE_URL}`)

export function HymnDetail({ n, autoplay, onBack }: { n: number; autoplay: boolean; onBack(): void }) {
  const { data, setSettings, toggleFavourite, openHymn, audioPlaying, t } = useApp()
  const hymn = hymnByNumber(n)
  const { fontSize, instrument } = data.settings
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [tempo, setTempo] = useState(100)
  const [transpose, setTranspose] = useState(0)
  const [showMusic, setShowMusic] = useState(false)
  const abcRef = useRef<string | null>(null)
  const playerRef = useRef<Player | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const loadAbc = useCallback(async (file: string): Promise<string> => {
    abcRef.current ??= await (await fetch(abcUrl(file))).text()
    return abcRef.current
  }, [])

  const dispose = useCallback(() => {
    playerRef.current?.dispose()
    playerRef.current = null
    audioPlaying.current = false
    setPlaying(false)
  }, [audioPlaying])

  const toggle = useCallback(async () => {
    if (!hymn?.abcFile) return
    unlockAudio() // must run synchronously inside the tap, before any await
    const p = playerRef.current
    if (p?.isPlaying()) { p.pause(); audioPlaying.current = false; setPlaying(false); return }
    try {
      setError('')
      if (p) { await p.play() } else {
        setLoading(true)
        const abc = await loadAbc(hymn.abcFile)
        const np = await createPlayer({ abc, instrument, tempoPct: tempo, transpose, onEnd: () => { audioPlaying.current = false; setPlaying(false); playerRef.current = null } })
        playerRef.current = np
        await np.play()
      }
      audioPlaying.current = true
      setPlaying(true)
    } catch (e) {
      console.warn(e)
      setError(t.audioError)
    } finally {
      setLoading(false)
    }
  }, [hymn, instrument, tempo, transpose, loadAbc, audioPlaying, t])

  // Changing tempo/transpose/instrument/hymn rebuilds the synth on next Play.
  useEffect(() => dispose, [n, tempo, transpose, instrument, dispose])
  useEffect(() => { if (autoplay) void toggle() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Sheet music is parsed/rendered lazily only when requested.
  useEffect(() => {
    if (!showMusic || !hymn?.abcFile || !sheetRef.current) return
    let cancelled = false
    void loadAbc(hymn.abcFile).then((abc) => { if (!cancelled && sheetRef.current) { const score = stripAbcCredits(abc); abcjs.renderAbc(sheetRef.current, hymn.lang === 'en' ? score : stripAbcText(score), { responsive: 'resize', add_classes: true }) } })
    return () => { cancelled = true }
  }, [showMusic, hymn, loadAbc])

  if (!hymn) return <div className="screen pad"><button onClick={onBack}>{t.back}</button><p>{t.notFound}</p></div>
  const fav = data.favourites.includes(n)
  const alts = alternatives(hymn)

  return (
    <div className="screen detail">
      <header className="bar">
        <button aria-label={t.back} onClick={onBack}>←</button>
        <span className="bartitle">{t.numberLabel(hymn.number)}</span>
        <button aria-label={fav ? t.removeFavourite : t.addFavourite} aria-pressed={fav} className={fav ? 'heart on' : 'heart'} onClick={() => toggleFavourite(n)}>{fav ? '♥' : '♡'}</button>
        <button aria-label={t.share} onClick={() => void share(hymn).then((r) => setNotice(r === 'copied' ? t.copied : r === 'failed' ? t.shareFailed : ''))}>{t.share}</button>
      </header>
      <div className="scroll pad">
        {notice && <p role="status" className="muted">{notice}</p>}
        <h1 lang={hymn.lang}>{hymn.title}</h1>
        <Divider />
        {alts.length > 0 && (
          <p className="muted">{t.tuneLabel(hymn.tune)}. {t.alsoSetTo} {alts.map((a) => <button key={a.n} className="link" onClick={() => openHymn(a.n)}>{a.tune}</button>)}</p>
        )}
        <section className="player" aria-label={t.audioPlayer}>
          {hymn.abcFile && (
            <>
              <button className={playing ? 'primary playbtn on' : 'primary playbtn'} disabled={loading} onClick={() => void toggle()}>{loading ? <span>…</span> : playing ? <PauseIcon /> : <PlayIcon />}<span className="sr">{loading ? t.loading : playing ? t.pause : t.play}</span></button>
              <label>{t.tempo(tempo)}<input type="range" min={50} max={130} step={5} value={tempo} onChange={(e) => setTempo(+e.target.value)} /></label>
              <div className="transpose" role="group" aria-label={t.transpose}>
                <button aria-label={t.down} disabled={transpose <= -3} onClick={() => setTranspose(transpose - 1)}>−</button>
                <span>{t.key(transpose > 0 ? `+${transpose}` : String(transpose))}</span>
                <button aria-label={t.up} disabled={transpose >= 3} onClick={() => setTranspose(transpose + 1)}>+</button>
              </div>
            </>
          )}
          <label>{t.textSize}<input type="range" min={16} max={36} value={fontSize} onChange={(e) => setSettings({ fontSize: +e.target.value })} /></label>
        </section>
        {error && <p role="alert" className="error">{error}</p>}
        <article className="lyrics" lang={hymn.lang} style={{ fontSize }}>
          {hymn.verses.map((v, i) => (
            <div key={i}>
              <p className="verse"><span className="vnum" aria-label={t.verseLabel(i + 1)}>{hymn.lang === 'en' ? roman(i + 1) : devanagariNumber(i + 1)}</span>{displayLines(hymn.lang, v).map((l, j) => <span key={j} className="vline">{l}</span>)}</p>
              {hymn.refrain && <p className="refrain">{displayLines(hymn.lang, hymn.refrain).map((l, j) => <span key={j} className="vline">{l}</span>)}</p>}
            </div>
          ))}
        </article>
        {hymn.abcFile && <button onClick={() => setShowMusic(!showMusic)}>{showMusic ? t.hideMusic : t.showMusic}</button>}
        {showMusic && <div ref={sheetRef} className="sheet" />}
        <footer className="credits">
          {hymn.scripture && <p>{t.scripture(hymn.scripture)}</p>}
          <p>{hymn.credit.replace(/\s*This score is a part of.*$/, '')}</p>
          {hymn.source && <p>{t.textFrom(hymn.source)}</p>}
          {hymn.abcFile && <p>{hymn.lang === 'en' ? 'Open Hymnal Project (public domain)' : t.tuneLabel('Open Hymnal Project (public domain)')}</p>}
        </footer>
      </div>
    </div>
  )
}
