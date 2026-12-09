# `PLAN.md`

**Mål:** du lar agenten utforske og planlegge før den bygger, du gir hvert steg en sjekk agenten kan kjøre selv, og du overleverer planen til en subagent som implementerer.

**Du trenger:** en godkjent `SPEC.md`, se [`SPEC.md`](spec.md) og [spec review](spec-review.md).
Har du ingen spec, skriv en brief: hva som skal være sant etterpå, hva som ikke skal røres (hvis du vet det, ellers finner du det ut underveis), og en sjekk agenten kan kjøre selv for å vite at det virker.
Et verifiserbart mål er den viktigste linja i briefen.

**Plass i flyten:** Ingest -> Spec -> Spec review -> **Plan** -> **Implement** -> Code review -> PR.

## Plan er ikke spec

Specen sier hva og hvorfor.
Planen sier hvordan: stegene agenten tar, på filnivå.
Planen er for agenten som implementerer, og du kaster den når jobben er gjort.
Du legger `PLAN.md` i rota, og git ignorerer den, på samme måte som `SPEC.md`.

## Slik ser en plan ut

Øverst står felles regler: branch, kommandoen for rask sjekk og full sjekk før PR, og konvensjoner som gjelder alle steg.
En fersk implementer får bare planen, så det som ikke står der, må den gjette.

Planen deles i steg, maks fem.
Hvert steg har:

- filene steget rører
- stegene inni, med test først
- en sjekk som gir bestått eller ikke bestått, med kommandoen og hva du forventer å se

Legg inn et stoppunkt der du vil se resultatet før agenten går videre, for eksempel etter steg 1 eller når en måling skal bekrefte at du har rett.
Viser den ikke det du ventet, stopper planen, og du bestemmer hva som skjer.

Til slutt har planen en liste over kanter ingen test dekker ennå: det specen antyder, men ingen test sjekker.
Hver linje der peker på et steg og en test, eller står som bevisst utelatt.

Før du godkjenner planen, sjekk at hvert akseptkriterium i specen peker på et steg.

Formatet er en forenklet versjon av `writing-plans` i [obra/superpowers](https://github.com/obra/superpowers).
Se [examples/PLAN.eksempel.md](../examples/PLAN.eksempel.md), men åpne den først når du har skrevet din egen plan.

## Goldfish på planen

Implementation readiness er en EGM-persona for planen, ikke for specen.
Den spør som en pragmatisk tech lead: kan noen bygge dette uten å ta designvalg selv?

```
Bruk en fersk subagent. Ikke fork.
Mål: Vurder PLAN.md som en pragmatisk tech lead. Kan noen bygge hvert steg
uten å ta designvalg selv? Har hvert akseptkriterium i SPEC.md et steg?
Les: PLAN.md, SPEC.md og koden planen peker til.
Svar: Maks 8 funn, viktigst først. Merk hvert funn Blocker, Major eller Nit.
Ikke endre filer.
```

Én runde holder i dag.
Rett Blocker og Major i planen, og gå videre.

## Hand-off til implementer

Reglene står i [hand-off til en subagent](../WORKSHOP.md#hand-off-til-en-subagent).
For en implementer betyr det i tillegg:

- stien til `SPEC.md` og `PLAN.md`, eller innholdet hvis den jobber i en worktree
- at beslutningene står i specen, og at den ikke skal velge på nytt
- at den bygger ett steg, kjører sjekken og stopper
- at du vil ha tilbake endrede filer og resultatet av sjekken

Uten «stopp» bygger den hele planen, og da rekker du ikke lese diffen.
Neste steg får en ny fersk subagent.

## Oppgave

**Start**

1. Lag en branch for storyen: `git switch -c story-<nr>`.
   Uten den er diffen mot `main` tom i code review, og det blir ingen PR.
2. Start en fersk sesjon.
   Be agenten lese `SPEC.md`, utforske koden og skrive `PLAN.md` i rota, med maks fem steg på filnivå, i rekkefølge, og sjekken for hvert steg.
   Skriv «Ikke endre kode ennå».
   Sjekk med `git status` at ingen kode er endret.
   Copilot i VS Code kan endre filer selv om du ber den la være, så bruk Plan-agenten der: skriv `/plan` eller velg Plan i agent-velgeren.
3. La en goldfish lese planen før noen bygger, med prompten i [goldfish på planen](#goldfish-på-planen).
   Har du laget `/goldfish` i spec review, holder det med `/goldfish PLAN.md`.
4. Rett Blocker og Major i planen, eller avvis dem med én linje.
   Godkjenn planen når du faktisk er enig i den.
5. Gi steg 1 til en fersk subagent, med en hand-off som over.
   Steg 1 bygges med test først.
   Les diffen når den er ferdig.
6. Når et steg skal bevises mot kjørende system, kjør `npm run dev` i en egen terminal.

Hvor mye du styrer underveis, er opp til deg.
Det kommer til å variere, og det er noe av det vi snakker om i recap.

**Utforsk**

- La agenten utforske koden før den planlegger.
  Hva fant den som du ikke visste?
- Hva måtte du forklare agenten som den burde visst om repoet?
  Legg det inn i `AGENTS.md`.
- Agenten skal bevise at det virker.
  Test først, rød før grønn, og agenten endrer ikke testen for å bestå.
  Bevis mot kjørende system, med Playwright eller kall mot API-et.
  Grønne tester er ikke nok.
- Frontend har ingen tester.
  Der er sjekken lint og build, og beviset er i nettleseren.
- Hva manglet i specen, og hva oppdaget du først i planleggingen?
  Rett specen.

**Ferdig tidlig**

- Hjelp sidemann.
- Skriv samme plan i plan mode i en ny fersk sesjon: `Shift+Tab` i Claude Code og Copilot CLI, Plan-agenten i VS Code.
  Legg planene side om side.
  Hva ble annerledes?
- Kjør `/context` etter utforskningen.
  Hvor mye kostet det å lese seg opp?
  I VS Code ser du konteksten i chat-feltet.

**Ferdig når:** du er på en egen branch, en goldfish har lest `PLAN.md`, steg 1 er bygget, sjekken fra planen er kjørt, og du kan forklare forskjellen på spec og plan.

**Recap:**

1. Hva gjorde agenten som du ikke forutså?
2. Hva måtte du forklare som agenten burde visst?
3. Hvilket steg var vanskeligst å gi en sjekk?
