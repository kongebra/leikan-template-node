# Agenda: Toscana, to dager

Dette er agendaen for begge dagene.
Ha den oppe på egen maskin, så jobber du i eget tempo.
Fasilitator roper opp til teori og recap.
Klokkeslett får du på stedet.

Oppgavene bruker user stories fra [docs/backlog.md](../docs/backlog.md).
Domenet er beskrevet i [docs/TRONDER_LEIKAN.md](../docs/TRONDER_LEIKAN.md).
Teknisk oppsett står i [README.md](../README.md).

## Forberedelser

Forberedelsene står i [WORKSHOP.md](../WORKSHOP.md#forberedelser).
Gjør dem hjemme, minst tre dager før workshopen.

Til denne workshopen gjelder dette i tillegg:

- Du har lisens til harnessen din.
  Mangler du lisens, si fra til fasilitator i god tid.
- Hvis noe stopper, sjekk «Feilsøking» i [README.md](../README.md#feilsøking) først.
  Meld så fra i kanalen fasilitator oppgir, med feilmeldingen.

## Hjelp

Bruk kanalen fasilitator oppgir for spørsmål og feilmeldinger.
Spør også sidemann.

## Modulene i rekkefølge

Dag 1 er mest mulig hands-on.
Bruk agenten til alt, og start en fersk økt per oppgave.
Dag 2 starter med `/insights`, som leser øktene dine fra dag 1.

I [`AGENTS.md`](agents.md) velger du én story, og den tar du med deg videre.
Ingen feiler workshopen fordi storyen ikke ble ferdig.
Det som ikke gikk, er også læring.

Flyten gjennom dagene er denne:

`Ingest -> Spec -> Spec review -> Plan -> Implement -> Code review -> PR`

| Dag | Modul |
|---|---|
| 1 | [`AGENTS.md`](agents.md) |
| 1 | [`SPEC.md`](spec.md) |
| 1 | [Spec review](spec-review.md) |
| 1 | [`PLAN.md`](plan.md) |
| 1 | [`SKILL.md`](skill.md) |
| 2 | Holder `AGENTS.md`-en din? |
| 2 | [`/insights`](insights.md) |
| 2 | [`hooks.json`](hooks.md) |
| 2 | [`SUBAGENTS.md`](subagents.md) |
| 2 | [`SUMMARY.md`](summary.md) |

## Dag 1

### [`AGENTS.md`](agents.md)

Gjør modulen som den står.
I recap: hva gjør du første dag på et nytt prosjekt?

### [`SPEC.md`](spec.md)

Gjør modulen som den står.
Du skriver specen for storyen du valgte.
Planen kommer i [`PLAN.md`](plan.md).

### [Spec review](spec-review.md)

Gjør modulen som den står.
Du godkjenner specen selv før du går videre.

### [`PLAN.md`](plan.md)

Gjør modulen som den står.
Du planlegger og implementerer fra den godkjente specen.
Hvor mye du styrer underveis, er opp til deg.

### [`SKILL.md`](skill.md)

Gjør modulen som den står.
Gjør gjerne flyten fra de tre foregående modulene til en skill: intervju, spec, plan mode og bevis.
Bruk skillen resten av workshopen, og forbedre den når den bommer.
I recap: hvilken skill tar du med i det daglige arbeidet?

### Før du går

Hvor hører en feil agenten gjorde hjemme?

| Agenten gjorde feil | Løs det med |
|---|---|
| Den visste det ikke | regel i `AGENTS.md` |
| Det kan sjekkes | test |
| Det må aldri skje | hook |
| Det gjentar seg | skill |
| Det er mekanisk | script |

Ingen lekser.
Hvil hodet.
I morgen starter vi med å se om `AGENTS.md`-en din holder, og med `/insights` på øktene fra i dag.

## Dag 2

### Holder `AGENTS.md`-en din?

Start `/insights` i en egen terminal først, så går den mens du tester.

Start en fersk sesjon.
Ta neste steg i storyen din, uten hjelp.
Klarer agenten seg med det du skrev i går?

### [`/insights`](insights.md)

Gjør modulen som den står.
Du har øktene fra dag 1 å lese.
Hook-funnet noterer du, og du lager det i [`hooks.json`](hooks.md) rett etterpå.

### [`hooks.json`](hooks.md)

Gjør modulen som den står.
Ta gjerne hook-funnet fra `/insights`, eller det testen av `AGENTS.md` viste.
I plenum ser vi på et forslag til en felles standard for teamet.
I recap: blir vi enige om den felles standarden?
Spør også: hva ville teamet ditt krevd av sandkasse og tillatelser?

### [`SUBAGENTS.md`](subagents.md)

Gjør modulen som den står.
Dette er code review og PR for storyen din.
Bruk PR-formatet i modulen.
Har du laget en skill for PR-formatet, bruk den.
I recap: hva ville du stolt på en agent-review med?

### [`SUMMARY.md`](summary.md)

Gjør modulen som den står.
I tillegg til valgene i modulen:

- Ta det med til ditt eget repo.
  Bruk bare agenter som eieren av koden har sagt ja til.
- Finn feilen i tre PR-er fra fasilitator.
  Finn den selv først, så med en agent i fersk kontekst, og sammenlign.
  Lot agenten seg lure av teksten den leste?

### Hva lærte vi?

Dette tar vi i plenum.
Spørsmålene står i slutten av [`SUMMARY.md`](summary.md).

## Hva du sitter igjen med

1. Hva som hører hjemme i `AGENTS.md`.
2. En spec en fersk leser kan sjekke koden mot, og forskjellen på spec og plan.
3. Erfaring med spec review med goldfish-subagenter.
4. Når en `SKILL.md` lønner seg.
5. Hvordan hooks og sandkasse stopper det som aldri skal skje.
6. Erfaring med code review med subagent før PR, og et fast PR-format.
7. Kunnskap til å foreslå et oppsett for teamet ditt.
