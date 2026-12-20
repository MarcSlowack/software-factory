/** Status van een onderdeel van de factory. */
export type Status = 'klaar' | 'bezig' | 'wacht' | 'gepland'

export interface Taak {
  titel: string
  status: Status
  /** Korte toelichting, bijvoorbeeld waar het op wacht. */
  noot?: string
}

export interface Fase {
  nummer: number
  titel: string
  week: string
  samenvatting: string
  taken: Taak[]
}

export interface LogItem {
  /** ISO-datum, bijvoorbeeld 2026-12-20. */
  datum: string
  titel: string
  tekst: string
  fase: number
}

export interface Stap {
  naam: string
  uitleg: string
}
