# Trønder Leikan

> **Workshop-deltaker?** Start med [WORKSHOP.md](WORKSHOP.md).
>
> **Foretrekker du .NET?** [leikan-template](https://github.com/kongebra/leikan-template) har samme domene og workshop med .NET 10, Aspire og Docker.

Intern plattform for turneringsstyring og poengberegning.
Domenet er beskrevet i [docs/TRONDER_LEIKAN.md](docs/TRONDER_LEIKAN.md).
Dette er den rene Node.js-varianten: du trenger bare Node.js.

---

## Innhold

- [Teknologistack](#teknologistack)
- [Kom i gang](#kom-i-gang)
- [Lisenser](#lisenser)

---

## Teknologistack

| Lag | Teknologi |
|---|---|
| Monorepo | Turborepo med npm workspaces |
| Frontend (`apps/web`) | Next.js 16, React 19, Tailwind CSS 4, TypeScript |
| Innlogging (`apps/web`) | better-auth med e-post og passord |
| API (`apps/api`) | Hono, zod, Drizzle ORM, tsx |
| Database | SQLite (better-sqlite3) |
| Domene (`packages/domain`) | Ren TypeScript |
| Tester | Vitest |
| Pakkehåndtering | npm (Node.js 26+) |

---

## Kom i gang

### Forutsetninger

- [Node.js 26 eller nyere](https://nodejs.org/en/download) med npm
- [Git](https://git-scm.com/downloads)
- [PowerShell 7 eller nyere](https://learn.microsoft.com/powershell/scripting/install/installing-powershell-on-windows) på Windows, hvis du vil kjøre `bootstrap.ps1`. Windows PowerShell 5.1, som følger med Windows, holder ikke. Installer med `winget install --id Microsoft.PowerShell --source winget`
- [GitHub CLI](https://cli.github.com/) er anbefalt til issues og PR-er, men GitHub MCP eller nettleseren fungerer også

Du trenger ingen containere og ingen kompilator.
SQLite-driveren kommer ferdig bygget.

Sjekk at alt er på plass:

```bash
./bootstrap.sh                                    # macOS / Linux
pwsh -ExecutionPolicy Bypass -File .\bootstrap.ps1  # Windows (PowerShell 7)
```

Scriptet sjekker Node.js, Git, GitHub CLI og Claude Code, og kjører `npm install`.
Det sier tydelig hva som mangler og hvor du finner det.
`-ExecutionPolicy Bypass` trengs fordi Windows som standard nekter å kjøre script lastet ned fra nettet.

På Windows: klon til en kort sti, for eksempel `C:\src\`, og bruk gjerne Windows Terminal.
Bruker du WSL, klon inne i WSL-filsystemet og ikke under `/mnt/c`.

### Kjør hele stacken

```bash
npm install
npm run dev
```

Turborepo starter API-et og frontend sammen.
API-et kjører migrasjoner og legger inn demodata (to turneringer med scoreboard) ved oppstart.

| | Adresse |
|---|---|
| Frontend | <http://localhost:3000> |
| API | <http://localhost:5080/api/v1> |
| Helsesjekk | <http://localhost:5080/health> |
| Admin | <http://localhost:3000/admin> |

API-et skriver hver forespørsel (metode, sti, status og varighet) til terminalen.

### Innlogging

Admin-panelet på `/admin` krever innlogging.
Admin-brukeren opprettes første gang frontend starter:

| | |
|---|---|
| Bruker | `admin@leikan.local` |
| Passord | `Password1!` |

API-et har ingen innlogging.
Det er bevisst, se story 18 i [docs/backlog.md](docs/backlog.md).

### Kommandoer

Kjør fra rota.

| Kommando | Hva |
|---|---|
| `npm run dev` | Starter API og frontend |
| `npm run build` | Bygger alle pakker |
| `npm run lint` | Lint |
| `npm run typecheck` | Typesjekk |
| `npm test` | Kjører alle testene |
| `npm run db:generate` | Lager en ny migrasjon fra endringer i skjemaet |
| `npm run db:migrate` | Kjører migrasjonene |
| `npm run db:reset` | Sletter og lager API-databasen på nytt |

### Databaser

| Database | Fil | Innhold |
|---|---|---|
| API | `apps/api/data/leikan.db` | Turneringer, spill, personer og resultater |
| Innlogging | `apps/web/data/auth.db` | Brukere og sesjoner |

Filene er ignorert av git.

### Nullstill lokalt miljø

Vil du starte helt på nytt, stopp `npm run dev` først.

```bash
npm run db:reset    # sletter og lager API-databasen på nytt, med demodata
```

Vil du også nullstille innloggingen, slett `apps/web/data/auth.db`.
Admin-brukeren opprettes på nytt neste gang frontend starter.

### Feilsøking

| Symptom | Årsak | Løsning |
|---|---|---|
| `npm install` advarer med `EBADENGINE` | Node.js er eldre enn 26 | Installer Node.js 26 eller nyere, og åpne en ny terminal |
| `EADDRINUSE` på port 3000 eller 5080 | En annen app bruker porten | Stopp den andre appen. Se [portene](#porter) under |
| Forsiden viser «Ingen turneringer ennå» | Frontend får ikke svar fra API-et | Sjekk at API-et kjører: åpne <http://localhost:5080/health> og se terminalen |
| `Could not locate the bindings file` eller feil fra `better-sqlite3` | Pakken er installert med en annen Node.js-versjon | Slett `node_modules` og kjør `npm install` på nytt |
| `database is locked` | To prosesser bruker samme databasefil | Stopp alle `npm run dev`, og start én på nytt |
| API-et feiler med at en tabell mangler | Databasefilen er laget før skjemaet ble endret | Kjør `npm run db:reset` |
| Innlogging med `admin@leikan.local` feiler | `apps/web/data/auth.db` er laget under en annen konfigurasjon | Stopp `npm run dev`, slett `apps/web/data/auth.db` og start igjen |
| Sesjonen forsvinner etter å ha slettet `auth.db` | Cookien peker på en sesjon som ikke finnes lenger | Logg inn på nytt |

### Porter

Frontend bruker port 3000 og API-et port 5080.
API-et bruker ikke port 5000, fordi AirPlay-mottakeren på macOS lytter der.
Er en av dem opptatt, stopp det som bruker porten.
På macOS og Linux finner du det med `lsof -i :3000`.
På Windows: `netstat -ano | findstr :3000`.

### Kjør delene hver for seg

```bash
npm run dev -w @leikan/api
npm run dev -w @leikan/web
```

---

## Lisenser

Alle avhengighetene har permissive lisenser som MIT, Apache-2.0, BSD og ISC.
Noen få npm-pakker som følger med Next.js og Tailwind, har MPL-2.0 eller LGPL-3.0.
De brukes uendret, og det krever ingenting så lenge du kjører appen lokalt.
