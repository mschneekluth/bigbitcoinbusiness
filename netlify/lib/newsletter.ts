/**
 * Newsletter-Anmeldung → Ghost, mit Double-Opt-in.
 *
 * Wir nutzen Ghosts öffentliche Members-API (send-magic-link mit emailType "signup").
 * Ghost schickt dann selbst die Bestätigungsmail; das Mitglied entsteht erst,
 * wenn der Link darin geklickt wird. Quelle und Platzierung landen als Labels
 * am Mitglied (z. B. "quelle-marco-yt", "platz-footer").
 *
 * Benötigt: Umgebungsvariable GHOST_URL (z. B. https://newsletter.bigbitcoinbusiness.de)
 * und in Ghost unter Settings → Membership "Anyone can sign up".
 *
 * Wird genutzt von netlify/functions/newsletter-subscribe.mts (Produktion)
 * und server/api/newsletter.post.ts (nur lokale Entwicklung).
 */

export interface SubscribeInput {
  email?: unknown
  ref?: unknown
  placement?: unknown
  /** Honeypot-Feld: echte Nutzer lassen es leer */
  website?: unknown
}

export interface SubscribeResult {
  status: number
  body: { ok: boolean; message: string; mock?: boolean }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function toSlug(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
  return slug || fallback
}

export async function subscribe(
  input: SubscribeInput,
  ghostUrl: string | undefined,
  options: { mockIfUnconfigured?: boolean } = {},
): Promise<SubscribeResult> {
  // Bot erkannt: so tun, als hätte es geklappt, aber nichts weitergeben
  if (typeof input.website === 'string' && input.website.trim() !== '') {
    return { status: 200, body: { ok: true, message: 'ok' } }
  }

  const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : ''
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { status: 400, body: { ok: false, message: 'Bitte gib eine gültige E-Mail-Adresse ein.' } }
  }

  const labels = [`quelle-${toSlug(input.ref, 'direkt')}`, `platz-${toSlug(input.placement, 'unbekannt')}`]

  if (!ghostUrl) {
    if (options.mockIfUnconfigured) {
      console.info('[newsletter] GHOST_URL fehlt – Testmodus, nichts gesendet:', { email, labels })
      return { status: 200, body: { ok: true, message: 'Testmodus: nichts gesendet.', mock: true } }
    }
    console.error('[newsletter] GHOST_URL ist nicht gesetzt')
    return {
      status: 503,
      body: { ok: false, message: 'Die Anmeldung ist gerade nicht verfügbar. Bitte versuch es später noch einmal.' },
    }
  }

  const base = ghostUrl.replace(/\/+$/, '')

  // Neuere Ghost-Versionen verlangen zum Spam-Schutz ein Integrity-Token.
  // Ältere kennen den Endpunkt nicht – dann einfach ohne.
  let integrityToken: string | undefined
  try {
    const tokenRes = await fetch(`${base}/members/api/integrity-token/`)
    if (tokenRes.ok) integrityToken = (await tokenRes.text()).trim() || undefined
  } catch {
    // ignorieren
  }

  try {
    const res = await fetch(`${base}/members/api/send-magic-link/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        emailType: 'signup',
        labels,
        ...(integrityToken ? { integrityToken } : {}),
      }),
    })
    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      console.error('[newsletter] Ghost antwortet mit', res.status, detail.slice(0, 500))
      return {
        status: 502,
        body: { ok: false, message: 'Die Anmeldung hat nicht geklappt. Bitte versuch es gleich noch einmal.' },
      }
    }
  } catch (err) {
    console.error('[newsletter] Ghost nicht erreichbar', err)
    return {
      status: 502,
      body: { ok: false, message: 'Die Anmeldung hat nicht geklappt. Bitte versuch es gleich noch einmal.' },
    }
  }

  return { status: 200, body: { ok: true, message: 'Bestätigungsmail verschickt.' } }
}
