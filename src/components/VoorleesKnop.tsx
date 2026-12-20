import { useRef, useState } from 'react'

type Stand = 'stil' | 'laden' | 'speelt' | 'fout'

/** Knop die een logboekregel laat voorlezen via de Worker (/api/voorlezen). */
export function VoorleesKnop({ sleutel, titel }: { sleutel: string; titel: string }) {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [stand, setStand] = useState<Stand>('stil')

  async function klik() {
    if (stand === 'speelt' || stand === 'laden') {
      audio.current?.pause()
      setStand('stil')
      return
    }
    if (!audio.current) {
      audio.current = new Audio(`/api/voorlezen?id=${encodeURIComponent(sleutel)}`)
      audio.current.addEventListener('ended', () => setStand('stil'))
      audio.current.addEventListener('error', () => setStand('fout'))
    }
    setStand('laden')
    try {
      await audio.current.play()
      setStand('speelt')
    } catch {
      setStand('fout')
    }
  }

  const label = {
    stil: 'Luister',
    laden: 'Laden…',
    speelt: 'Stop',
    fout: 'Voorlezen lukt nu niet',
  }[stand]

  return (
    <button
      type="button"
      className={`luister luister-${stand}`}
      onClick={klik}
      disabled={stand === 'fout'}
      aria-label={stand === 'stil' ? `Luister naar: ${titel}` : label}
    >
      <span aria-hidden="true">{stand === 'speelt' ? '■' : '▶'}</span> {label}
    </button>
  )
}
