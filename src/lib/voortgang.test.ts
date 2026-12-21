import { describe, expect, it } from 'vitest'
import type { Fase } from '../data/types'
import { fases } from '../data/fases'
import { logboek } from '../data/logboek'
import {
  faseStatus,
  formatDatum,
  huidigeFase,
  laatsteBijwerking,
  openBeslissingen,
  paginaTitel,
  sorteerLogboek,
  totaleVoortgang,
  voortgangVanTaken,
} from './voortgang'

const fase = (statussen: Fase['taken'][number]['status'][], nummer = 1): Fase => ({
  nummer,
  titel: `Fase ${nummer}`,
  week: 'Week 1',
  samenvatting: '',
  taken: statussen.map((status, i) => ({ titel: `taak ${i}`, status })),
})

describe('voortgangVanTaken', () => {
  it('telt klare taken en rondt het percentage af', () => {
    expect(voortgangVanTaken(fase(['klaar', 'gepland', 'gepland']).taken)).toEqual({
      klaar: 1,
      totaal: 3,
      procent: 33,
    })
  })

  it('geeft 0 procent bij een lege lijst', () => {
    expect(voortgangVanTaken([]).procent).toBe(0)
  })
})

describe('faseStatus', () => {
  it('is klaar als alle taken klaar zijn', () => {
    expect(faseStatus(fase(['klaar', 'klaar']))).toBe('klaar')
  })
  it('is bezig als een deel klaar is', () => {
    expect(faseStatus(fase(['klaar', 'wacht']))).toBe('bezig')
  })
  it('is wacht als niets klaar is en iets op een mens wacht', () => {
    expect(faseStatus(fase(['gepland', 'wacht']))).toBe('wacht')
  })
  it('is gepland als niets begonnen is', () => {
    expect(faseStatus(fase(['gepland']))).toBe('gepland')
  })
})

describe('huidigeFase', () => {
  it('geeft de eerste fase die niet klaar is', () => {
    expect(huidigeFase([fase(['klaar'], 0), fase(['gepland'], 1)])?.nummer).toBe(1)
  })
  it('geeft undefined als alles klaar is', () => {
    expect(huidigeFase([fase(['klaar'], 0)])).toBeUndefined()
  })
})

describe('openBeslissingen', () => {
  it('geeft alleen taken die wachten, met hun fasenummer', () => {
    const open = openBeslissingen([fase(['klaar', 'wacht'], 3)])
    expect(open).toHaveLength(1)
    expect(open[0]).toMatchObject({ fase: 3, status: 'wacht' })
  })
})

describe('laatsteBijwerking', () => {
  it('geeft de datum van de nieuwste logboekregel', () => {
    expect(
      laatsteBijwerking([
        { datum: '2026-01-01', titel: 'a', tekst: '', fase: 0 },
        { datum: '2026-03-05', titel: 'b', tekst: '', fase: 0 },
        { datum: '2026-02-01', titel: 'c', tekst: '', fase: 0 },
      ]),
    ).toBe('2026-03-05')
  })
  it('geeft undefined bij een leeg logboek', () => {
    expect(laatsteBijwerking([])).toBeUndefined()
  })
})

describe('formatDatum', () => {
  it('schrijft een datum in het Nederlands', () => {
    expect(formatDatum('2026-12-20')).toBe('20 december 2026')
  })
  it('laat een ongeldige datum ongemoeid', () => {
    expect(formatDatum('morgen')).toBe('morgen')
  })
})

describe('de echte data', () => {
  it('heeft fases 0 tot en met 8, op volgorde', () => {
    expect(fases.map((f) => f.nummer)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
  })
  it('heeft unieke taaktitels per fase', () => {
    for (const f of fases) {
      const titels = f.taken.map((t) => t.titel)
      expect(new Set(titels).size).toBe(titels.length)
    }
  })
  it('heeft logboekregels met geldige datum en bestaande fase', () => {
    for (const item of logboek) {
      expect(item.datum).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(fases.some((f) => f.nummer === item.fase)).toBe(true)
    }
  })
  it('sorteert het logboek nieuwste eerst', () => {
    const gesorteerd = sorteerLogboek([
      { datum: '2026-01-01', titel: 'a', tekst: '', fase: 0 },
      { datum: '2026-02-01', titel: 'b', tekst: '', fase: 0 },
    ])
    expect(gesorteerd[0].titel).toBe('b')
  })
  it('heeft een totaal tussen 0 en 100 procent', () => {
    const { procent } = totaleVoortgang(fases)
    expect(procent).toBeGreaterThanOrEqual(0)
    expect(procent).toBeLessThanOrEqual(100)
  })
  it('maakt de paginatitel uit een percentage', () => {
    expect(paginaTitel(88)).toBe('Software factory: 88% klaar')
    expect(paginaTitel(0)).toBe('Software factory: 0% klaar')
    expect(paginaTitel(100)).toBe('Software factory: 100% klaar')
  })
  it('begrenst en rondt het percentage in de paginatitel af', () => {
    expect(paginaTitel(87.6)).toBe('Software factory: 88% klaar')
    expect(paginaTitel(-5)).toBe('Software factory: 0% klaar')
    expect(paginaTitel(140)).toBe('Software factory: 100% klaar')
  })
})
