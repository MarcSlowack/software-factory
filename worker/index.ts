// Cloudflare Worker: serveert de website en leest het bouwlogboek voor via ElevenLabs.
// De API-sleutel staat als secret in Cloudflare en komt nooit in de browser.
import { logboek } from '../src/data/logboek'
import { voorleesTekst, zoekLogItem } from '../src/lib/voorlezen'

export interface Env {
  ASSETS: Fetcher
  ELEVENLABS_API_KEY?: string
  ELEVENLABS_VOICE_ID: string
  ELEVENLABS_MODEL: string
}

const ELEVENLABS_URL = 'https://api.elevenlabs.io/v1/text-to-speech'

function fout(status: number, melding: string): Response {
  return Response.json({ fout: melding }, { status })
}

export async function voorlezen(request: Request, env: Env, ctx: ExecutionContext) {
  if (request.method !== 'GET') return fout(405, 'Alleen GET is toegestaan.')

  const sleutel = new URL(request.url).searchParams.get('id') ?? ''
  const item = zoekLogItem(sleutel, logboek)
  if (!item) return fout(404, 'Deze logboekregel bestaat niet.')
  if (!env.ELEVENLABS_API_KEY) return fout(503, 'Voorlezen is nog niet ingesteld.')

  // Dezelfde tekst met dezelfde stem levert dezelfde audio op: haal die uit de cache.
  const tekst = voorleesTekst(item)
  const cacheSleutel = new Request(
    `https://cache.voorlezen/${env.ELEVENLABS_VOICE_ID}/${env.ELEVENLABS_MODEL}/${encodeURIComponent(tekst)}`,
  )
  const cache = caches.default
  const uitCache = await cache.match(cacheSleutel)
  if (uitCache) return uitCache

  const antwoord = await fetch(
    `${ELEVENLABS_URL}/${env.ELEVENLABS_VOICE_ID}?output_format=mp3_44100_128`,
    {
      method: 'POST',
      headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ text: tekst, model_id: env.ELEVENLABS_MODEL }),
    },
  )
  if (!antwoord.ok) {
    console.error('ElevenLabs gaf een fout', antwoord.status, await antwoord.text())
    return fout(502, 'Voorlezen lukt nu even niet.')
  }

  const audio = new Response(antwoord.body, {
    headers: {
      'content-type': 'audio/mpeg',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  })
  ctx.waitUntil(cache.put(cacheSleutel, audio.clone()))
  return audio
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/voorlezen') return voorlezen(request, env, ctx)
    if (pathname.startsWith('/api/')) return fout(404, 'Onbekende route.')
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
