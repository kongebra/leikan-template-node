# `SPEC.md`

**Mål:** du skriver en spec som en fersk leser kan sjekke koden mot, og du vet forskjellen på en spec og en plan.

**Du trenger:** en `AGENTS.md`, se [`AGENTS.md`](agents.md), og en story.
Har du ikke valgt story, velg en fra [docs/backlog.md](../docs/backlog.md).

**Plass i flyten:** Ingest -> **Spec** -> Spec review -> Plan -> Implement -> Code review -> PR.
Denne modulen dekker Ingest og Spec.
Neste steg er [spec review](spec-review.md).

## Spec og plan er to ting

Agenten bygger bedre når den vet hva som skal bli sant, før den bestemmer hvordan.
Derfor skriver vi to dokumenter, i to omganger.

| | Spec (`SPEC.md`) | Plan (`PLAN.md`) |
|---|---|---|
| Svarer på | Hva systemet gjør, og hvorfor | Stegene agenten tar |
| Skrevet for | En reviewer | Agenten som implementerer |
| Levetid | Stabil | Kastes etter bruk |
| Nivå | Krav som kan sjekkes | Filer og steg |

Står det filnavn og steg i specen, hører det hjemme i planen.
Planen lager du i [`PLAN.md`](plan.md).

## Ingest

Ingest er det som kommer inn i flyten.
Det kan være en idé, en user story, eller en oppgave fra et system som Azure DevOps eller Jira.
Her bruker vi en story fra backlogen.

Før agenten skriver noe, bør den intervjue deg.
Det kalles grilling.
Agenten stiller spørsmål om det du ikke har tenkt på, og du svarer.
Specen blir bedre fordi hullene dukker opp før de står på papir.

## Spec

`SPEC.md` skrives for en reviewer som ikke var med i intervjuet.
Den skal ha:

- **Bakgrunn:** hva storyen gjelder, og hvorfor den finnes.
- **Akseptkriterier:** hva som skal være sant etterpå.
  Hvert kriterium skal kunne sjekkes.
- **Ikke-mål:** hva vi bevisst ikke gjør.
- **Åpne spørsmål:** det du ikke vet ennå.

Den skal ikke ha implementasjonssteg.
Et akseptkriterium kan sjekkes når en annen kan svare ja eller nei ved å kjøre en kommando, kjøre en test eller klikke seg gjennom.

| Kan ikke sjekkes | Kan sjekkes |
|---|---|
| Poengvisningen er forståelig. | Scoreboardet viser for hver deltaker hvor mange poeng hvert spill ga. |
| Det er enkelt å registrere fra mobil. | En arrangør registrerer pallen fra mobil på under ett minutt. |
| Feil håndteres. | Samme person på to pallplasser gir en feilmelding, og ingenting lagres. |

## Hvor specen bor

`SPEC.md` og `PLAN.md` er stillas for økten.
Du legger dem i rota av repoet, og git ignorerer dem (se `.gitignore`).
Grunnen er at kontrakten ikke skal bo i en fil som blir liggende i repoet og bli gammel.

- **Work itemet** er kontrakten.
  Akseptkriteriene ligger der.
- **PR-beskrivelsen** har et kort sammendrag, akseptkriteriene som sjekkliste med bevis (testnavn eller kommando), og en lenke til work itemet.
- **Bare et hvorfor som ikke er opplagt**, for eksempel et valg mellom to løsninger, hører hjemme i en ADR eller et datert designnotat.

Når specen er godkjent, kopierer du akseptkriteriene til work itemet.
I workshopen finnes det ingen tracker.
Storyen i [docs/backlog.md](../docs/backlog.md) er work itemet.
PR-formatet bruker du i [`SUBAGENTS.md`](subagents.md).

## Oppgave

**Start**

1. Start en fersk sesjon.
   Gi agenten storyen din.
2. Be agenten intervjue deg om storyen, ett spørsmål om gangen, før den skriver noe.
   Be den lese koden der storyen treffer, så spørsmålene bygger på det som faktisk finnes.
   Spør agenten om noe ingen kan svare på, fordi produkteieren er borte?
   Svar med din beste vurdering, og før det opp som et åpent spørsmål i specen.
   Se [examples/SPEC.eksempel.md](../examples/SPEC.eksempel.md).
3. Be agenten skrive `SPEC.md` fra intervjuet, med bakgrunn, akseptkriterier, ikke-mål og åpne spørsmål.
   Ingen implementasjonssteg.
4. Les specen som en reviewer.
   Kutt filnavn og steg.
   Kan du sjekke hvert akseptkriterium?

**Utforsk**

- Hvilket spørsmål i intervjuet endret specen mest?
- Be agenten gjøre hvert akseptkriterium om til noe den kan kjøre.
  Hvilke ble ikke sjekkbare?
- Hva er et ikke-mål som en annen ville tatt for gitt?
- Vil du ha mer struktur på intervjuet, finnes det ferdige skills: `grill-me` fra [mattpocock/skills](https://github.com/mattpocock/skills), `brainstorming` fra [obra/superpowers](https://github.com/obra/superpowers) og `egm-brainstorm` fra [Elephant Goldfish Model](https://egm.dev/).
  Les skillen før du bruker den.

**Ferdig tidlig**

- Hjelp sidemann.
- Skriv en spec for samme story uten intervju, i en ny fersk sesjon.
  Legg dem side om side.
  Hva mangler i den uten intervju?
- Gi specen til sidemann.
  Be hen finne ett akseptkriterium som ikke kan sjekkes.
- Prøv en av grilling-skillene over, og sammenlign spørsmålene med de agenten stilte på egen hånd.

**Ferdig når:** `SPEC.md` finnes i rota, hvert akseptkriterium kan svares ja eller nei med en kommando, en test eller et klikk, og specen har ingen implementasjonssteg.

**Recap:**

1. Hvilket spørsmål i intervjuet endret specen mest?
2. Hvilket akseptkriterium var vanskeligst å gjøre sjekkbart?
3. Hva stod i utkastet ditt som hørte hjemme i planen?
