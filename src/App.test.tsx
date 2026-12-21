import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { fases } from './data/fases'
import { logboek } from './data/logboek'
import { laatsteBijwerking } from './lib/voortgang'

describe('App', () => {
  it('toont de titel en de totale voortgang', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  it('toont wanneer de factory voor het laatst is bijgewerkt', () => {
    const { container } = render(<App />)
    const tijd = container.querySelector('header time')
    expect(tijd).toHaveAttribute('datetime', laatsteBijwerking(logboek))
    expect(tijd?.parentElement).toHaveTextContent(/^Laatst bijgewerkt op .+ \d{4}\.$/)
  })

  it('toont een kaart per fase', () => {
    render(<App />)
    for (const f of fases) {
      expect(
        screen.getByRole('article', { name: `Fase ${f.nummer}: ${f.titel}` }),
      ).toBeInTheDocument()
    }
  })

  it('toont de lopende band met negen stappen', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'De lopende band' })).toBeInTheDocument()
    expect(screen.getByText('Pull request')).toBeInTheDocument()
  })
})
