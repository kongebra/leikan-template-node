<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Frontend i Trønder Leikan

Next.js-appen viser turneringer og scoreboard, og har et admin-panel under `/admin`.
Domenet står i `docs/TRONDER_LEIKAN.md` i rota av repoet.

- Appen kjører på `http://localhost:3000`. Start den med `npm run dev -w @leikan/web` fra rota, eller `npm run dev` i `apps/web`.
- API-et ligger i `apps/api` og kjører på `http://localhost:5080`. Adressen kan overstyres med `API_BASE_URL`.
  API-et har ingen autentisering, så frontend sender ikke token i API-kall.
- All logikk ligger i API-et. Frontend henter og viser data, og sender skjemaer videre.
- `src/app/(public)` er åpne sider. `src/app/(admin)` krever innlogging, og `src/proxy.ts` sender ukjente brukere til `/login`.
- Innlogging går via better-auth med e-post og passord, se `src/lib/auth.ts`.
  Brukere og sesjoner ligger i SQLite (`better-sqlite3`) i `data/auth.db`. Sti kan overstyres med `AUTH_DATABASE_PATH`.
  Tabellene opprettes og admin-brukeren seedes når serveren starter (`src/instrumentation.ts`).
  Offentlig registrering er slått av.
- Seedet admin: `admin@leikan.local` med passord `Password1!`. Bare for lokal utvikling.
- Miljøvariabler: `BETTER_AUTH_SECRET` er påkrevd utenfor utviklingsmodus, og `BETTER_AUTH_URL` er `http://localhost:3000` som standard.
  Ingen av dem trengs for `npm run dev`.
- Les API-et fra server-komponenter med `API_BASE` fra `src/lib/api.ts`.
  Skriv til API-et fra server actions (`actions.ts`) med `apiFetch`, som kaster en feil med meldingen fra API-et.
- Endepunktene står i `apps/api`.
- Tekst i UI er på norsk.

Sjekk før du er ferdig: `npm run lint`, `npm run typecheck` og `npm run build` i `apps/web`.
Det finnes ingen frontend-tester.
