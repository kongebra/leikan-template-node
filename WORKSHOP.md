# Workshop: Agentisk utvikling

Dette er inngangen til workshopen.
Du lærer en flyt for å jobbe med en kodeagent: fra en idé til en PR.
Flyten er denne:

`Ingest -> Spec -> Spec review -> Plan -> Implement -> Code review -> PR`

Hver modul er ett steg i flyten, eller et verktøy som hjelper den.
Hver kjøring av workshopen har en egen agenda som velger modulene.

Oppgavene bruker user stories fra [docs/backlog.md](docs/backlog.md).
Domenet er beskrevet i [docs/TRONDER_LEIKAN.md](docs/TRONDER_LEIKAN.md).
Teknisk oppsett står i [README.md](README.md).
Ferdige eksempler på filene du lager, ligger i [examples/](examples/README.md).

## Finn agendaen din

| Agenda | Hva |
|---|---|
| [Toscana](workshop/agenda-toscana.md) | To dager, alle modulene |
| [Hamar](workshop/agenda-hamar.md) | En dag, 09-15, flyten fra `AGENTS.md` til PR |

Ha agendaen oppe på egen maskin, så jobber du i eget tempo.
Fasilitator roper opp til teori og recap.
Klokkeslett står i agendaen.

## Forberedelser

Gjør dette hjemme, minst tre dager før workshopen.
Vi bruker ikke workshoptid på oppstartsfeil.

Velg ett av to repoer med samme domene og workshop:

- [`kongebra/leikan-template`](https://github.com/kongebra/leikan-template): .NET 10, Aspire og Next.js. Krever .NET 10 SDK, Docker eller Podman, Aspire CLI og Node.js.
- `kongebra/leikan-template-node` (dette repoet): ren Node.js med Turborepo og SQLite. Krever bare Node.js.

Stegene under gjelder dette repoet.
.NET-repoet har egne steg i sin `WORKSHOP.md`.

**Påkrevd**

1. Lag ditt eget repo fra templaten: åpne `github.com/kongebra/leikan-template-node` og klikk «Use this template».
2. Klon repoet ditt.
   Laget du repoet før materialet ble oppdatert?
   Hent de nye versjonene:

   ```
   git remote add template https://github.com/kongebra/leikan-template-node.git
   git fetch template
   git checkout template/main -- WORKSHOP.md workshop examples docs .gitignore
   git commit -m "Oppdater workshopmateriell fra templaten"
   ```

3. Kjør `./bootstrap.sh` (macOS/Linux) eller `pwsh -ExecutionPolicy Bypass -File .\bootstrap.ps1` (Windows).
   Alt påkrevd skal være grønt.
   Det krever blant annet Node.js 26 eller nyere.
   Scriptet kjører også `npm install`.
   Windows-scriptet krever PowerShell 7 eller nyere.
   Windows PowerShell 5.1, som følger med Windows, holder ikke.
   Sier Windows at `pwsh` ikke finnes, installer det og åpne en ny terminal:

   ```
   winget install --id Microsoft.PowerShell --source winget
   ```

4. Kjør `npm run dev`.
   Første gang oppretter API-et databasen og legger inn demodata.
5. Åpne <http://localhost:3000>.
   Du skal se to turneringer med scoreboard.
6. Legg til `/admin` på samme adresse, logg inn med `admin@leikan.local` og `Password1!`.
   Åpne gjerne <http://localhost:5080/health> også: API-et skal svare.
7. Du har lisens til harnessen din.
   Mangler den, si fra til fasilitator.
8. Harnessen din er installert og innlogget.
   Fasilitator kjører Claude Code, men alle harnesser kan brukes, se «Andre harnesser» bakerst.
   Bruker du Claude Code, skal `claude --version` vise 2.1.281 eller nyere.
   Start og avslutt én sesjon etter oppgraderingen, før workshopen.

**Anbefalt**

- GitHub CLI, innlogget med `gh auth login`.
  Brukes til issues og PR-er.
- Playwright MCP med `npx playwright install chromium`, så agenten kan bevise ting i nettleseren.
  Sjekk med `claude mcp list` (gjelder Claude Code).

**Ta med**

- Din personlige instruksfil slik den er i dag, hvis du har en.
  For Claude Code er det `~/.claude/CLAUDE.md`.

Hvis noe stopper, sjekk «Feilsøking» i [README.md](README.md#feilsøking) først.
Meld så fra i kanalen fasilitator oppgir, med feilmeldingen.

## Modulene

Hver modul har navn etter det vi jobber med.
Navnet er ikke nødvendigvis en fil du skal lage.
Hver modul ligger i en egen fil i [workshop/](workshop/).

| Modul | Hva vi jobber med |
|---|---|
| [`AGENTS.md`](workshop/agents.md) | Instruksene agenten får hver gang |
| [`SPEC.md`](workshop/spec.md) | Å skrive hva og hvorfor, og skille spec fra plan |
| [Spec review](workshop/spec-review.md) | Å la subagenter med fersk kontekst finne hull i specen |
| [`PLAN.md`](workshop/plan.md) | Å planlegge og implementere fra specen, gjerne med parallelle slices |
| [`SKILL.md`](workshop/skill.md) | Å gjøre gjentakelser om til noe gjenbrukbart |
| [`/insights`](workshop/insights.md) | Å lese hvordan du jobber, og gjøre funn om til regler (gjelder Claude Code) |
| [`hooks.json`](workshop/hooks.md) | Det som aldri skal skje: hooks, deny-regler og sandkasse (deny-øvelsen gjelder Claude Code) |
| [`SUBAGENTS.md`](workshop/subagents.md) | Å delegere, code review før PR, og en skill som skriver PR-beskrivelsen |
| [`SUMMARY.md`](workshop/summary.md) | Å bruke alt, og oppsummere |

Agendaen din bestemmer hvilke moduler du tar, og i hvilken rekkefølge.

## Slik leser du en modul

- **Mål:** hva du kan etterpå.
- **Start:** det første alle gjør.
- **Utforsk:** retninger og spørsmål, ikke oppskrifter.
- **Ferdig tidlig:** for deg som har tid til overs.
- **Ferdig når:** hva som skal være sant når modulen er slutt.
- **Recap:** spørsmålene vi tar i smågrupper og plenum.

Oppgavene er bevisst åpne.
Den som limer inn en story og trykker enter lærer ingenting.
Tolk, utforsk koden og gi agenten kontekst, gjerne sammen med andre.

## Hand-off til en subagent

Spec review, `PLAN.md` og `SUBAGENTS.md` lar agenten starte subagenter.
En subagent starter med fersk kontekst og vet ingenting om samtalen din.
Den vet bare det som står i hand-offen, og bare svaret kommer tilbake.

Skriv hand-offen selv, og ta med:

- målet, altså hva som skal være sant etterpå
- hvilke filer den skal lese, og hvilke den ikke skal røre
- hva som allerede er bestemt
- nøyaktig hva du vil ha tilbake
- hvordan den sjekker at den er ferdig

Hver modul har en mal som passer oppgaven.

**Ikke fork.**
Claude Code kan velge en fork i stedet for en fersk subagent.
En fork arver hele samtalen og hovedmodellen, så den ser alt du har sagt og har de samme blindsonene som deg.
Skriv «ikke fork, bruk en fersk subagent» i hand-offen.

**Worktrees ser ikke `SPEC.md` og `PLAN.md`.**
Git ignorerer dem, så en subagent som jobber i en worktree, finner dem ikke.
Kopier filene inn i worktreen, eller lim innholdet inn i hand-offen.

## Andre harnesser

Prinsippene er de samme.
Bruker du noe annet enn Claude Code, må du gjøre en liten innsats selv.
Tabellen er sjekket mot dokumentasjonen til hver harness 1. desember 2026.

| Begrep | Claude Code | Codex CLI | GitHub Copilot | pi |
|---|---|---|---|---|
| Instrukser | `AGENTS.md` fra 2.1.277 (2.1.281 via Bedrock, Vertex, Foundry eller gateway), ellers `CLAUDE.md` med `@AGENTS.md` | `AGENTS.md` | `.github/copilot-instructions.md`, `AGENTS.md` | `AGENTS.md` |
| Planlegging | Plan mode, `Shift+Tab` | `/plan` | Plan-agent og plan mode | Extension |
| Skills | `.claude/skills/` | `.agents/skills/` | `.github/skills/`, `.claude/skills/`, `.agents/skills/` | Skills |
| Hooks | `.claude/settings.json` | `hooks.json` eller `config.toml` | `.github/hooks/*.json`; CLI leser også hooks i `.claude/settings.json` | TypeScript-extensions |
| Subagenter | Naturlig språk eller `.claude/agents/` | `.codex/agents/` | Naturlig språk («bruk en subagent») eller `.github/agents/*.agent.md`; CLI også `/fleet` | Extension eller flere prosesser |
| Deny-regler | `permissions.deny` i `.claude/settings.json` | `.rules`-filer med `forbidden` for kommandoer; `permissions.filesystem.deny_read` for filer, satt av admin | CLI: `--deny-tool`, for eksempel `shell(git push)`; ingen regel for å nekte lesing | Ingen innebygd; `--exclude-tools` eller en extension |
| MCP | `claude mcp`, `.mcp.json` | `codex mcp`, `[mcp_servers]` i `.codex/config.toml` | CLI: `/mcp`, `~/.copilot/mcp-config.json` | `pi mcp add`, `.pi/mcp.json` |
| Slash-kommandoer `/init`, `/context`, `/insights` | Alle tre finnes | `/init`; ikke `/context` eller `/insights` | `/init` i VS Code (1.109+) og CLI; CLI har også `/context`, og `/chronicle` er nærmest `/insights` | Ingen av dem |
| Worktrees | `git worktree add`, eller `claude --worktree` med `worktree.baseRef: "head"` | `codex --worktree` eller `/worktree` (detached HEAD, lag en branch før du merger), eller `git worktree` | `git worktree` | `git worktree` |

## Vokabular

| Begrep | Betydning |
|---|---|
| Harness | Verktøyet som gir modellen hender: filsystem, shell, git, nettleser. Claude Code, Codex, Copilot, pi. |
| Brief | Hva som skal være sant etterpå, hva som ikke skal røres, og hvordan vi vet at det virker. |
| Spec | `SPEC.md`. Hva systemet gjør, og hvorfor. Skrevet for en reviewer, stabil, med akseptkriterier som kan sjekkes. |
| Plan | `PLAN.md`. Stegene agenten tar, på filnivå. Skrevet for den som implementerer, og kastes etter bruk. |
| Spec review | Ferske subagenter leser specen og koden og finner hull, før noe bygges. |
| Goldfish | Subagent uten samtalen. Den leser bare specen og koden, og har derfor ingen bias fra samtalen. |
| Persona | Rollen en goldfish leser med, for eksempel zoom-out eller comprehension. Hver persona leter etter én type feil. |
| Elephant | Økta med full kontekst. Den intervjuer deg og skriver specen. |
| EGM | Elephant Goldfish Model. Mønsteret med elephant og goldfish, og skills med `egm-`-prefiks. |
| superpowers | Skills fra obra/superpowers for hele flyten, blant annet `brainstorming`. |
| Parallelle slices | Deler av en plan som ikke har felles filer, så flere subagenter kan implementere samtidig. |
| Plan mode | Agenten utforsker og planlegger uten å endre filer før du godkjenner. |
| `AGENTS.md` | Instruksene agenten leser ved oppstart. Kort, sant, gjelder alltid. |
| Skill | En prompt med navn og beskrivelse som agenten henter når den trengs. |
| Hook | Kommando som kjøres automatisk før eller etter en handling. Kan nekte agenten. |
| Deny | Regel som nekter agenten et verktøy eller en fil, uansett hva den vil. |
| Subagent | Agent startet av en agent, med egen fersk kontekst. Bare svaret kommer tilbake. |
| Hand-off | Instruksen du gir en subagent. Den må stå på egne ben. |
| Worktree | Egen arbeidskopi av repoet på egen branch, så to sesjoner kan jobbe parallelt. |
| Forgiftet kontekst | Konteksten har tatt med seg noe som styrer agenten feil. |
| `/context` | Viser hva agenten faktisk bærer med seg i sesjonen. |
