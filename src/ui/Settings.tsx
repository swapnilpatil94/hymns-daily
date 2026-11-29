import { useState } from 'react'
import { openPrivacyOptions } from '../lib/ads'
import { buyRemoveAds, priceOfRemoveAds, restorePurchases, type BillingNotice } from '../lib/billing'
import { PRIVACY_POLICY_URL, STORE_URL } from '../lib/ids'
import { setDailyReminder } from '../lib/reminder'
import { WEB_ATTRIBUTION } from '../lib/text'
import { useApp } from '../state'
import { libraries } from '../data/hymns'
import { strings } from '../lib/i18n'
import type { Instrument, Language, ThemePref } from '../types'

export function Settings() {
  const { data, setSettings, lang, t } = useApp()
  const { theme, fontSize, reminder, instrument } = data.settings
  const [msg, setMsg] = useState('')
  const [about, setAbout] = useState(false)

  const changeReminder = async (time: string | null, s = t) => {
    const ok = await setDailyReminder(time, s.hymnOfDay, s.reminderBody)
    if (ok) { setSettings({ reminder: time }); setMsg(time ? s.reminderSet(time) : s.reminderOff) }
    else setMsg(s.noPermission)
  }

  const showBilling = (notice: BillingNotice) => setMsg(notice ? t[notice] : '')

  const changeLanguage = (language: Language) => {
    setSettings({ language })
    setMsg('')
    if (reminder !== null) void changeReminder(reminder, strings[language]) // reschedule so the notification text follows
  }

  return (
    <div className="screen pad settings">
      <h1>{t.settings}</h1>
      <label>{t.language} {lang === 'en' ? '/ भाषा' : '/ Language'}
        <select value={lang} onChange={(e) => changeLanguage(e.target.value as Language)}>
          <option value="en" lang="en">English</option><option value="mr" lang="mr">मराठी</option>
        </select>
      </label>
      <label>{t.theme}
        <select value={theme} onChange={(e) => setSettings({ theme: e.target.value as ThemePref })}>
          <option value="system">{t.themeSystem}</option><option value="light">{t.themeLight}</option><option value="dark">{t.themeDark}</option>
        </select>
      </label>
      <label>{t.instrument}
        <select value={instrument} onChange={(e) => setSettings({ instrument: e.target.value as Instrument })}>
          <option value="organ">{t.organ}</option><option value="piano">{t.piano}</option>
        </select>
      </label>
      <label>{t.textSizePx(fontSize)}
        <input type="range" min={16} max={36} value={fontSize} onChange={(e) => setSettings({ fontSize: +e.target.value })} />
      </label>
      <p className="sample" style={{ fontSize }}>{t.sample}</p>
      <label className="inline">
        <input type="checkbox" checked={reminder !== null} onChange={(e) => void changeReminder(e.target.checked ? reminder ?? '08:00' : null)} />
        {t.dailyReminder}
      </label>
      {reminder !== null && <label>{t.reminderTime}<input type="time" value={reminder} onChange={(e) => e.target.value && void changeReminder(e.target.value)} /></label>}

      <h2>{t.adsHeading}</h2>
      {data.adsRemoved ? <p>{t.adsRemoved}</p> : (
        <button className="primary" onClick={() => void buyRemoveAds().then(showBilling)}>{t.removeAds}{priceOfRemoveAds() ? ` (${priceOfRemoveAds()})` : ''}</button>
      )}
      <button onClick={() => void restorePurchases().then(showBilling)}>{t.restore}</button>
      <button onClick={() => void openPrivacyOptions().catch(() => setMsg(t.privacyAndroidOnly))}>{t.privacyOptions}</button>

      <h2>{t.about}</h2>
      <a href={PRIVACY_POLICY_URL} target="_blank" rel="noreferrer">{t.privacyPolicy}</a>
      <button onClick={() => window.open(STORE_URL, '_blank', 'noopener,noreferrer')}>{t.rate}</button>
      <button onClick={() => setAbout(!about)}>{about ? t.hideAbout : t.about}</button>
      {about && (
        <div className="card" lang="en">
          <p>Hymns Daily: Hymn Book Offline</p>
          <p>{libraries.mr.hymns.length > 0 ? 'English hymn texts and all music' : 'Hymn texts and music'}: Open Hymnal Project (public domain)</p>
          {libraries.mr.hymns.length > 0 && <p>Marathi hymn texts: public-domain printed hymnals, named under each hymn.</p>}
          <p>Scripture: World English Bible. {WEB_ATTRIBUTION}</p>
          <p>Marathi scripture: Indian Revised Version (IRV) Marathi, copyright © 2017, 2019 Bridge Connectivity Solutions, from eBible.org. Licensed CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0). Daily verses and the Psalms; footnotes, added headings and formatting removed.</p>
          <p>Instrument samples: FluidR3_GM soundfont by Frank Wen, via midi-js-soundfonts. Licensed CC BY 3.0 (creativecommons.org/licenses/by/3.0).</p>
          <p>Fonts: Cinzel, Cormorant Garamond and EB Garamond, licensed SIL OFL 1.1.</p>
          <p>Works fully offline. No account, no analytics.</p>
        </div>
      )}
      {msg && <p role="status" className="muted">{msg}</p>}
    </div>
  )
}
