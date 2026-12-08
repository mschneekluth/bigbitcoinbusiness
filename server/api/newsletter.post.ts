// Nur für die lokale Entwicklung (`npm run dev`): Die Seite wird statisch gebaut,
// in Produktion beantwortet die Netlify Function netlify/functions/newsletter-subscribe.mts
// denselben Pfad. Ohne GHOST_URL läuft hier ein Testmodus, der nichts verschickt.
import { subscribe, type SubscribeInput } from '../../netlify/lib/newsletter'

export default defineEventHandler(async (event) => {
  const input = (await readBody<SubscribeInput>(event).catch(() => ({}))) ?? {}
  const result = await subscribe(input, process.env.GHOST_URL, { mockIfUnconfigured: true })
  setResponseStatus(event, result.status)
  return result.body
})
