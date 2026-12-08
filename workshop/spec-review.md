# Spec review

**Mål:** du lar subagenter med fersk kontekst finne hull i specen før agenten bygger, og du bestemmer selv hva som endres.

**Du trenger:** din `SPEC.md` i rota fra [modul 2](spec.md).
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

I dag bruker vi tre:

| Persona | Leser | Spør om |
|---|---|---|
| Zoom-out | specen og koden | Skeptisk arkitekt. Trengs dette? Finnes det noe vi kan gjenbruke? |
| Comprehension (forståelse) | bare specen | Naiv leser. Hvilke begreper er ikke definert? Forstås specen uten noe annet? |
| Design critic | specen og koden | Arkitektur og risiko. Hva kan gå galt? |

Comprehension får bare `SPEC.md`, for den tester om specen kan forstås alene.
Den vil spørre om ting andre stories eller koden forklarer.
Det er ofte en Nit, men noen ganger et begrep specen bør definere.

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
EGM bruker de samme navnene.

Goldfish er strenge og merker mye som Major.
Du trenger ikke være enig.
Avvis med én linje og gå videre.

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
For en goldfish kan hand-offen se slik ut, samme mal som på sliden:

```
Bruk en fersk subagent. Ikke fork.
Mål: Vurder SPEC.md som <persona og hva den ser etter>.
Les: SPEC.md i rota og koden den peker til. Comprehension leser bare SPEC.md.
Bestemt: <det du allerede har bestemt, så det ikke flagges på nytt>.
Svar: Maks 8 funn, viktigst først. Slå sammen like funn. For hvert funn:
Blocker, Major eller Nit, hvor i specen, problemet og et forslag.
Ikke endre filer.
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
Bestemt: <skriv det du allerede har bestemt>.
Vis meg funnene samlet. Ikke rett specen og ikke avgjør noe selv.
Jeg sier per funn: rett, avvis eller svar.
```

1. Runde 1: fyll inn «Bestemt», og start subagentene med prompten over.
   En spec peker til begreper og endepunkter, ikke filer.
   Goldfish finner koden selv.
   Copilot: du skal se subagent-kallene i chatten.
   Ser du dem ikke, skriv: «Start subagentene. Ikke spill rollene selv.»
2. Les funnene, Blocker og Major først.
   Si per funn: rett, avvis med én linje, eller svar.
   Be agenten oppdatere `SPEC.md` etter det du bestemte.
3. Gjør prompten om til en skill, så du slipper å skrive den igjen:

   ```
   Gjør prompten jeg brukte i runde 1 om til en skill i .claude/skills/goldfish/SKILL.md.
   Hva som skal vurderes, og hvilke personas, skal være input.
   Standard er de tre personaene for spec.
   ```

   Les skillen før du bruker den.
   Står du fast, kopier [examples/skill-goldfish.eksempel.md](../examples/skill-goldfish.eksempel.md) til `.claude/skills/goldfish/SKILL.md` og fjern kommentaren øverst.
   Copilot leser også `.claude/skills/`.
4. Runde 2: kjør `/goldfish SPEC.md`.
   Legg det du avgjorde i runde 1 inn under «Bestemt».
   Stopp ved en ren runde eller etter tre runder.
5. Les specen en siste gang og godkjenn den selv.

Skillen bruker du igjen på planen i [`PLAN.md`](plan.md) og på koden i [code review](subagents.md).

**Utforsk**

- Prøv skillen på flere måter:
  - `/goldfish SPEC.md, bare design critic`, hvis kvoten din er liten.
  - `/goldfish SPEC.md til ingen Blocker eller Major står igjen`.
  - `/goldfish SPEC.md til to rene runder på rad`, som er EGMs regel.
  - Skriv «review specen» uten å nevne skillen.
    Hentet agenten den?
- Hvilket funn ville elephanten aldri funnet selv?
- Kjør design critic én gang med bare specen, og én gang med koden.
  Hva er forskjellen?
- Hvilken persona ga mest?
  Hvilken ga minst?
- EGM har fem personas til: structural, style og inventive catalyst for specen, og implementation readiness og codebase details for planen.
  Prøv én av de tre første.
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

**Ferdig når:** runde 2 er kjørt med `/goldfish`, alle Blocker og Major er rettet eller avvist med begrunnelse, og du har godkjent specen selv.

**Recap:**

1. Hva fant goldfish som du ikke så selv?
2. Hvilke funn avviste du, og hvorfor?
3. Hva måtte endres for å gjøre prompten om til en skill?
