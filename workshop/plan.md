# `PLAN.md`

**Mål:** du lar agenten utforske og planlegge før den bygger, du gir den et mål den kan sjekke selv, og du overleverer planen til en subagent som implementerer.

**Du trenger:** en godkjent `SPEC.md`, se [`SPEC.md`](spec.md) og [spec review](spec-review.md).
Har du ingen spec, skriv en brief: hva som skal være sant etterpå, hva som ikke skal røres (hvis du vet det, ellers finner du det ut underveis), og en sjekk agenten kan kjøre selv for å vite at det virker.
Et verifiserbart mål er den viktigste linja i briefen.

**Plass i flyten:** Ingest -> Spec -> Spec review -> **Plan** -> **Implement** -> Code review -> PR.

## Plan er ikke spec

Specen sier hva og hvorfor.
Planen sier hvordan: stegene agenten tar, på filnivå.
Planen er for agenten som implementerer, og du kaster den når jobben er gjort.
Du legger `PLAN.md` i rota, og git ignorerer den, på samme måte som `SPEC.md`.

## Parallelle slices

En plan kan deles i slices.
En slice er en del av jobben som en subagent kan gjøre alene.
Har slicene ingen felles filer, kan flere subagenter implementere samtidig uten å komme i veien for hverandre.

For hver slice skriver planen:

- hvilke filer slicen eier
- stegene, med test først
- sjekken som viser at slicen virker

Reglene er enkle:

- Ingen fil står i to slices.
- En liten story trenger bare én slice, og det er greit.
- Det slicene deler, for eksempel formen på et API-kall, bestemmer planen før noen begynner.
- En slice som trenger resultatet av en annen, kjører etterpå.
- Er du usikker, bruk én implementer.
  Parallelle slices lønner seg bare når filene er adskilte.

Et eksempel i dette repoet: én slice for API-et i `apps/api` og én for frontend i `apps/web`, med kontrakten mellom dem bestemt i planen.

## Hand-off til implementer

Reglene står i [hand-off til en subagent](../WORKSHOP.md#hand-off-til-en-subagent).
For en implementer betyr det i tillegg:

- stien til `SPEC.md` og `PLAN.md`, eller innholdet hvis den jobber i en worktree
- hvilken slice den eier, og hvilke filer den ikke skal røre
- at du vil ha tilbake endrede filer og sjekken den kjørte

## Oppgave

**Start**

1. Start en fersk sesjon og gå i plan mode: skriv `/plan` foran prompten, eller trykk `Shift+Tab` til statuslinja viser plan mode.
   Be agenten lese `SPEC.md`, utforske koden og foreslå en plan: stegene på filnivå, i rekkefølge, med sjekken som viser at hvert steg virker.
   Ikke godkjenn planen før du faktisk er enig i den.
2. Be agenten lagre planen som `PLAN.md` i rota.
3. La en goldfish med persona implementation readiness lese planen før noen bygger, se [personas](spec-review.md#personas).
   Den spør om en implementer kan bygge uten å ta designvalg selv.
   Bruk samme hand-off som i spec review, men på `PLAN.md`, og la den lese koden.
   Rett planen, eller avvis funnene med begrunnelse.
4. Gi planen til en subagent som implementerer, med en hand-off som over.
   Første slice bygges med test først.
   Har planen bare én slice, er det den hele planen.
5. Kjør `npm run dev` i en egen terminal mens agenten jobber, så du kan se resultatet underveis.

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
- Ser du filer som står i to slices?
  Flytt dem eller slå slicene sammen.
- Hva manglet i specen, og hva oppdaget du først i planleggingen?
  Rett specen.

**Ferdig tidlig**

- Hjelp sidemann.
- Kjør samme spec rett i plan mode i en ny fersk sesjon.
  Legg planene side om side.
  Hva ble annerledes?
- Kjør samme spec uten plan mode i en ny sesjon.
  Hva ble annerledes?
- Del planen i to slices med adskilte filer, og la to subagenter implementere hver sin.
- Ta neste steg i manual-modus og i auto-modus.
  Hvor mange ganger måtte du svare?
- Kjør `/context` etter utforskningen.
  Hvor mye kostet det å lese seg opp?

**Ferdig når:** en goldfish har lest `PLAN.md`, hele planen bygger, eller første slice hvis planen har flere, sjekken fra planen er kjørt, og du kan forklare forskjellen på spec og plan.

**Recap:**

1. Hva gjorde agenten som du ikke forutså?
2. Hva måtte du forklare som agenten burde visst?
3. Hva manglet i specen som du oppdaget først i planen?
