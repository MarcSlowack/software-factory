import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { fases } from './data/fases'

describe('App', () => {
  it('toont de titel en de totale voortgang', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toBeInTheDocument()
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
