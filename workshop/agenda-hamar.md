# Agenda: Hamar, en dag

Dette er agendaen for endagsworkshopen om spec-drevet agentisk utvikling.
Ha den oppe på egen maskin, så jobber du i eget tempo.
Fasilitator roper opp til teori og recap.
Dagen går fra 09:00 til 15:00.

Forberedelsene står i [WORKSHOP.md](../WORKSHOP.md#forberedelser).
Gjør dem hjemme, minst tre dager før workshopen.

## Hjelp

Står du fast, spør fasilitator.
Har ikke oppsettet ditt virket, sitt sammen med sidemann.
Sjekk «Feilsøking» i [README.md](../README.md#feilsøking) først.
Står du fast på en oppgave, se de ferdige eksemplene i [examples/](../examples/), helst etter at du har prøvd selv.

Claude Code er satt opp til å nekte å lese secrets-filer i repoet.
Blir den nektet å lese en fil, er det med vilje, se [`hooks.md`](hooks.md).
Regelen stopper vanlig lesing, men er ingen sikkerhetsgrense, og Copilot har ingen tilsvarende regel.

Fasilitator tar ikke lange samtaler under oppgavene.
Det du lurer på, noterer vi og tar etterpå.

## Tidsplan

Hver modul har kort teori, en oppgave og en recap.

| Tid | Hva |
|---|---|
| 09:00 | Velkommen og flyten fra ende til ende |
| 09:15 | Modul 1: `AGENTS.md` |
| 10:05 | Modul 2: `SPEC.md` |
| 11:05 | Lunsj |
| 11:50 | Modul 3: Spec review |
| 12:50 | Modul 4: `PLAN.md` og implementering |
| 13:50 | Modul 5: Code review og PR |
| 14:25 | Skills, landskapet og tips |
| 14:45 | En setning fra hver |
| 15:00 | Slutt |

Ta en pause når du trenger det under oppgavene.

## Den røde tråden

Hele dagen følger én flyt, og hver modul er ett steg i den.

`Ingest -> Spec -> Spec review -> Plan -> Implement -> Code review -> PR`

Du velger én story fra [docs/backlog.md](../docs/backlog.md) i første modul.
Er det første gang med en kodeagent, velg en story merket *(liten)*.
Den tar du med deg gjennom alle stegene.
Ingen feiler workshopen fordi storyen ikke ble ferdig.
Det som ikke gikk, er også læring.

## Oppgavekortene

Hvert kort peker til en modul.
Modulen har teorien, oppgaven og spørsmålene til recap.
Les «Start» og «Ferdig når» først.
Bruk «Utforsk» og «Ferdig tidlig» når du har tid.

| # | Modul | Kortet | Ferdig når |
|---|---|---|---|
| 1 | [`AGENTS.md`](agents.md) | To og to: kjør `/init`, commit fila urørt som `AGENTS.md`, og velg en story. Spør agenten hva den lette lengst etter og hva den gjettet på, og rett fila etter det. Er det første gang med en kodeagent, velg en story merket *(liten)*. | `AGENTS.md` er committet, og du kan peke på to linjer som svarer på det agenten lette etter eller gjettet på. |
| 2 | [`SPEC.md`](spec.md) | To og to: la agenten intervjue deg om storyen, med sidemannen som produkteier, og skriv `SPEC.md`. | Du kan peke på to valg fra intervjuet og si hvorfor du valgte dem, og specen har ingen implementasjonssteg. |
| 3 | [Spec review](spec-review.md) | Kjør tre goldfish-reviewere på `SPEC.md`: zoom-out, comprehension og design critic. Avgjør funnene, gjør prompten om til skillen `/goldfish`, og kjør runde 2 med den. Maks tre runder. | Runde 2 er kjørt med `/goldfish`, alle Blocker og Major er rettet eller avvist med begrunnelse, og du har godkjent specen. |
| 4 | [`PLAN.md`](plan.md) | Lag en branch, be agenten skrive `PLAN.md` fra specen uten å endre kode, kjør `/goldfish PLAN.md`, og gi planen til en subagent som implementerer. | Du er på en egen branch, en goldfish har lest `PLAN.md`, første steg er bygget, og sjekken fra planen er kjørt. |
| 5 | [Code review og PR](subagents.md) | Kjør `/goldfish kodeendringene`, rett funnene, og lag en draft-PR med PR-formatet. | Funnene er fulgt opp, og draft-PR-en har kriteriene med bevis. |

### Spec og plan er to steg

Spec og plan er to dokumenter, i to steg.
Specen sier hva og hvorfor.
Planen sier hvordan.
Du skriver specen i kort 2 og planen i kort 4.
Tabellen i [`SPEC.md`](spec.md#spec-og-plan-er-to-ting) viser forskjellen.

### PR-skillen

[`SKILL.md`](skill.md) er ikke en egen modul i Hamar.
I kort 5 kopierer du i stedet en ferdig skill, [examples/skill-pr-beskrivelse.eksempel.md](../examples/skill-pr-beskrivelse.eksempel.md), og lar den skrive PR-beskrivelsen.
Da ser du en skill i bruk, og det tar bare et par minutter.
Har du tid, tilpass den, og les «Utforsk» i [`SKILL.md`](skill.md) for hva som gjør en skill god.

## Dagen

1. **Velkommen og flyten fra ende til ende.**
   Fasilitator viser hele flyten, og hva som endrer seg i arbeidet ditt.
2. **`AGENTS.md`.**
   Teori og kort 1.
3. **`SPEC.md`.**
   Teori om spec og plan, og kort 2.
4. **Spec review.**
   Teori om elephant og goldfish, og kort 3.
5. **`PLAN.md` og implementering.**
   Teori om planen og hand-off til implementer, og kort 4.
6. **Code review og PR.**
   Teori om review-profiler og PR-format, og kort 5.
7. **Skills, landskapet og tips.**
   Hvordan du gjør stegene gjentakbare, og se under.
8. **En setning fra hver.**

## Landskapet

Mønsteret er viktigere enn rammeverket.
Det finnes flere ferdige oppsett som dekker deler av flyten:

- [Elephant Goldfish Model](https://egm.dev/) (`egm-*`-skills): spec review med goldfish, og mer.
- [obra/superpowers](https://github.com/obra/superpowers): skills for hele flyten, blant annet `brainstorming`.
- [mattpocock/skills](https://github.com/mattpocock/skills): små skills, blant annet `grill-me`.
- Ditt eget oppsett: `AGENTS.md`, noen skills og subagenter du har skrevet selv.

Les en skill før du bruker den.
Sjekk lisensen før du kopierer.

## Tips til etterpå

Dette er ikke moduler.
De er korte tips, og du tar dem på egen hånd.

- **`/insights`:** leser øktene dine og lager en rapport om hvordan du jobber.
  Se [`/insights`](insights.md).
- **Hooks:** en regel agenten ikke kan bryte.
  Se [`hooks.json`](hooks.md).
  Vil du vite mer, spør fasilitator etterpå.
- **`/context`:** viser hva agenten faktisk bærer med seg i sesjonen.
- **`/clear` og `/compact`:** bruk `/clear` for en ny oppgave.
  Bruk `/compact` når du jobber videre med samme oppgave og konteksten er full.
  Se [`AGENTS.md`](agents.md).
- **Plan mode:** agenten planlegger uten å endre filer før du godkjenner.
  Vi bruker den ikke i workshopen, for `PLAN.md` er planen du godkjenner.
- **`security-audit`:** en skill for sikkerhetsgjennomgang fra [Cloudflare](https://github.com/cloudflare/security-audit-skill).
  Den passer som en ekstra review-profil før PR.
  Les skillen og lisensen før du installerer den.

## Hva du skal sitte igjen med

1. Kunne jobbe spec-drevet, fra story til PR.
2. Fange feil i specen før koding, og i koden før PR.
3. Bruke ferske subagenter til review og bygging.
4. Kjenne verktøyene som tar det videre. Mønsteret er det viktigste.

## En setning fra hver

Til slutt sier hver av oss én setning: hva gjør du annerledes etter workshopen?
