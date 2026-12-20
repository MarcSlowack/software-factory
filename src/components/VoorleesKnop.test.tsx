import { fireEvent, render, screen, waitFor } from '@testing-library/react'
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

  it('meldt een fout en laat opnieuw proberen', async () => {
    let pogingen = 0
    class SomsKapotteAudio extends NepAudio {
      play = vi.fn(async () => {
        pogingen += 1
        if (pogingen === 1) throw new Error('geen audio')
      })
    }
    vi.stubGlobal('Audio', SomsKapotteAudio)
    render(<VoorleesKnop sleutel="x" titel="X" />)

    fireEvent.click(screen.getByRole('button'))
    const opnieuw = await screen.findByRole('button', { name: 'Probeer opnieuw' })
    expect(screen.getByRole('status')).toHaveTextContent('Voorlezen lukt nu niet.')

    fireEvent.click(opnieuw)
    expect(await screen.findByRole('button', { name: 'Stop' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('')
  })

  it('gaat terug naar stil als het laden wordt afgebroken', async () => {
    class AfgebrokenAudio extends NepAudio {
      play = vi.fn(async () => {
        throw new DOMException('gestopt', 'AbortError')
      })
    }
    vi.stubGlobal('Audio', AfgebrokenAudio)
    render(<VoorleesKnop sleutel="y" titel="Y" />)

    fireEvent.click(screen.getByRole('button'))
    expect(await screen.findByRole('button', { name: 'Luister naar: Y' })).toBeInTheDocument()
  })

  it('stopt de vorige regel als een andere begint', async () => {
    const gemaakt: NepAudio[] = []
    class TelAudio extends NepAudio {
      constructor(src: string) {
        super(src)
        gemaakt.push(this)
      }
    }
    vi.stubGlobal('Audio', TelAudio)
    render(
      <>
        <VoorleesKnop sleutel="a" titel="A" />
        <VoorleesKnop sleutel="b" titel="B" />
      </>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Luister naar: A' }))
    await screen.findByRole('button', { name: 'Stop' })
    fireEvent.click(screen.getByRole('button', { name: 'Luister naar: B' }))

    await waitFor(() => expect(gemaakt[0].pause).toHaveBeenCalled())
    expect(screen.getByRole('button', { name: 'Luister naar: A' })).toBeInTheDocument()
  })

  it('stopt de audio als de knop verdwijnt', async () => {
    vi.stubGlobal('Audio', NepAudio)
    const { unmount } = render(<VoorleesKnop sleutel="z" titel="Z" />)
    fireEvent.click(screen.getByRole('button'))
    await screen.findByRole('button', { name: 'Stop' })

    unmount()
    expect(NepAudio.laatste.pause).toHaveBeenCalled()
  })
})
