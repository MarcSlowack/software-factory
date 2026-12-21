import { useEffect } from 'react'
import { fases } from './data/fases'
import { logboek } from './data/logboek'
import { werkstroom } from './data/werkstroom'
import { Lopendeband } from './components/Lopendeband'
import { FaseKaart } from './components/FaseKaart'
import { Logboek } from './components/Logboek'
import {
  formatDatum,
  huidigeFase,
  laatsteBijwerking,
  openBeslissingen,
  paginaTitel,
  totaleVoortgang,
} from './lib/voortgang'

export default function App() {
  const voortgang = totaleVoortgang(fases)
  const nu = huidigeFase(fases)
  const open = openBeslissingen(fases)
  const bijgewerkt = laatsteBijwerking(logboek)

  useEffect(() => {
    document.title = paginaTitel(voortgang.procent)
  }, [voortgang.procent])

  return (
    <>
      <header className="kop">
        <div className="wrap">
          <p className="kicker">Software factory · in aanbouw</p>
          <h1>Een fabriek die software bouwt, en zichzelf laat zien.</h1>
          <p className="intro">
            AI-agents doen het bouwwerk, een mens stuurt en keurt goed. Deze website is het eerste
            product van de factory. Elke stap die af is, verschijnt hier.
          </p>
          <div className="meter" aria-label={`Voortgang: ${voortgang.procent} procent`}>
            <div className="meter-cijfer">
              <strong>{voortgang.procent}%</strong>
              <span>
                {voortgang.klaar} van {voortgang.totaal} taken klaar
              </span>
            </div>
            <div
              className="balk"
              role="progressbar"
              aria-valuenow={voortgang.procent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="balk-vulling" style={{ width: `${voortgang.procent}%` }} />
            </div>
            {nu && (
              <p className="nu">
                Nu bezig:{' '}
                <strong>
                  fase {nu.nummer}, {nu.titel.toLowerCase()}
                </strong>
              </p>
            )}
            {bijgewerkt && (
              <p className="nu">
                Laatst bijgewerkt op <time dateTime={bijgewerkt}>{formatDatum(bijgewerkt)}</time>.
              </p>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="wrap sectie" aria-labelledby="band-titel">
          <h2 id="band-titel">De lopende band</h2>
          <p className="sectie-intro">Zo gaat elke taak door de factory, van idee tot live.</p>
          <Lopendeband stappen={werkstroom} />
        </section>

        <section className="wrap sectie" aria-labelledby="fases-titel">
          <h2 id="fases-titel">De bouw, fase voor fase</h2>
          <div className="fases">
            {fases.map((f) => (
              <FaseKaart key={f.nummer} fase={f} />
            ))}
          </div>
        </section>

        {open.length > 0 && (
          <section className="wrap sectie" aria-labelledby="wacht-titel">
            <h2 id="wacht-titel">Wacht op een mens</h2>
            <p className="sectie-intro">Deze stappen kan geen agent zelf zetten.</p>
            <ul className="wacht">
              {open.map((t) => (
                <li key={t.titel}>
                  <span className="wacht-fase">Fase {t.fase}</span>
                  <span>{t.titel}</span>
                  {t.noot && <em>{t.noot}</em>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="wrap sectie" aria-labelledby="log-titel">
          <h2 id="log-titel">Bouwlogboek</h2>
          <Logboek items={logboek} />
        </section>
      </main>

      <footer className="wrap voet">
        Gebouwd met TypeScript, React en Claude Code. Gehost op Cloudflare: elke merge naar main
        staat binnen een minuut live.
      </footer>
    </>
  )
}
