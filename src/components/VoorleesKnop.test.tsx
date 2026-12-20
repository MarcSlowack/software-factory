import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { VoorleesKnop } from './VoorleesKnop'

class NepAudio {
  static laatste: NepAudio
  src: string
  play = vi.fn(async () => {})
  pause = vi.fn()
  addEventListener = vi.fn()
  constructor(src: string) {
    this.src = src
    NepAudio.laatste = this
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('VoorleesKnop', () => {
  it('speelt de juiste logboekregel af en kan stoppen', async () => {
    vi.stubGlobal('Audio', NepAudio)
    render(<VoorleesKnop sleutel="2026-12-20-start" titel="Start" />)

    fireEvent.click(screen.getByRole('button', { name: 'Luister naar: Start' }))
    expect(await screen.findByRole('button', { name: 'Stop' })).toBeInTheDocument()
    expect(NepAudio.laatste.src).toBe('/api/voorlezen?id=2026-12-20-start')

    fireEvent.click(screen.getByRole('button', { name: 'Stop' }))
    expect(NepAudio.laatste.pause).toHaveBeenCalled()
  })

  it('toont een nette melding als afspelen mislukt', async () => {
    class KapotteAudio extends NepAudio {
      play = vi.fn(async () => {
        throw new Error('geen audio')
      })
    }
    vi.stubGlobal('Audio', KapotteAudio)
    render(<VoorleesKnop sleutel="x" titel="X" />)

    fireEvent.click(screen.getByRole('button'))
    expect(await screen.findByRole('button', { name: 'Voorlezen lukt nu niet' })).toBeDisabled()
  })
})
