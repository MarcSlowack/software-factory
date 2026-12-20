---
name: release
description: Bereid een release voor met versienummer en samenvatting. Deployen doet Cloudflare na de merge.
---

# Release

1. Controleer dat `main` groen is en dat er geen open pull requests voor deze release meer zijn.
2. Verhoog de versie in `package.json` (patch, minor of major) op een branch `release/<versie>`.
3. Vat de wijzigingen sinds de vorige release samen uit het logboek en de gemergde pull requests.
4. Open een pull request. Na de merge zet Cloudflare de site automatisch live.
5. Deploy nooit zelf met `wrangler deploy`.
