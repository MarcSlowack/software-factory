import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { LogItem } from '../data/types'
import { Logboek } from './Logboek'

function maakItems(aantal: number): LogItem[] {
  return Array.from({ length: aantal }, (_, i) => ({
    datum: `2026-12-${String(i + 1).padStart(2, '0')}`,
    titel: `Regel ${i + 1}`,
    tekst: `Tekst ${i + 1}`,
    fase: 1,
  }))
}

describe('Logboek', () => {
  it('toont standaard de vijf nieuwste regels en klapt uit en in', () => {
    render(<Logboek items={maakItems(8)} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    expect(screen.getByRole('heading', { name: /Regel 8/ })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /Regel 3 / })).not.toBeInTheDocument()

    const knop = screen.getByRole('button', { name: 'Toon alle regels' })
    expect(knop).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(knop)
    expect(screen.getAllByRole('listitem')).toHaveLength(8)
    const minder = screen.getByRole('button', { name: 'Toon minder' })
    expect(minder).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(minder)
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
  })

  it('toont geen knop bij vijf regels of minder', () => {
    render(<Logboek items={maakItems(5)} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    expect(screen.queryByRole('button', { name: /Toon/ })).not.toBeInTheDocument()
  })
})
