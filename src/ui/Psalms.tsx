import { useEffect, useState } from 'react'
import { PSALM_COUNT, loadPsalms, type Psalm } from '../lib/psalms'
import { shareText } from '../lib/share'
import { IRV_ATTRIBUTION, devanagariNumber } from '../lib/text'
import { STORE_URL } from '../lib/ids'
import { useApp } from '../state'
import { Divider } from './Ornament'

const NUMBERS = Array.from({ length: PSALM_COUNT }, (_, i) => i + 1)
const verseNumber = (v: string) => v.replace(/\d+/g, (d) => devanagariNumber(Number(d)))
const plain = (p: Psalm) => [p.title, ...p.verses.map((v) => `${verseNumber(v.v)} ${v.lines.join(' ')}`)].filter(Boolean).join('\n')

export function PsalmList({ onOpen }: { onOpen(n: number): void }) {
  const { t } = useApp()
  return (
    <div className="screen pad psalms">
      <h2>{t.psalmsSection}</h2>
      <div className="psgrid">
        {NUMBERS.map((n) => <button key={n} aria-label={t.psalm(n)} onClick={() => onOpen(n)}>{t.num(n)}</button>)}
      </div>
    </div>
  )
}

export function PsalmReader({ n, onBack, onGo }: { n: number; onBack(): void; onGo(n: number): void }) {
  const { data, setSettings, t } = useApp()
  const { fontSize } = data.settings
  const [psalm, setPsalm] = useState<Psalm>()
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let dead = false
    loadPsalms().then((all) => { if (!dead) setPsalm(all[n - 1]) }).catch(() => { if (!dead) setNotice(t.loadError) })
    return () => { dead = true }
  }, [n, t])

  const share = () => {
    if (!psalm) return
    const title = t.psalm(n)
    // The licence asks for the credit to travel with the text.
    void shareText(title, `${title}\n\n${plain(psalm)}\n\n${IRV_ATTRIBUTION}\n\nHymns Daily: ${STORE_URL}`)
      .then((r) => setNotice(r === 'copied' ? t.copied : r === 'failed' ? t.shareFailed : ''))
  }

  return (
    <div className="screen detail">
      <header className="bar">
        <button aria-label={t.back} onClick={onBack}>←</button>
        <span className="bartitle">{t.psalmsSection}</span>
        <button aria-label={t.share} disabled={!psalm} onClick={share}>{t.share}</button>
      </header>
      <div className="scroll pad">
        {notice && <p role="status" className="muted">{notice}</p>}
        <h1>{t.psalm(n)}</h1>
        <Divider />
        <label className="pssize">{t.textSize}<input type="range" min={16} max={36} value={fontSize} onChange={(e) => setSettings({ fontSize: +e.target.value })} /></label>
        {psalm && (
          <article className="lyrics psalmtext" lang="mr" style={{ fontSize }}>
            {psalm.title && <p className="muted">{psalm.title}</p>}
            {psalm.verses.map((v) => (
              <p key={v.v}><sup>{verseNumber(v.v)}</sup>{v.lines.map((line, i) => <span key={i} className="vline">{line}</span>)}</p>
            ))}
          </article>
        )}
        <div className="actions">
          <button disabled={n <= 1} onClick={() => onGo(n - 1)}>{t.previous}</button>
          <button disabled={n >= PSALM_COUNT} onClick={() => onGo(n + 1)}>{t.next}</button>
        </div>
        <footer className="credits"><p>{IRV_ATTRIBUTION}</p></footer>
      </div>
    </div>
  )
}
