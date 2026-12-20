---
name: stem
description: Werk aan stem en audio met ElevenLabs volgens de vaste keuzes van de factory.
---

# Stem en audio

Vaste keuzes:

- Stem: `ELEVENLABS_VOICE_ID` in `wrangler.jsonc`. Verander die alleen als Marc erom vraagt.
- Model: `eleven_multilingual_v2`, taal Nederlands, rustige en duidelijke toon.
- De browser praat nooit rechtstreeks met ElevenLabs. Alles loopt via `worker/index.ts`, met de
  sleutel als Cloudflare-secret `ELEVENLABS_API_KEY`.

Kostenregels:

- Lees alleen vaste tekst voor (zoals het logboek), nooit vrije invoer van bezoekers.
- Houd tekst onder `MAX_TEKENS` uit `src/lib/voorlezen.ts`.
- Bewaar audio in KV (binding `AUDIO`), niet in de Cache API: die werkt niet op workers.dev.
  Dezelfde tekst mag maar een keer betaald worden. KV is eventually consistent: twee gelijktijdige
  eerste aanvragen kunnen allebei betalen. Dat is geaccepteerd, want het gebeurt hooguit een keer per regel.
- Oude audio (na een gewijzigde tekst, stem of model) blijft bewust in KV staan: dat kost bijna
  niets, en zo hoeft niets opnieuw betaald te worden als een wijziging wordt teruggedraaid.

Werkwijze:

1. Schrijf eerst tests voor de Worker met een nep-`fetch`. Roep ElevenLabs nooit aan in tests.
2. Draai `npm run check`.
3. Zet in de pull request dat de reviewer de audio in de testlink moet beluisteren.
4. Stemmen klonen alleen met schriftelijke toestemming van de persoon van wie de stem is.
