# `AGENTS.md`

**Mål:** du forstår storyen din og domenet rundt den, og en fersk agent klarer seg i repoet uten at du må forklare det.

Tenk deg at det er første dag på et nytt prosjekt.
Du kjenner ikke kodebasen, kanskje ikke domenet, og kanskje ikke verktøyet heller.
`/init` skriver et utkast, og du er redaktøren.
Agenten lærer deg domenet, og fila vokser mens du lærer.

**Start**

Sett dere to og to.
Har dere ulik erfaring, la den minst erfarne styre tastaturet.

1. Start en fersk sesjon og kjør `/init`.
   I Claude Code lager `/init` en `CLAUDE.md`.
   I Copilot (VS Code 1.109 eller nyere, og Copilot CLI) lager `/init` en `.github/copilot-instructions.md`.
   Flytt fila til rota som `AGENTS.md`, og commit den urørt.
   Da viser `git diff` senere hva du har endret.
2. Velg en story fra [docs/backlog.md](../docs/backlog.md).
   Er det første gang med en kodeagent, velg en story merket *(liten)*.
   Den tar du med deg resten av workshopen.
   La agenten lære deg domenet og vise hvor storyen treffer koden.
   Ikke bygg ennå, det gjør vi i [`PLAN.md`](plan.md).
3. Spør agenten: «Hva lette du lengst etter, og hva måtte du gjette på?»
   Du kan ikke vite hva agenten bommer på i et repo du ikke kjenner, men agenten vet hvor den lette og hvor den antok noe.
   Se også etter kommandoer som feilet, mange søk etter det samme, og ord som «antagelig».
   Noter det du selv måtte slå opp for å forstå storyen.
4. Rett fila.
   For hver linje: kunne agenten funnet dette ved å lese koden, og ville den faktisk lett etter det?
   Er svaret ja på begge, kutt linja.
   Kutt generelle råd som «skriv ren kode», og det som bare gjelder ett verktøy.
   Legg til svarene fra steg 3, for eksempel:
   - eksakte kommandoer for bygg og test, og hva de krever, for eksempel at `npm install` må være kjørt og at portene 3000 og 5080 må være ledige
   - en sti til kode som viser mønsteret, for eksempel «nye endepunkter: følg `apps/api/src/features/persons/`»
   - grenser og feller agenten ellers må gjette, som hvor feil håndteres og hvordan migrasjoner lages
   - regler som bare gjelder én oppgave, skrevet som «når du endrer X, ...»
5. Vis naboen `git diff`.
   Forklar ett kutt og én ny linje, og hvorfor.

Se på [examples/AGENTS.eksempel.md](../examples/AGENTS.eksempel.md) etter at dere har prøvd, ikke før.

**Utforsk**

- Lengden i seg selv koster lite.
  Det som koster, er linjer som sender agenten feil vei eller får den til å gjøre ekstra arbeid.
  En studie fra ETH Zürich ([arXiv:2602.11988](https://arxiv.org/abs/2602.11988)) fant at oversikter over repoet ikke hjalp agenten.
  Konvensjoner den ikke finner selv, gjorde det.
- Det CI, analyzere eller hooks kan håndheve, trenger ikke stå her.
  Skriv heller hvilken sjekk agenten skal kjøre.
- Anthropic anbefaler under 200 linjer.
  Ingen studie har målt hvor mange linjer som er best.
  Av 33 kjente open source-prosjekter har halvparten under 100 linjer, og uv og claude-code klarer seg med 40-50.
  Tell ikke linjer, men sørg for at hver linje kan begrunnes.
- Repoet har allerede en `AGENTS.md` i `apps/web`, som lastes når agenten leser filer der.
  Blokken øverst skriver Next.js selv, og `next dev` legger den inn igjen. La den stå.
  Det som står der, trenger ikke stå i rota.
- Mye som bare gjelder én del av repoet, kan ligge i en egen `AGENTS.md` i den mappa.
  Claude Code, opencode og Copilot i VS Code laster den når de leser filer der.
  Codex, Copilot CLI og pi laster den bare hvis du starter agenten i mappa.
- Pek til detaljer i stedet for å lime dem inn, for eksempel «Detaljer om migrasjoner: docs/migrations.md».
  En `@`-import lastes alltid, en vanlig sti leses bare ved behov.

Claude Code leser `AGENTS.md` direkte fra versjon 2.1.277, så lenge det ikke finnes noen `CLAUDE.md` eller `CLAUDE.local.md` i prosjektet.
Via Bedrock, Vertex, Foundry eller en gateway trenger du 2.1.281.
Derfor gir du `/init`-fila nytt navn i stedet for å beholde den.
Har du en `CLAUDE.local.md`, velg at begge leses under «Project instructions» i `/config`.
Eldre versjoner trenger en `CLAUDE.md` med én linje: `@AGENTS.md`.

Når konteksten er forgiftet, gjentar agenten feil du har rettet, følger noe du limte inn i stedet for kodebasen, eller glemmer krav fra tidlig i sesjonen.
Bruk `/clear` for en ny oppgave eller en forgiftet kontekst.
Bruk `/compact` når du fortsatt jobber med samme oppgave, men konteksten er full.

Noter prompter du skriver flere ganger.
Du trenger dem i [`SKILL.md`](skill.md).

**Ferdig tidlig**

- Hjelp sidemann, særlig den som er ny i verktøyet.
- Ta en ny story, og se om fila di holder.
- Be en fersk subagent lese `AGENTS.md` og koden, og stille de to spørsmålene om hver linje.
  Ber den deg kutte noe, eller fant den noe som mangler?
- Kjør `/init` med en annen modell du har tilgang til (`/model`) i en fersk klone av templaten, så den ikke ser fila di.
  Sammenlign med det første utkastet.
- Flytt det som gjelder alle prosjektene dine til din personlige instruksfil.
  Har du en fra før, gjør den bedre.
- Sammenlign din `git diff` mot `/init`-commiten med naboens.
- Kjør `/context` og `/memory` før og etter (gjelder Claude Code).
  Stemmer det med det du trodde?
- Legg regler for én del av repoet i `.claude/rules/` med `paths:` (gjelder Claude Code).
- Se hva auto memory har skrevet om deg (gjelder Claude Code).
- Jobber du i store repoer: les [Claude Code i store kodebaser](https://code.claude.com/docs/en/large-codebases).

**Ferdig når:** `AGENTS.md` er committet, og du kan peke på to linjer som svarer på det agenten lette etter eller gjettet på.

**Recap:**

1. Hvilken linje i fila di svarer på noe agenten lette etter eller gjettet på?
2. Hvilken linje burde heller vært en sjekk i CI eller en hook?
3. Hva gjør du første dag hos en kunde når det allerede finnes en `AGENTS.md`?
