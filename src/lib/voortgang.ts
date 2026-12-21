import type { Fase, LogItem, Status } from '../data/types'

export interface Voortgang {
  klaar: number
  totaal: number
  /** Percentage van 0 tot 100, afgerond. */
  procent: number
}

export function voortgangVanTaken(taken: { status: Status }[]): Voortgang {
  const totaal = taken.length
  const klaar = taken.filter((t) => t.status === 'klaar').length
  const procent = totaal === 0 ? 0 : Math.round((klaar / totaal) * 100)
  return { klaar, totaal, procent }
}

export function totaleVoortgang(fases: Fase[]): Voortgang {
  return voortgangVanTaken(fases.flatMap((f) => f.taken))
}

/** De status van een fase volgt uit haar taken. */
export function faseStatus(fase: Fase): Status {
  const { klaar, totaal } = voortgangVanTaken(fase.taken)
  if (totaal > 0 && klaar === totaal) return 'klaar'
  if (klaar > 0) return 'bezig'
  if (fase.taken.some((t) => t.status === 'bezig')) return 'bezig'
  if (fase.taken.some((t) => t.status === 'wacht')) return 'wacht'
  return 'gepland'
}

/** De eerste fase die nog niet klaar is, of undefined als alles klaar is. */
export function huidigeFase(fases: Fase[]): Fase | undefined {
  return fases.find((f) => faseStatus(f) !== 'klaar')
}

/** Taken die op een mens wachten, met hun fase. */
export function openBeslissingen(fases: Fase[]) {
  return fases.flatMap((f) =>
    f.taken.filter((t) => t.status === 'wacht').map((t) => ({ fase: f.nummer, ...t })),
  )
}

export function sorteerLogboek(items: LogItem[]): LogItem[] {
  return [...items].sort((a, b) => b.datum.localeCompare(a.datum))
}

/** De datum (ISO) van de nieuwste logboekregel, of undefined bij een leeg logboek. */
export function laatsteBijwerking(items: LogItem[]): string | undefined {
  return sorteerLogboek(items)[0]?.datum
}

const maanden = [
  'januari',
  'februari',
  'maart',
  'april',
  'mei',
  'juni',
  'juli',
  'augustus',
  'september',
  'oktober',
  'november',
  'december',
]

/** 2026-12-20 wordt "20 december 2026". */
export function formatDatum(iso: string): string {
  const [jaar, maand, dag] = iso.split('-').map(Number)
  if (!jaar || !maand || !dag || maand > 12) return iso
  return `${dag} ${maanden[maand - 1]} ${jaar}`
}

/** De titel van het tabblad: 88 wordt "Software factory: 88% klaar". */
export function paginaTitel(procent: number): string {
  const begrensd = Math.min(100, Math.max(0, Math.round(procent)))
  return `Software factory: ${begrensd}% klaar`
}
