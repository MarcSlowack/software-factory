import { useState } from 'react'
import type { LogItem } from '../data/types'
import { formatDatum, sorteerLogboek } from '../lib/voortgang'
import { logSleutel } from '../lib/voorlezen'
import { VoorleesKnop } from './VoorleesKnop'

const STANDAARD_AANTAL = 5

export function Logboek({ items }: { items: LogItem[] }) {
  const [alles, setAlles] = useState(false)
  const gesorteerd = sorteerLogboek(items)
  const kanInklappen = gesorteerd.length > STANDAARD_AANTAL
  const zichtbaar = alles || !kanInklappen ? gesorteerd : gesorteerd.slice(0, STANDAARD_AANTAL)

  return (
    <>
      <ol className="log" id="logboek-regels">
        {zichtbaar.map((item) => (
          <li key={`${item.datum}-${item.titel}`} className="log-item">
            <time dateTime={item.datum}>{formatDatum(item.datum)}</time>
            <div>
              <h3>
                {item.titel} <span className="log-fase">fase {item.fase}</span>
              </h3>
              <p>{item.tekst}</p>
              <VoorleesKnop sleutel={logSleutel(item)} titel={item.titel} />
            </div>
          </li>
        ))}
      </ol>
      {kanInklappen && (
        <button
          type="button"
          className="log-meer"
          aria-expanded={alles}
          aria-controls="logboek-regels"
          onClick={() => setAlles((v) => !v)}
        >
          {alles ? 'Toon minder' : 'Toon alle regels'}
        </button>
      )}
    </>
  )
}
