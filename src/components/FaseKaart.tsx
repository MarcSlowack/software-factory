import type { Fase, Status } from '../data/types'
import { faseStatus, voortgangVanTaken } from '../lib/voortgang'

const labels: Record<Status, string> = {
  klaar: 'Klaar',
  bezig: 'Bezig',
  wacht: 'Wacht',
  gepland: 'Gepland',
}

const tekens: Record<Status, string> = {
  klaar: '✓',
  bezig: '●',
  wacht: '!',
  gepland: '○',
}

export function StatusLabel({ status }: { status: Status }) {
  return <span className={`label label-${status}`}>{labels[status]}</span>
}

export function FaseKaart({ fase }: { fase: Fase }) {
  const status = faseStatus(fase)
  const v = voortgangVanTaken(fase.taken)

  return (
    <article className={`fase fase-${status}`} aria-label={`Fase ${fase.nummer}: ${fase.titel}`}>
      <div className="fase-kop">
        <span className="fase-nr">{fase.nummer}</span>
        <StatusLabel status={status} />
      </div>
      <h3>{fase.titel}</h3>
      <p className="fase-week">{fase.week}</p>
      <p className="fase-tekst">{fase.samenvatting}</p>
      <div className="balk balk-klein" aria-hidden="true">
        <div className="balk-vulling" style={{ width: `${v.procent}%` }} />
      </div>
      <ul className="taken">
        {fase.taken.map((t) => (
          <li key={t.titel} className={`taak taak-${t.status}`}>
            <span className="taak-teken" aria-label={labels[t.status]}>
              {tekens[t.status]}
            </span>
            <span>
              {t.titel}
              {t.noot && <em className="taak-noot"> · {t.noot}</em>}
            </span>
          </li>
        ))}
      </ul>
    </article>
  )
}
