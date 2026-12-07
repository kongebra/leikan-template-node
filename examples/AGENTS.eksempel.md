# AGENTS.md

Trønder Leikan er et poengsystem for uformelle konkurranser mellom kollegaer.
Domenet og poengreglene står i `docs/TRONDER_LEIKAN.md`.
Les den før du endrer poeng, scoreboard eller historikk.

## Kommandoer

- Kjør hele stacken: `npm run dev` fra rota
  API-et kjører på port 5080 og frontend på port 3000.
- Kjør alle tester: `npm test`
  Testene bruker Vitest og krever ingenting utenom `npm install`.
- Sjekk før du er ferdig: `npm run lint`, `npm run typecheck`, `npm test` og `npm run build`

## Arkitektur

- Monorepo med tre deler: `packages/domain` <- `apps/api` og `apps/web`.
  `packages/domain` er ren TypeScript og importerer verken Hono, Drizzle eller Next.js.
- Én mappe per område i `apps/api/src/features`, for eksempel `persons/`.
  Rute, validering med zod og databasekall ligger sammen.
- Poengreglene ligger i `packages/domain`, og bare der.
- Ruter i `apps/api` validerer input og kaller domenet og databasen, og har ingen poenglogikk.
- Et spill lagrer deltakere, arrangører, tilskuere og plasseringer som lister med person-ID-er, ikke som relasjoner.
  Sletter du en person, ligger ID-en igjen i spillene.

## Regler

- Skriv testen først, og se den feile før du endrer koden.
- Ikke endre en test for å få den grønn.
- Nye databaseendringer trenger en Drizzle-migrasjon: endre skjemaet og kjør `npm run db:generate`.
  Ikke endre en migrasjon som allerede er committet.
- Ikke slett eller les `*.db`-filene. Trenger du ren database, kjør `npm run db:reset`.
- Bevis at endringen virker mot kjørende system, med Playwright eller et kall mot API-et.
  API-et logger hver forespørsel til terminalen.
