import type { LogItem } from '../data/types'
import { formatDatum, sorteerLogboek } from '../lib/voortgang'

export function Logboek({ items }: { items: LogItem[] }) {
  return (
    <ol className="log">
      {sorteerLogboek(items).map((item) => (
        <li key={`${item.datum}-${item.titel}`} className="log-item">
          <time dateTime={item.datum}>{formatDatum(item.datum)}</time>
          <div>
            <h3>
              {item.titel} <span className="log-fase">fase {item.fase}</span>
            </h3>
            <p>{item.tekst}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
