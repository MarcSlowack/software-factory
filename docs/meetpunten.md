# Meetpunten van de factory

De factory meet drie dingen. Elke wekelijkse terugblik rapporteert ze, zodat je ziet of de factory
beter of slechter wordt.

## 1. Doorlooptijd

De tijd van het openen van een pull request tot de merge. We rapporteren de mediaan, omdat een
enkele trage pull request het gemiddelde scheef trekt.

- Bron: `created_at` en `merged_at` van gemergde pull requests (GitHub API).
- Dependabot telt niet mee, want die wacht op Marc en niet op de factory.

## 2. Reviewwaarde

Het aandeel gereviewde pull requests waarbij de AI-review leidde tot een extra commit. Dat laat
zien of de review echte fouten vindt, en niet alleen meeleest.

- Bron: pull requests met een review van `claude[bot]` en meer dan een commit.
- Te laag (bijna nooit een bevinding): de review is te mild. Te hoog (altijd een bevinding): de
  agent die bouwt, maakt te veel fouten.

## 3. Verstoringen

Het aantal keer dat iets buiten de normale werkstroom misging en een mens moest ingrijpen. Denk
aan een mislukte build, een verkeerde instelling of een storing bij een dienst.

- Bron: het logboek en de pull requests van die week.
- Doel: elke verstoring krijgt een afspraak, zodat dezelfde fout niet terugkomt.
