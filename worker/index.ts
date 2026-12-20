// Cloudflare Worker: serveert de website en leest het bouwlogboek voor via ElevenLabs.
// De API-sleutel staat als secret in Cloudflare en komt nooit in de browser.
import { logboek } from '../src/data/logboek'
import { logSleutel, voorleesTekst, zoekLogItem } from '../src/lib/voorlezen'

export interface Env {
  ASSETS: Fetcher
  /** Bewaarde audio per logboekregel. De Cache API werkt niet op workers.dev, KV wel. */
  AUDIO: KVNamespace
  ELEVENLABS_API_KEY?: string
  ELEVENLABS_VOICE_ID: string
  ELEVENLABS_MODEL: string
}

const ELEVENLABS_URL = 'https://api.elevenlabs.io/v1/text-to-speech'

/** Korte hash, zodat gewijzigde tekst of een andere stem nieuwe audio krijgt. */
async function korteHash(waarde: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(waarde))
  return [...new Uint8Array(bytes)]
    .slice(0, 8)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const AUDIO_HEADERS = {
  'content-type': 'audio/mpeg',
  // Kort cachen: de URL blijft gelijk als de logtekst verandert, de audio in KV niet.
  'cache-control': 'public, max-age=3600',
}

function fout(status: number, melding: string): Response {
  return Response.json({ fout: melding }, { status })
}

export async function voorlezen(request: Request, env: Env, ctx: ExecutionContext) {
  if (request.method !== 'GET') return fout(405, 'Alleen GET is toegestaan.')

  const sleutel = new URL(request.url).searchParams.get('id') ?? ''
  const item = zoekLogItem(sleutel, logboek)
  if (!item) return fout(404, 'Deze logboekregel bestaat niet.')
  if (!env.ELEVENLABS_API_KEY) return fout(503, 'Voorlezen is nog niet ingesteld.')

  // Dezelfde tekst met dezelfde stem levert dezelfde audio op: haal die uit KV.
  const tekst = voorleesTekst(item)
  const hash = await korteHash(`${env.ELEVENLABS_VOICE_ID}|${env.ELEVENLABS_MODEL}|${tekst}`)
  const opslagSleutel = `${logSleutel(item)}/${hash}`
  const bewaard = await env.AUDIO.get(opslagSleutel, 'arrayBuffer')
  if (bewaard) return new Response(bewaard, { headers: AUDIO_HEADERS })

  const antwoord = await fetch(
    `${ELEVENLABS_URL}/${env.ELEVENLABS_VOICE_ID}?output_format=mp3_44100_128`,
    {
      method: 'POST',
      headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ text: tekst, model_id: env.ELEVENLABS_MODEL }),
    },
  )
  if (!antwoord.ok) {
    console.error('ElevenLabs gaf een fout', antwoord.status, (await antwoord.text()).slice(0, 200))
    return fout(502, 'Voorlezen lukt nu even niet.')
  }

  const audio = await antwoord.arrayBuffer()
  ctx.waitUntil(env.AUDIO.put(opslagSleutel, audio))
  return new Response(audio, { headers: AUDIO_HEADERS })
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/voorlezen') return voorlezen(request, env, ctx)
    if (pathname.startsWith('/api/')) return fout(404, 'Onbekende route.')
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
