import { describe, expect, it } from 'vitest'
import { logboek } from '../data/logboek'
import { MAX_TEKENS, logSleutel, voorleesTekst, zoekLogItem } from './voorlezen'

describe('logSleutel', () => {
  it('maakt een stabiele sleutel uit datum en titel', () => {
    expect(logSleutel({ datum: '2026-12-20', titel: 'De site staat live' })).toBe(
      '2026-12-20-de-site-staat-live',
    )
  })

  it('haalt accenten en leestekens weg', () => {
    expect(logSleutel({ datum: '2026-12-20', titel: 'Één stap, één café!' })).toBe(
      '2026-12-20-een-stap-een-cafe',
    )
  })

  it('geeft elke regel in het logboek een unieke sleutel', () => {
    const sleutels = logboek.map(logSleutel)
    expect(new Set(sleutels).size).toBe(sleutels.length)
  })
})

describe('zoekLogItem', () => {
  it('vindt een bestaande regel', () => {
    const eerste = logboek[0]
    expect(zoekLogItem(logSleutel(eerste), logboek)).toBe(eerste)
  })

  it('vindt niets voor een onbekende sleutel', () => {
    expect(zoekLogItem('bestaat-niet', logboek)).toBeUndefined()
  })
})

describe('voorleesTekst', () => {
  it('leest titel en tekst voor', () => {
    expect(voorleesTekst({ titel: 'Live', tekst: 'De site werkt.' })).toBe('Live. De site werkt.')
  })

  it('kort lange tekst in tot het maximum', () => {
    const tekst = voorleesTekst({ titel: 'Lang', tekst: 'a'.repeat(2000) })
    expect(tekst.length).toBe(MAX_TEKENS)
    expect(tekst.endsWith('…')).toBe(true)
  })
})
