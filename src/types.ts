export type Language = 'en' | 'mr'

export interface Hymn {
  lang: Language
  /** Unique id across languages (stored in favourites and recents). */
  n: number
  /** Number shown to the user, counted within its language. */
  number: number
  id: string
  tune: string
  title: string
  credit: string
  author: string
  composer: string
  category: string
  topics: string[]
  scripture: string
  meter: string
  verses: string[]
  refrain: string
  /** Missing when the hymn is text only. */
  abcFile?: string
  /** Marathi only: where the text was typed from and who wrote it. */
  source?: string
}

export interface Verse {
  ref: string
  text: string
}

export type ThemePref = 'light' | 'dark' | 'system'
export type Instrument = 'organ' | 'piano'

export interface Settings {
  theme: ThemePref
  fontSize: number
  reminder: string | null // "HH:MM" local time, null = off
  instrument: Instrument
  language: Language
}

export interface AdState {
  sessions: number
  opensSinceAd: number
  lastAdAt: number // epoch ms, 0 = never
  adFreeUntil: number // epoch ms (optional rewarded 24h)
}
