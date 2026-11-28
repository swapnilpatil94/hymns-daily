/** Remove the English title, lyrics and text blocks so the sheet music can sit under a hymn in another language. */
export function stripAbcText(abc: string): string {
  return abc
    .replace(/^%%begintext[\s\S]*?^%%endtext.*(?:\r?\n|$)/gm, '')
    .replace(/^(?:[wWT]:|%%(?:text|center)\b).*(?:\r?\n|$)/gm, '')
}
