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
| Nivå | Krav som kan sjekkes | Filer og steg |

Står det filnavn og steg i specen, hører det hjemme i planen.
Planen lager du i [`PLAN.md`](plan.md).

## Ingest

Ingest er det som kommer inn i flyten.
Det kan være en idé, en user story, eller en oppgave fra et system som Azure DevOps eller Jira.
Her bruker vi en story fra backlogen.

Før agenten skriver noe, bør den intervjue deg.
Agenten stiller spørsmål om det du ikke har tenkt på, og du svarer.
Specen blir bedre fordi hullene dukker opp før de står på papir.

Mange kaller det *grilling*, etter skillen `grill-me` fra Matt Pocock.
Ideen er gammel: «No-one knows exactly what they want», skrev Thomas og Hunt i The Pragmatic Programmer.
Det nye er at det er agenten som spør.

## Spec

`SPEC.md` skrives for en reviewer som ikke var med i intervjuet.
Det finnes ingen fasit på seksjoner, men en spec kan ha:

- **Hvorfor (bakgrunn):** hva storyen gjelder, og hvorfor den finnes.
- **Mål og ikke-mål:** hva som skal skje, og hva vi bevisst ikke gjør.
- **Akseptkriterier eller bevis:** hva som skal være sant etterpå.
  Hvert kriterium skal kunne sjekkes.
  Målene kan være overordnede hvis en bevis-seksjon gjør dem sjekkbare, for eksempel tester som feiler før endringen og passerer etter.
- **Alternativer:** veiene du vurderte, og hvorfor du valgte én.
- **Åpne spørsmål:** det du ikke vet ennå.

En liten endring trenger noen linjer per seksjon. En stor trenger mer.

Den skal ikke ha implementasjonssteg.
Det klienten ser, er spec: statuskode, feilmelding, skjermtekst, synlig etikett og tastaturoppførsel.
Hvordan det bygges, er plan: klasser, filer, validatorer, indekser, aria-attributter, biblioteker og migreringer.
Et akseptkriterium kan sjekkes når en annen kan svare ja eller nei ved å kjøre en kommando, kjøre en test eller klikke seg gjennom.
Se etter uklare ord som *trygt*, *raskt*, *riktig*, *enkelt*, *håndtere* og *bør*.
Skriv dem om til «når …, så …»: når noe skjer, så ser vi noe du kan observere, som en statuskode, en tekst på skjermen, et tall eller en tast.

| Kan ikke sjekkes | Kan sjekkes |
|---|---|
| Poengvisningen er forståelig. | Scoreboardet viser for hver deltaker hvor mange poeng hvert spill ga. |
| Det er enkelt å registrere fra mobil. | En arrangør registrerer pallen fra mobil på under ett minutt. |
| Feil håndteres. | Samme person på to pallplasser gir en feilmelding, og ingenting lagres. |

## Hvor specen bor

Det finnes ingen fasit, så avtal det per prosjekt.

- **Commit:** teamet reviewer og vedlikeholder specen, som i GitHub spec-kit, OpenSpec og Kiro.
- **Som oppgave:** specen blir en issue i trackeren, som i mattpocock/skills.
- **Engangsfil:** du bygger fra den og kaster den etterpå.

Uansett bør akseptkriteriene havne i work itemet og i PR-beskrivelsen.
PR-beskrivelsen har et kort sammendrag, akseptkriteriene som sjekkliste med bevis (testnavn eller kommando), og en lenke til work itemet.
Et hvorfor som ikke er opplagt, for eksempel et valg mellom to løsninger, hører hjemme i en ADR eller et datert designnotat.

I workshopen bruker vi engangsfil.
`SPEC.md` og `PLAN.md` ligger i rota, og git ignorerer dem allerede (se `.gitignore`). Tar du flere stories, bruk `SPEC-<nr>.md` og `PLAN-<nr>.md`. Git ignorerer dem også.
Det finnes ingen tracker, så storyen i [docs/backlog.md](../docs/backlog.md) er work itemet.
PR-formatet bruker du i [`SUBAGENTS.md`](subagents.md).

## Oppgave

**Start**

Fortsett to og to.
Hver har sin egen story, og sidemannen er produkteieren din.

1. Start en fersk sesjon, eller en ny chat i Copilot.
   Gi agenten storyen din, og be den intervjue deg før den skriver noe:

   ```text
   Les storyen under og koden den treffer.
   Grill meg grundig til vi har en felles forståelse.
   Det du finner i koden, bruker du. Bekreft med meg.
   Ett spørsmål om gangen, med din anbefaling.
   Ikke skriv noe før jeg sier fra.
   ```

   Dette kalles ofte *grilling*: agenten drar informasjonen ut av deg.
   Det er lettere å velge mellom forslag enn å finne opp et svar i et domene du ikke kjenner.
   Velger du anbefalingen, vit hvorfor.
   Det du ikke vet, får ingen prompt ut av deg. Noter spørsmålet, og ta det med PO, TL eller teamet.
   Vil du ha flere valg per spørsmål, legg til «Bruk 1-3-1: ett problem, tre alternativer, én anbefaling».

2. Vet du ikke svaret, kan sidemann eller fasilitator svare som produkteier.
   Hen leser storyen din og svarer ut fra den, med en grunn.
   Ingen får svare «du bestemmer» eller bare «ta anbefalt».
   Vet ingen av dere svaret, skriv beste gjetning som et åpent spørsmål, for eksempel «Antar innlogget admin».
   Stopp etter 5-8 spørsmål, eller når du har svar på det som betyr noe.
3. Be agenten skrive specen fra svarene til `SPEC.md` (eller `SPEC-<nr>.md`), med hvorfor, mål og ikke-mål, akseptkriterier, alternativer og åpne spørsmål.
   Be den merke hver antagelse med `[ANTATT]`, og liste dem under åpne spørsmål.
4. Les specen som en reviewer.
   Det klienten ser, er spec. Hvordan det bygges, er plan.
   Står det en klasse, en fil, en validator, en indeks eller et aria-attributt, flytt det ut.
   Kan hvert akseptkriterium svares ja eller nei med en kommando, en test eller et klikk?
   Frontend har ingen tester i repoet, så et klikk med beskrevne steg er en gyldig sjekk.

Se på [examples/SPEC.eksempel.md](../examples/SPEC.eksempel.md) etter at dere har prøvd, ikke før.

**Utforsk**

- Spør agenten: «Hva ville du bygget i tillegg, om ingen stoppet deg?»
  Svaret er ikke-målene dine.
- Spør om det ingen tenker på: sikkerhet, data og migrering.
- Vil du ha mer struktur på intervjuet, finnes det ferdige skills: `grill-me` fra [mattpocock/skills](https://github.com/mattpocock/skills), `brainstorming` fra [obra/superpowers](https://github.com/obra/superpowers) og `egm-brainstorm` fra [Elephant Goldfish Model](https://egm.dev/).
  Les skillen før du bruker den.
  Vi bruker vanlig prompt i dag, slik at alle får samme utgangspunkt.
- Har du superpowers installert, kan `brainstorming` starte av seg selv.
  Den skriver specen til `docs/superpowers/specs/` og committer den.
  Be den skrive til `SPEC.md` i stedet, eller kjør den og sammenlign med vanlig prompt.
  `grill-me` starter bare når du skriver `/grill-me`.

**Ferdig tidlig**

- Hjelp sidemann.
- Skriv kriteriene som tester som feiler mot dagens kode.
  Det er broen til test først i [`PLAN.md`](plan.md).
- Skriv en spec for samme story uten intervju, i en ny fersk sesjon.
  Legg dem side om side.
  Hva mangler i den uten intervju?
- Prøv en av intervju-skillene over, og sammenlign spørsmålene med de agenten stilte på egen hånd.

**Ferdig når:** `SPEC.md` finnes i rota, og du kan peke på to valg fra intervjuet som ikke stod i storyen, og si hvorfor du valgte dem.

**Recap:**

1. Hvilket svar fra intervjuet endret specen mest?
2. Hvilket åpent spørsmål ville du ventet på en ekte produkteier for, og hvor skriver du ned svaret?
3. Hvilket kriterium skrev agenten som ingen ba om?
