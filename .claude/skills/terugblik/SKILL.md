---
name: terugblik
description: Maak de wekelijkse terugblik van de factory met de drie meetpunten uit docs/meetpunten.md.
---

# Wekelijkse terugblik

Maak elke week een terugblik in `docs/terugblikken/<jaar>-w<week>.md`. Gebruik de vorige
terugblik als voorbeeld en `docs/meetpunten.md` voor de definities.

## Stappen

1. Haal de gemergde pull requests van de week op:
   `gh api 'repos/MarcSlowack/software-factory/pulls?state=closed&per_page=100'`.
   Laat Dependabot weg bij de doorlooptijd.
2. Bereken de drie meetpunten:
   - Doorlooptijd: mediaan van `merged_at - created_at`.
   - Reviewwaarde: aandeel PR's met een review van `claude[bot]` en meer dan een commit.
   - Verstoringen: tel wat buiten de werkstroom misging (logboek, PR-opmerkingen).
3. Schrijf de terugblik met de koppen: Cijfers, Wat goed ging, Wat misging, Afspraken, Volgende
   week. Kort en in volzinnen, in het Nederlands.
4. Vergelijk met vorige week. Noem of elk meetpunt beter of slechter werd.
5. Voeg een regel toe aan `src/data/logboek.ts` en open een pull request volgens de werkstroom.

## Regels

- Alleen cijfers die je zelf hebt nagekeken. Schrijf erbij wat je niet kon controleren.
- Elke verstoring krijgt een afspraak.
