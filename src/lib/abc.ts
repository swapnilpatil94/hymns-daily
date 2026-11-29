/** Remove the English title, lyrics and text blocks so the sheet music can sit under a hymn in another language. */
export function stripAbcText(abc: string): string {
  return abc
    .replace(/^%%begintext[\s\S]*?^%%endtext.*(?:\r?\n|$)/gm, '')
    .replace(/^(?:[wWT]:|%%(?:text|center)\b).*(?:\r?\n|$)/gm, '')
}

/** Remove composer, source and subtitle header lines (all but the first title): they are wider than a phone screen, and the credits are shown under the hymn. */
export function stripAbcCredits(abc: string): string {
  let titles = 0
  return abc.replace(/^[CST]:.*(?:\r?\n|$)/gm, (line) => (line.startsWith('T:') && ++titles === 1 ? line : ''))
}
