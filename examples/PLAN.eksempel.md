# Plan: Tenk deg om før du sletter

**Mål:** en person som er registrert i et spill kan ikke slettes, og før sletting ser du hva personen er med i.

**Spec:** `SPEC.md` (eksemplet ligger i `examples/SPEC.eksempel.md`).
Planen er for agenten som implementerer, og kastes når jobben er gjort.

**Endepunktene planen bygger:**

- `GET /api/v1/persons/{id}/deletion-impact` gir `200` med `gameCount` og `tournaments` (`tournamentId`, `name`, `points`), og `404` hvis personen ikke finnes.
- `DELETE /api/v1/persons/{id}` gir `204` når personen ikke er i noe spill, `409` med `title: "Person.HasHistory"` når personen er i minst ett spill, og `404` som i dag.

## Felles regler

Implementeren får bare planen, så reglene som gjelder alle steg står her.

- Branch `story-9`. Commit etter hvert steg.
- Rask sjekk: `npm test -w apps/api`. Før PR: `npm run lint`, `npm run typecheck`, `npm test` og `npm run build`.
- Ikke endre en test for å få den grønn.

## Steg 1: Blokker sletting med historikk

**Filer:** `apps/api/src/features/persons/use-cases.ts`, `apps/api/tests/features/persons/person-use-cases.test.ts`

- [ ] Skriv en test i `person-use-cases.test.ts` for at sletting gir feilen `Person.HasHistory` når personen er deltaker i et spill.
  Lag tilsvarende tester for arrangør, tilskuer og plassering.
- [ ] Kjør `npm test -w apps/api`.
  Forventet: de nye testene feiler.
- [ ] Legg til feilen `Person.HasHistory` som en konflikt, og sjekk alle seks listene på spillet i slettingen.
- [ ] Kjør samme kommando.
  Forventet: grønn.
- [ ] **Stoppunkt:** vis diffen og testresultatet, og vent på godkjenning før steg 2.

## Steg 2: Vis hva personen er med i

**Filer:** `apps/api/src/features/persons/use-cases.ts`, `apps/api/src/features/persons/responses.ts`, `apps/api/tests/features/persons/person-use-cases.test.ts`

- [ ] Skriv en test for spørringen som henter slettekonsekvensen, med to turneringer.
  Sjekk antall spill og poeng per turnering.
- [ ] Kjør `npm test -w apps/api`.
  Forventet: testen feiler.
- [ ] Lag spørringen.
  Regn poeng med `PointCalculator` fra `packages/domain`, så poengreglene bare finnes ett sted.
  Spørringen kaller ikke scoreboard-ruten, men bruker domenet direkte.
- [ ] Kjør samme kommando.
  Forventet: grønn.

## Steg 3: Endepunktet

**Filer:** `apps/api/src/features/persons/routes.ts`, `apps/api/tests/`

- [ ] Skriv API-tester mot Hono-appen for `409` ved sletting og for `deletion-impact`.
- [ ] Legg til `deletion-impact` i personrutene.
- [ ] Kjør `npm test`.
  Forventet: grønn.
- [ ] Start `npm run dev`, og kall API-et med `curl`.
  Forventet: `409` for en person fra demodataene, og `204` for en ny person.

## Steg 4: Bekreftelse i frontend

**Filer:** `apps/web/src/app/(admin)/admin/persons/`

- [ ] Legg til en server action som henter `deletion-impact`.
- [ ] Bytt den direkte slettingen med en bekreftelsesdialog som viser antall spill og poeng per turnering.
  Bruk `<dialog>` med `showModal()`, så fokus og `Escape` virker uten eget bibliotek.
- [ ] Vis meldingen fra API-et når slettingen gir `409`, og la listen stå uendret.
- [ ] Kjør `npm run lint` og `npm run build`.
  Forventet: grønn.
- [ ] Bevis i nettleseren med Playwright: avbryt med `Escape`, slett en ny person, og bli nektet for en person med spill.

## Kanter ingen test dekker ennå

Hver linje får en test i steget som eier koden.

- Personen legges til i et spill mellom sjekken og slettingen (steg 1).
- Personen har simracing-resultater i et spill som ikke er ferdig, og står derfor ikke i noen av plasseringslistene på spillet ennå (steg 1 og 2).
- Et spill som ikke er ferdig, gir ingen poeng (steg 2).
