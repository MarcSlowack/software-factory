import type { Stap } from '../data/types'

export function Lopendeband({ stappen }: { stappen: Stap[] }) {
  return (
    <div className="band">
      <div className="band-spoor" aria-hidden="true">
        <span className="band-pakket" />
      </div>
      <ol className="band-stappen">
        {stappen.map((s, i) => (
          <li key={s.naam} className="station" style={{ animationDelay: `${i * 0.6}s` }}>
            <span className="station-nr">{i + 1}</span>
            <strong>{s.naam}</strong>
            <span className="station-uitleg">{s.uitleg}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
