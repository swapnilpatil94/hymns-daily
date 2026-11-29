import { Capacitor, registerPlugin } from '@capacitor/core'

/** Implemented in android/.../SharePlugin.java. */
const NativeShare = registerPlugin<{ share(options: { title: string; text: string }): Promise<void> }>('NativeShare')

export type ShareOutcome = 'shared' | 'copied' | 'failed'

/** Share sheet where there is one, otherwise the clipboard. The caller tells the user about anything but 'shared'. */
export async function shareText(title: string, text: string): Promise<ShareOutcome> {
  try {
    if (Capacitor.isNativePlatform()) { await NativeShare.share({ title, text }); return 'shared' }
    if (navigator.share) { await navigator.share({ title, text }); return 'shared' }
    await navigator.clipboard.writeText(text)
    return 'copied'
  } catch (e) {
    // Closing the browser's share dialog is a choice, not a failure.
    return (e as Error).name === 'AbortError' ? 'shared' : 'failed'
  }
}
