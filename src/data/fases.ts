import type { Fase } from './types'

/**
 * De fases uit het stappenplan, met de echte stand van de bouw.
 * Werk dit bestand bij in dezelfde pull request die een taak afrondt.
 */
export const fases: Fase[] = [
  {
    nummer: 0,
    titel: 'Doel en spelregels',
    week: 'Week 1',
    samenvatting: 'Wat de factory oplevert en wat agents wel en niet mogen.',
    taken: [
      { titel: 'Pilotproject gekozen: deze website', status: 'klaar' },
      { titel: 'Doel in een zin opgeschreven', status: 'klaar' },
      { titel: 'Grenzen voor agents vastgelegd in CLAUDE.md', status: 'klaar' },
      { titel: 'Rollen vastgelegd: Marc schrijft taken, reviewt en merget', status: 'klaar' },
      { titel: 'Abonnement gekozen: Claude Pro', status: 'klaar' },
      { titel: 'Drie meetpunten gekozen', status: 'klaar' },
    ],
  },
  {
    nummer: 1,
    titel: 'Het fundament',
    week: 'Week 1',
    samenvatting: 'Vangrails die elke wijziging automatisch controleren.',
    taken: [
      { titel: 'Build en tests met een commando (npm run check)', status: 'klaar' },
      { titel: 'Linting, formattering en typechecks', status: 'klaar' },
      { titel: 'CI-workflow voor GitHub Actions geschreven', status: 'klaar' },
      { titel: 'Pull request- en issue-templates', status: 'klaar' },
      { titel: 'Secrets buiten de repository (.gitignore)', status: 'klaar' },
      { titel: 'Repository op GitHub aangemaakt', status: 'klaar' },
      { titel: 'Branch protection op main met verplichte checks', status: 'klaar' },
    ],
  },
  {
    nummer: 2,
    titel: 'Claude Code inrichten',
    week: 'Week 2',
    samenvatting: 'Regels, rechten en vaste werkwijzen in de repository zelf.',
    taken: [
      { titel: 'CLAUDE.md met commando’s en harde regels', status: 'klaar' },
      { titel: 'Permissies in .claude/settings.json', status: 'klaar' },
      { titel: 'Hook die na elke bewerking formatteert', status: 'klaar' },
      { titel: 'Hook die .env en secrets blokkeert', status: 'klaar' },
      { titel: 'Skills: /nieuwe-feature, /bugfix, /release', status: 'klaar' },
      { titel: 'Subagents: tester en reviewer', status: 'klaar' },
      { titel: 'MCP-koppelingen (GitHub, later ElevenLabs)', status: 'gepland' },
    ],
  },
  {
    nummer: 3,
    titel: 'Van taak tot merge',
    week: 'Week 2 tot 3',
    samenvatting: 'Elke taak volgt dezelfde lopende band.',
    taken: [
      { titel: 'Werkstroom vastgelegd in CLAUDE.md en skills', status: 'klaar' },
      { titel: 'Eerste taak via de volledige werkstroom gemerged', status: 'gepland' },
      { titel: 'Vijf kleine taken gemerged', status: 'gepland' },
    ],
  },
  {
    nummer: 4,
    titel: 'Parallel werken',
    week: 'Week 3',
    samenvatting: 'Meerdere agents tegelijk, elk in een eigen worktree.',
    taken: [
      { titel: 'Worktrees ingericht', status: 'gepland' },
      { titel: 'Twee parallelle sessies op aparte taken', status: 'gepland' },
    ],
  },
  {
    nummer: 5,
    titel: 'Reviews en kwaliteitspoorten',
    week: 'Week 3 tot 4',
    samenvatting: 'Elke pull request krijgt een AI-review naast de CI-checks.',
    taken: [
      { titel: 'Workflows voor AI-review en @claude', status: 'klaar' },
      { titel: 'OAuth-token als GitHub Secret', status: 'klaar' },
      { titel: 'AI-review getest op een pull request', status: 'gepland' },
      { titel: '@claude werkt in issues', status: 'gepland' },
      { titel: 'Security-scan (Dependabot)', status: 'klaar' },
    ],
  },
  {
    nummer: 6,
    titel: 'Veiligheid, kosten en meten',
    week: 'Week 4 en doorlopend',
    samenvatting: 'Meten wat de factory oplevert en kost, en bijsturen.',
    taken: [
      { titel: 'Kostenlimieten ingesteld', status: 'gepland' },
      { titel: 'Eerste wekelijkse terugblik', status: 'gepland' },
    ],
  },
  {
    nummer: 7,
    titel: 'Cloudflare als uitleverlaag',
    week: 'Week 4 tot 5',
    samenvatting: 'Elke pull request een testlink, na de merge live.',
    taken: [
      { titel: 'wrangler.jsonc in de repository', status: 'klaar' },
      { titel: 'Cloudflare-account aangemaakt', status: 'klaar' },
      { titel: 'Repository gekoppeld via Workers Builds', status: 'klaar' },
      { titel: 'Preview builds per pull request', status: 'klaar' },
      { titel: 'Merge naar main gaat automatisch live', status: 'klaar' },
    ],
  },
  {
    nummer: 8,
    titel: 'ElevenLabs voor stem en audio',
    week: 'Week 5 en verder',
    samenvatting: 'De website leest zijn eigen bouwlogboek voor.',
    taken: [
      { titel: 'Besloten: het bouwlogboek wordt voorgelezen', status: 'klaar' },
      {
        titel: 'Worker die ElevenLabs aanroept, met opslag in KV',
        status: 'wacht',
        noot: 'Testen met sleutel',
      },
      { titel: 'Skill /stem met vaste stemkeuze', status: 'klaar' },
      { titel: 'ElevenLabs-MCP in .mcp.json', status: 'wacht', noot: 'Nog niet getest' },
      { titel: 'API-sleutel als secret in Cloudflare', status: 'wacht', noot: 'Sleutel van Marc' },
      { titel: 'Voorlezen getest op de live site', status: 'gepland' },
    ],
  },
]
