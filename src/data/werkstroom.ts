import type { Stap } from './types'

/** De lopende band uit fase 3: elke taak volgt deze stappen. */
export const werkstroom: Stap[] = [
  { naam: 'Taak', uitleg: 'Een mens schrijft een issue met context en acceptatiecriteria.' },
  { naam: 'Plan', uitleg: 'De agent leest de code en schrijft eerst een plan.' },
  { naam: 'Bouw', uitleg: 'De agent werkt in een eigen branch, nooit op main.' },
  { naam: 'Test', uitleg: 'Lint, typecheck en tests draaien tot alles groen is.' },
  { naam: 'Pull request', uitleg: 'Met ingevuld template en link naar het issue.' },
  { naam: 'Checks', uitleg: 'CI en een AI-review kijken mee.' },
  { naam: 'Preview', uitleg: 'Cloudflare zet een testversie met eigen link klaar.' },
  { naam: 'Review', uitleg: 'Een mens keurt goed. De AI keurt nooit zelf goed.' },
  { naam: 'Live', uitleg: 'Na de merge naar main staat de wijziging live.' },
]
