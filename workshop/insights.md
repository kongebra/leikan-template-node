# `/insights`

*Gjelder Claude Code.*
Har du en annen harness, se [andre harnesser](../WORKSHOP.md#andre-harnesser) for noe tilsvarende.

**Mål:** du gjør ett funn fra `/insights` om til en regel, en skill eller en hook.

**Du trenger:** noen økter med agenten på maskinen din.
Har du få, blir rapporten tynn.

`/insights` leser de siste øktene dine på maskinen og lager en rapport om hvordan du jobber: hva som går galt, hva du kan prøve, og forslag til instruksfila.
Rapporten ligger i `~/.claude/usage-data/report.html`.
Den viser navnene på prosjektene dine, så ikke del den på skjerm.

**Start**

Start `/insights` i en egen terminal først, så går den mens du gjør noe annet.
Les rapporten og plukk ett funn.
Sorter det med tabellen under:

- **Regel:** legg den inn i `AGENTS.md` eller den personlige fila nå.
  Spør om agenten gjør feil uten den, før du legger den inn.
- **Skill:** forbedre en skill du har, eller lag en ny, se [`SKILL.md`](skill.md).
- **Hook:** noter den.
  Du lager den i [`hooks.json`](hooks.md).

**Hvor hører feilen hjemme?**

| Agenten gjorde feil | Løs det med |
|---|---|
| Den visste det ikke | regel i `AGENTS.md` |
| Det kan sjekkes | test |
| Det må aldri skje | hook |
| Det gjentar seg | skill |
| Det er mekanisk | script |

Økter eldre enn 30 dager slettes som standard.
Kjør den gjerne hver sprint, og gjør ett funn om til en regel, skill eller hook.

**Utforsk**

- Hvilket funn overrasket deg?
- Spør agenten om den gjør feil uten regelen du vil legge inn.
  Hvis ikke, kutt regelen.
- Hører funnet hjemme i flere av radene i tabellen?
  Velg den billigste løsningen som holder.

**Ferdig tidlig**

- Hjelp sidemann.
- Ta et funn til, og sorter det med tabellen.
- Les rapporten sammen med sidemann.
  Kjenner dere igjen hverandres funn?

**Ferdig når:** regelen er lagt inn, skillen er forbedret, eller hooken er notert.

**Recap:**

1. Hvilket funn plukket du?
2. Hvor hørte det hjemme, og hvorfor?
