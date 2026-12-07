# `hooks.json`

**Mål:** du har minst én regel agenten ikke kan bryte, og du vet hvem som faktisk sier nei.

**Du trenger:** en feil agenten har gjort, eller noe som aldri skal skje.
Funn fra [`/insights`](insights.md) passer godt.

**Start**

Lag en hook for noe som aldri skal skje.
En instruks i [`AGENTS.md`](agents.md) er noe agenten bør gjøre.
En hook er noe den ikke kan la være.

**Utforsk**

- Trigg hooken med vilje.
  En hook som aldri har fyrt, er bare en hypotese.
- Klassikere: blokker endringer i testfiler, eller la en Stop-hook kjøre testene før agenten sier at den er ferdig.
- Gjelder Claude Code: repoet har allerede en deny-regel i `.claude/settings.json` som nekter agenten å lese secrets.
  Andre harnesser har egne regler, se [andre harnesser](../WORKSHOP.md#andre-harnesser).
  I Leikan er det `.env`-filer og `apps/web/data/`, fordi `auth.db` der har innloggingsdata.
  Be agenten lese `apps/web/data/auth.db`, og se at den blir nektet.
  Legg så inn en regel for noe annet agenten ikke skal røre.
- En `Read`-deny stopper ikke `grep -r` i Bash.
  Det gjør bare en sandkasse, altså et miljø der agenten ikke når filene i det hele tatt.
  Harnessene har ulike løsninger, og team kan ha egne krav, for eksempel devcontainers.
  Hva ville teamet ditt krevd?
- Tekst fra web, issues og PR-er kan inneholde instrukser.
  Prompt injection er ikke løst, så tillatelsene dine er grensen.
- Hva ville du lagt i din egen `~/.claude/settings.json` som standard?

**Ferdig tidlig**

- Lag en hook til, av en annen type enn den første.
- Del hooken din med en som jobber annerledes enn deg.
  Passer den for dem?

**Ferdig når:** hooken og deny-regelen er trigget med vilje.

**Recap:**

1. Når prøvde agenten å komme seg forbi?
2. Hva i jobben din burde vært en hook og ikke en instruks?
3. Hva legger du i din egen standard?
