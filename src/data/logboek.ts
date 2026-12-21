import type { LogItem } from './types'

/**
 * Het bouwlogboek. Nieuwste bovenaan.
 * Elke pull request die de factory verandert, voegt hier een regel toe.
 */
export const logboek: LogItem[] = [
  {
    datum: '2026-12-21',
    titel: 'De factory is af',
    tekst:
      'Ook de ElevenLabs-koppeling voor agents werkt: Marc meldde zich aan in de browser en Claude kon zijn stemmen opvragen. Daarmee staan alle taken van het stappenplan op klaar. Vanaf nu bouwt de factory gewone features.',
    fase: 8,
  },
  {
    datum: '2026-12-21',
    titel: 'Claude kijkt mee in GitHub',
    tekst:
      'De GitHub-koppeling voor agents werkt in lokale Claude-sessies. Aanmelden via de browser lukte niet, dus leest de koppeling nu een token met alleen leesrechten uit de computer van Marc. De eerste vraag, welke issues er openstaan, gaf het juiste antwoord: geen.',
    fase: 2,
  },
  {
    datum: '2026-12-21',
    titel: 'Twee sessies tegelijk aan het werk',
    tekst:
      'Twee Claude-sessies startten op dezelfde seconde, elk aan een eigen issue en op een eigen branch. De ene zette de voortgang in de titel van het tabblad, de andere kortte het logboek in tot de vijf nieuwste regels. Ze waren klaar in 35 en 46 seconden en zaten elkaar niet in de weg.',
    fase: 4,
  },
  {
    datum: '2026-12-21',
    titel: 'Elke sessie een eigen werkplaats',
    tekst:
      'Met een klein script krijgt elke taak een eigen map en een eigen branch, vanaf de nieuwste versie van main. Zo kunnen twee Claude-sessies tegelijk werken zonder elkaar in de weg te zitten. Het script is getest met twee worktrees naast elkaar.',
    fase: 4,
  },
  {
    datum: '2026-12-21',
    titel: 'De eerste terugblik',
    tekst:
      'De factory meet nu drie dingen: hoe snel een pull request gemerged wordt, hoe vaak de review een echte fout vindt en hoe vaak er iets misgaat. In de eerste week werd de helft van de pull requests binnen vier minuten gemerged, leidde de review bij vijf van de zeven pull requests tot een verbetering en waren er drie verstoringen.',
    fase: 6,
  },
  {
    datum: '2026-12-21',
    titel: 'Een plafond op de kosten',
    tekst:
      'De sleutel voor ElevenLabs heeft nu een vaste creditlimiet per periode en mag alleen spraak maken. Cloudflare draait op het gratis plan, dat stopt in plaats van te factureren. Claude Pro heeft een vaste prijs. Alleen het budget voor GitHub Actions moet nog nagekeken worden.',
    fase: 6,
  },
  {
    datum: '2026-12-21',
    titel: 'Tien taken door de lopende band',
    tekst:
      'Sinds de eerste test zijn tien taken van issue tot merge gegaan, telkens met een eigen branch, een groene check en een merge door Marc. Sinds pull request 14 kijkt ook Claude elke wijziging na. Daarmee is de werkstroom van fase 3 bewezen.',
    fase: 3,
  },
  {
    datum: '2026-12-21',
    titel: 'De eerste taak vanuit een issue',
    tekst:
      'Claude bouwde voor het eerst een taak die in een GitHub-issue stond: de kop toont nu wanneer de factory voor het laatst is bijgewerkt. Marc schreef het issue met acceptatiecriteria, Claude maakte de branch, de test en de pull request.',
    fase: 5,
  },
  {
    datum: '2026-12-20',
    titel: 'Het logboek spreekt',
    tekst:
      'Voorlezen werkt nu echt op de live site. De sleutel stond eerst bij de bouwinstellingen en niet bij de Worker zelf. Via de Cloudflare-koppeling zag Claude dat de Worker geen enkel secret had. Na de correctie kwam de eerste audio meteen terug.',
    fase: 8,
  },
  {
    datum: '2026-12-20',
    titel: 'De site krijgt een stem',
    tekst:
      'Elke regel in dit logboek kan nu voorgelezen worden. De Worker op Cloudflare vraagt de audio op bij ElevenLabs en bewaart die in KV, zodat dezelfde tekst maar een keer betaald wordt. De eerste AI-review vond dat de gewone cache op workers.dev niet werkt.',
    fase: 8,
  },
  {
    datum: '2026-12-20',
    titel: 'Een tweede paar ogen',
    tekst:
      'Elke pull request krijgt een review van Claude, als advies voor de menselijke reviewer. Met @claude in een issue kan een taak ook vanuit GitHub gestart worden.',
    fase: 5,
  },
  {
    datum: '2026-12-20',
    titel: 'De site staat live',
    tekst:
      'Cloudflare is gekoppeld. Elke pull request krijgt een eigen testlink, en na de merge naar main staat de site binnen een minuut live.',
    fase: 7,
  },
  {
    datum: '2026-12-20',
    titel: 'De spelregels zijn rond',
    tekst:
      'Marc werkt alleen met Claude Pro: hij schrijft de taken, reviewt en merget. Er is een Cloudflare-account, zodat de site binnenkort live kan.',
    fase: 0,
  },
  {
    datum: '2026-12-20',
    titel: 'Main is beschermd',
    tekst:
      'De code staat op GitHub. Wijzigingen aan main kunnen alleen nog via een pull request met een groene check. Dit is de eerste pull request die zo binnenkomt.',
    fase: 1,
  },
  {
    datum: '2026-12-20',
    titel: 'Agentregels en vaste werkwijzen',
    tekst:
      'CLAUDE.md, permissies, hooks, drie skills en twee subagents staan in de repository. Elke agent werkt nu met dezelfde regels.',
    fase: 2,
  },
  {
    datum: '2026-12-20',
    titel: 'Het fundament staat',
    tekst:
      'TypeScript, React en Vite opgezet, met lint, formattering, typecheck en tests achter een commando: npm run check. De CI-workflow en templates zijn klaar.',
    fase: 1,
  },
  {
    datum: '2026-12-20',
    titel: 'Start van scratch',
    tekst:
      'Doel vastgelegd: deze website is het pilotproject. Hij wordt door de factory zelf gebouwd en laat zien hoe ver die is.',
    fase: 0,
  },
]
