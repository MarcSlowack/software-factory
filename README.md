# Software factory: website

De website die laat zien hoe een TypeScript software factory met AI-agents gebouwd wordt. Het is
tegelijk het eerste product van die factory: agents bouwen hem, een mens reviewt en merget.

## Starten

```bash
npm install
npm run dev
```

Alles controleren zoals CI dat doet:

```bash
npm run check
```

## Hoe de factory werkt

1. Een taak wordt een issue (template "Taak voor de factory").
2. Claude Code pakt het op met `/nieuwe-feature` of `/bugfix`, in een eigen branch.
3. De pull request draait CI (`npm run check`) en krijgt een previewlink van Cloudflare.
4. Een mens reviewt en merget. Cloudflare zet `main` automatisch live.

Regels voor agents staan in [CLAUDE.md](CLAUDE.md). De stand van de bouw staat in
[`src/data/fases.ts`](src/data/fases.ts) en is wat de website toont.
