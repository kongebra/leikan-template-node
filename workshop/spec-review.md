# Spec review

**Mål:** du lar subagenter med fersk kontekst finne hull i specen før agenten bygger, og du bestemmer selv hva som endres.

**Du trenger:** en `SPEC.md`, se [`SPEC.md`](spec.md).
Har du ikke en, skriv en kort spec for storyen din først.

**Plass i flyten:** Ingest -> Spec -> **Spec review** -> Plan -> Implement -> Code review -> PR.

Spec review lager ingen egen fil.
Funnene kan stå i sesjonen din.

## Elephant og goldfish

Du kjenner specen for godt.
Du og agenten har snakket om storyen, og dere fyller begge inn det som mangler uten å merke det.
En leser som ikke var med, ser hullene.

Spec review bruker Elephant Goldfish Model (EGM):

- **Elephant:** økta med full kontekst.
  Den har intervjuet deg og skrevet specen.
- **Goldfish:** ferske subagenter som bare leser specen, og noen av dem den ekte koden.
  De har ikke samtalen, og derfor ingen bias fra den.
- **Du:** tar avgjørelsene og godkjenner specen før noen implementerer.
  Agenten godkjenner ikke sin egen spec.

Forstår en goldfish ikke specen, er specen uklar.

En subagent er en agent som en annen agent starter.
Den har egen kontekst, og bare svaret kommer tilbake.
Den vet ingenting om samtalen din, så hand-offen må stå på egne ben.

Kilde: [egm.dev](https://egm.dev/) og [github.com/google/elephant-goldfish-model](https://github.com/google/elephant-goldfish-model).
Prosjektet har Apache 2.0-lisens og er «not an officially supported Google product».

## Personas

Hver goldfish får én persona: en rolle som leter etter én type feil.
Samme spec gir helt forskjellige funn fra hver persona.

EGM har disse reviewer-personaene:

| Persona | Leser | Spør om |
|---|---|---|
| Zoom-out | specen og koden | Skeptisk arkitekt. Trengs dette (YAGNI)? Finnes det noe vi kan gjenbruke? |
| Comprehension | bare specen | Naiv leser. Hvilke begreper er ikke definert? Forstås specen uten noe annet? |
| Design critic | specen og koden | Arkitektur og risiko. Hva kan gå galt? |
| Structural | specen | Struktur i dokumentet. |
| Style | specen | Språk og stil. |
| Inventive catalyst | specen og koden | Finnes det en motsetning vi løser med et kompromiss, når den kunne vært fjernet? |
| Implementation readiness | planen | Pragmatisk tech lead. Kan noen bygge dette uten å ta designvalg selv? |
| Codebase details | planen og koden | Stemmer planen med koden, og finnes det noe vi kan gjenbruke? |

Implementation readiness og codebase details hører til planen, ikke specen.
EGM kjører dem bare på implementasjonsplanen, og en spec skal ikke ha implementasjonssteg.
Implementation readiness bruker du i [`PLAN.md`](plan.md).

Vi bruker en enklere versjon enn EGM: to eller tre personas, og maks tre runder.
Start med zoom-out, comprehension og design critic.
Comprehension får bare `SPEC.md`, for den tester om specen kan forstås alene.

Slik kan funnene se ut på [eksempelspecen for story 9](../examples/SPEC.eksempel.md):

- **Zoom-out:** «Story 15 trenger samme oversikt over hva en person er med i. Lag den én gang.»
- **Comprehension:** «Hva betyr *registrert i et spill*? Gjelder det arrangør og tilskuer også?»
- **Design critic:** «Noen kan legges til i et spill mellom sjekken og slettingen. Hva skjer da?»

## Funn og runder

Hvert funn får en alvorlighetsgrad:

- **Blocker:** specen kan ikke implementeres slik den står.
- **Major:** specen kan tolkes feil på en måte som koster mye.
- **Nit:** liten ting, som språk og rekkefølge.

Nivåene er vår tolkning.
EGM har sine egne definisjoner i prosjektet.

En runde går slik:

1. Start én fersk subagent per persona.
   Skriv hand-offen selv.
2. Les funnene.
   Fiks hvert funn i specen, avvis det med en begrunnelse, eller svar på spørsmålet selv.
3. Er det Blocker eller Major igjen som ikke er avgjort, start en ny runde med nye ferske subagenter.

En runde er ren når ingen uavgjort Blocker eller Major gjenstår.
Bare uavgjorte Blocker og Major hindrer en ren runde.
Nit kan du la stå.
Vi stopper ved første rene runde, eller etter tre runder.

EGM er strengere: spec er ferdig først etter to rene runder på rad, og taket er fem runder.

## Hand-off til en goldfish

Reglene står i [hand-off til en subagent](../WORKSHOP.md#hand-off-til-en-subagent).
For en goldfish kan hand-offen se slik ut:

```
Du er en goldfish-reviewer med persona: <persona og hva du ser etter>.

Les SPEC.md i rota og koden den peker til. Les ingenting annet om hvordan
specen ble til.

Gi tilbake en liste med funn. For hvert funn: alvorlighetsgrad (Blocker,
Major eller Nit), hvor i specen det gjelder, hva problemet er, og et forslag.

Ikke skriv om specen. Ikke endre kode.
```

En fork arver samtalen, og da er den ikke lenger en goldfish.

## Oppgave

**Start**

Kopier denne prompten til hovedagenten:

```
Start tre ferske subagenter, ikke fork, én per persona:
zoom-out, comprehension og design critic.
Bruk hand-offen fra workshop/spec-review.md, med én persona per subagent.
Comprehension leser bare SPEC.md i rota. De andre leser også koden specen peker til.
Samle funnene med alvorlighetsgrad. Ikke endre specen selv.
```

1. Start subagentene med prompten over.
   En spec peker til begreper og endepunkter, ikke filer.
   Goldfish finner koden selv.
2. Les funnene.
   Fiks, avvis med begrunnelse eller svar.
   Oppdater `SPEC.md`.
3. Start en ny runde med nye subagenter.
   Stopp ved en ren runde eller etter tre runder.
4. Les specen en siste gang og godkjenn den selv.

**Utforsk**

- Hvilket funn ville elephanten aldri funnet selv?
- Kjør design critic én gang med bare specen, og én gang med koden.
  Hva er forskjellen?
- Hvilken persona ga mest?
  Hvilket ga minst?
- La reviewerne kjøre på en mindre og raskere modell.
  Mister du funn?
- Installer EGM i Claude Code: `claude plugin marketplace add google/elephant-goldfish-model && claude plugin install egm@egm`.
  Start en ny sesjon etterpå, og kjør `/egm:egm-review SPEC.md` på samme spec.
  Sammenlign med dine egne subagenter.
  EGM trenger en sesjon som kan starte ferske subagenter.
- EGM har flere skills: `egm-brainstorm`, `egm-draft`, `egm-review`, `egm-review-loop`, `egm-resolve`, `egm-bootstrap`, `egm-drift-report` og `egm-lite`.
  `egm-lite` er EGMs egen lette versjon for små endringer og feilrettinger.
  Les skillene før du bruker dem.

**Ferdig tidlig**

- Hjelp sidemann.
- Bytt spec med sidemann.
  Review hverandres spec med en fersk subagent, og se hva dere hver for dere ikke så.
- Kjør runder etter EGMs strengere regler: to rene runder på rad, maks fem runder.
  Hva koster det ekstra?

**Ferdig når:** minst én runde er kjørt, alle Blocker og Major er rettet eller avvist med begrunnelse, og du har godkjent specen selv.

**Recap:**

1. Hva fant goldfish som du ikke så selv?
2. Hvilke funn avviste du, og hvorfor?
3. Hvilken persona ga mest?
