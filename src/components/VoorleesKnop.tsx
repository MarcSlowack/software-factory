import { useEffect, useRef, useState } from 'react'

type Stand = 'stil' | 'laden' | 'speelt' | 'fout'

/** De audio die nu speelt, zodat er nooit twee regels tegelijk voorgelezen worden. */
let huidige: { audio: HTMLAudioElement; stop: () => void } | null = null

function isAfgebroken(fout: unknown): boolean {
  return fout instanceof DOMException && fout.name === 'AbortError'
}

/** Knop die een logboekregel laat voorlezen via de Worker (/api/voorlezen). */
export function VoorleesKnop({ sleutel, titel }: { sleutel: string; titel: string }) {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [stand, setStand] = useState<Stand>('stil')

  // Stop de audio als de knop van de pagina verdwijnt.
  useEffect(
    () => () => {
      audio.current?.pause()
      if (huidige?.audio === audio.current) huidige = null
    },
    [],
  )

  function stop() {
    audio.current?.pause()
    setStand('stil')
  }

  async function klik() {
    if (stand === 'speelt' || stand === 'laden') {
      stop()
      return
    }
    if (stand === 'fout') audio.current = null
    if (!audio.current) {
      const nieuw = new Audio(`/api/voorlezen?id=${encodeURIComponent(sleutel)}`)
      nieuw.addEventListener('ended', () => setStand('stil'))
      nieuw.addEventListener('error', () => setStand('fout'))
      audio.current = nieuw
    }
    if (huidige && huidige.audio !== audio.current) huidige.stop()
    huidige = { audio: audio.current, stop }

    setStand('laden')
    try {
      await audio.current.play()
      setStand('speelt')
    } catch (fout) {
      setStand(isAfgebroken(fout) ? 'stil' : 'fout')
    }
  }

  const label = {
    stil: 'Luister',
    laden: 'Laden…',
    speelt: 'Stop',
    fout: 'Probeer opnieuw',
  }[stand]

  return (
    <span className="voorlezen">
      <button
        type="button"
        className={`luister luister-${stand}`}
        onClick={klik}
        aria-label={stand === 'stil' ? `Luister naar: ${titel}` : label}
      >
        <span aria-hidden="true">{stand === 'speelt' ? '■' : stand === 'fout' ? '↻' : '▶'}</span>{' '}
        {label}
      </button>
      <span role="status" className="voorlezen-melding">
        {stand === 'fout' ? 'Voorlezen lukt nu niet.' : ''}
      </span>
    </span>
  )
}
