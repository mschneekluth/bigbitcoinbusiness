/**
 * Merkt sich, über welchen Kanal jemand auf die Seite kam (?ref=marco-yt usw.),
 * damit die Newsletter-Anmeldung die Quelle mitschicken kann.
 * First-Touch: Der erste ?ref-Wert bleibt im Browser gespeichert, ein ?ref in
 * der aktuellen URL hat aber immer Vorrang.
 */
const STORAGE_KEY = 'bbb-newsletter-ref'

function readQueryRef(): string {
  return new URLSearchParams(window.location.search).get('ref')?.slice(0, 40) ?? ''
}

function refFromReferrer(): string {
  try {
    const host = new URL(document.referrer).hostname
    if (/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(host)) return 'youtube'
    if (/(^|\.)google\./.test(host)) return 'google'
    if (/(^|\.)spotify\.com$/.test(host)) return 'spotify'
  } catch {
    // kein oder ungültiger Referrer
  }
  return ''
}

export function useNewsletterSource() {
  const captureRef = () => {
    if (import.meta.server) return
    const ref = readQueryRef() || refFromReferrer()
    if (!ref) return
    try {
      if (!localStorage.getItem(STORAGE_KEY)) localStorage.setItem(STORAGE_KEY, ref)
    } catch {
      // Storage blockiert (privates Fenster o. Ä.) – dann zählt nur die aktuelle URL
    }
  }

  const getRef = (): string => {
    if (import.meta.server) return ''
    const current = readQueryRef()
    if (current) return current
    try {
      return localStorage.getItem(STORAGE_KEY) ?? ''
    } catch {
      return ''
    }
  }

  return { captureRef, getRef }
}
