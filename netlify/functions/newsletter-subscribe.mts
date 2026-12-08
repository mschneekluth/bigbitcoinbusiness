// Netlify Function: POST /api/newsletter → Ghost (Double-Opt-in).
// Logik in netlify/lib/newsletter.ts. Env-Variable GHOST_URL in Netlify setzen.
import { subscribe, type SubscribeInput } from '../lib/newsletter'

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })

export default async (req: Request) => {
  if (req.method !== 'POST') {
    return json(405, { ok: false, message: 'Nur POST erlaubt.' })
  }

  let input: SubscribeInput
  try {
    input = (await req.json()) as SubscribeInput
  } catch {
    return json(400, { ok: false, message: 'Ungültige Anfrage.' })
  }

  const result = await subscribe(input ?? {}, process.env.GHOST_URL)
  return json(result.status, result.body)
}

export const config = { path: '/api/newsletter' }
