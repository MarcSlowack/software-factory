// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { logboek } from '../src/data/logboek'
import { logSleutel } from '../src/lib/voorlezen'
import worker, { type Env } from './index'

const sleutel = logSleutel(logboek[0])
const url = (id: string) => `https://site.test/api/voorlezen?id=${encodeURIComponent(id)}`

function maakEnv(overrides: Partial<Env> = {}): Env {
  return {
    ASSETS: { fetch: vi.fn(async () => new Response('site')) } as unknown as Fetcher,
    AUDIO: {
      get: vi.fn(async (sleutel: string) => opgeslagen.get(sleutel) ?? null),
      put: vi.fn(async (sleutel: string, waarde: ArrayBuffer) => {
        opgeslagen.set(sleutel, waarde)
      }),
    } as unknown as KVNamespace,
    ELEVENLABS_API_KEY: 'test-sleutel',
    ELEVENLABS_VOICE_ID: 'stem123',
    ELEVENLABS_MODEL: 'eleven_multilingual_v2',
    ...overrides,
  }
}

const ctx = { waitUntil: vi.fn(), passThroughOnException: vi.fn() } as unknown as ExecutionContext
let opgeslagen: Map<string, ArrayBuffer>

beforeEach(() => {
  opgeslagen = new Map()
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('worker', () => {
  it('geeft gewone paden door aan de statische site', async () => {
    const env = maakEnv()
    const res = await worker.fetch(new Request('https://site.test/'), env, ctx)
    expect(await res.text()).toBe('site')
  })

  it('geeft 404 voor een onbekende logboekregel', async () => {
    const res = await worker.fetch(new Request(url('bestaat-niet')), maakEnv(), ctx)
    expect(res.status).toBe(404)
  })

  it('geeft 503 als de sleutel nog niet is ingesteld', async () => {
    const env = maakEnv({ ELEVENLABS_API_KEY: undefined })
    const res = await worker.fetch(new Request(url(sleutel)), env, ctx)
    expect(res.status).toBe(503)
  })

  it('weigert andere methodes dan GET', async () => {
    const res = await worker.fetch(new Request(url(sleutel), { method: 'POST' }), maakEnv(), ctx)
    expect(res.status).toBe(405)
  })

  it('vraagt audio op bij ElevenLabs met de sleutel in de header', async () => {
    const fetchMock = vi.fn(async () => new Response('mp3', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const res = await worker.fetch(new Request(url(sleutel)), maakEnv(), ctx)

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toBe('audio/mpeg')
    expect(res.headers.get('cache-control')).not.toContain('immutable')
    const [aanroepUrl, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(aanroepUrl).toContain('/v1/text-to-speech/stem123')
    expect((init.headers as Record<string, string>)['xi-api-key']).toBe('test-sleutel')
    expect(JSON.parse(init.body as string).text).toContain(logboek[0].titel)
  })

  it('bewaart de audio onder de logsleutel met een hash', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('mp3', { status: 200 })),
    )
    await worker.fetch(new Request(url(sleutel)), maakEnv(), ctx)
    await Promise.all(vi.mocked(ctx.waitUntil).mock.calls.map(([p]) => p))
    const [opslagSleutel] = [...opgeslagen.keys()]
    expect(opslagSleutel).toMatch(new RegExp(`^${sleutel}/[0-9a-f]{16}$`))
  })

  it('haalt dezelfde tekst de tweede keer uit de opslag', async () => {
    const fetchMock = vi.fn(async () => new Response('mp3', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    const env = maakEnv()

    await worker.fetch(new Request(url(sleutel)), env, ctx)
    await Promise.all(vi.mocked(ctx.waitUntil).mock.calls.map(([p]) => p))
    const tweede = await worker.fetch(new Request(url(sleutel)), env, ctx)

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(await tweede.text()).toBe('mp3')
  })

  it('geeft 502 en lekt geen details als ElevenLabs faalt', async () => {
    const lang = 'quota op ' + 'x'.repeat(1000)
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(lang, { status: 429 })),
    )
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await worker.fetch(new Request(url(sleutel)), maakEnv(), ctx)
    expect(res.status).toBe(502)
    expect(await res.text()).not.toContain('quota')
    const gelogd = String(log.mock.calls[0][2])
    expect(gelogd).toContain('quota op')
    expect(gelogd.length).toBeLessThanOrEqual(200)
  })
})
