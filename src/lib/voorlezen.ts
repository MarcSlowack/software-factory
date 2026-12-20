import type { LogItem } from '../data/types'

/** Maximale lengte van een voor te lezen tekst, als rem op de kosten per aanvraag. */
export const MAX_TEKENS = 600

/** Stabiele sleutel voor een logboekregel, bijvoorbeeld "2026-12-20-de-site-staat-live". */
export function logSleutel(item: Pick<LogItem, 'datum' | 'titel'>): string {
  const slug = item.titel
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${item.datum}-${slug}`
}

/** Zoekt een logboekregel op sleutel. Alleen bestaande regels kunnen voorgelezen worden. */
export function zoekLogItem(sleutel: string, items: LogItem[]): LogItem | undefined {
  return items.find((item) => logSleutel(item) === sleutel)
}

/** De tekst die voorgelezen wordt: titel en tekst, ingekort tot MAX_TEKENS. */
export function voorleesTekst(item: Pick<LogItem, 'titel' | 'tekst'>): string {
  const tekst = `${item.titel}. ${item.tekst}`
  return tekst.length <= MAX_TEKENS ? tekst : `${tekst.slice(0, MAX_TEKENS - 1).trimEnd()}…`
}
