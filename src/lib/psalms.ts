/** Marathi Psalms (IRV, CC BY-SA 4.0), bundled in public/ and read from the app's own files. */
export interface Psalm {
  n: number
  /** Superscription printed above the first verse, or ''. */
  title: string
  verses: { v: string; lines: string[] }[]
}

export const PSALM_COUNT = 150
let cache: Promise<Psalm[]> | undefined

export function loadPsalms(): Promise<Psalm[]> {
  cache ??= fetch(`${import.meta.env.BASE_URL}psalms-mr.json`)
    .then(async (r) => {
      if (!r.ok) throw new Error(String(r.status))
      return ((await r.json()) as { psalms: Psalm[] }).psalms
    })
    .catch((e) => { cache = undefined; throw e })
  return cache
}
