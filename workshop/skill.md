# `SKILL.md`

**Mål:** du har gjort noe du gjentar til en skill, og agenten finner den selv når du trenger den.

**Du trenger:** noe du gjør flere ganger, for eksempel en prompt du har skrevet mer enn én gang, eller en flyt du har kjørt.

**Start**

Gjør en del av flyten om til en skill.
Det kan være intervjuet fra [`SPEC.md`](spec.md), planleggingen og beviset fra [`PLAN.md`](plan.md), eller PR-formatet fra [`SUBAGENTS.md`](subagents.md).
Eller plukk én prompt du har skrevet flere ganger.
En skill er egentlig bare en prompt med et navn og en beskrivelse.

**Utforsk**

- Lag skillen i `.claude/skills/<navn>/SKILL.md`, eller personlig i `~/.claude/skills/` (gjelder Claude Code, se [andre harnesser](../WORKSHOP.md#andre-harnesser)).
- Bruk den på neste steg i storyen din, i en fersk sesjon.
- Test begge veier: med `/navn`, og med naturlig språk uten å nevne skillen.
  Hentes den ikke, er beskrivelsen feil.
- Forbedre den etter første kjøring.
- Skal andre harnesser bruke den: legg den også i `.agents/skills`.
  Claude Code leser ikke noe under `.agents/`.

Inspirasjon: [mattpocock/skills](https://github.com/mattpocock/skills), [obra/superpowers](https://github.com/obra/superpowers), [anthropics/skills](https://github.com/anthropics/skills) og [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code).
Sjekk lisensen før du kopierer: awesome-claude-code er CC BY-NC-ND, så les den for ideer.

Verdien bestemmer du selv.
En skill som bare er morsom, teller også.
Bruk skillen videre, og forbedre den når den bommer.

**Ferdig tidlig**

- Del skillen opp i flere filer som lastes ved behov.
- Legg ved et script skillen kan kjøre.

**Ferdig når:** skillen er testet med `/navn` og med naturlig språk, og forbedret minst én gang.

**Recap:**

1. Hvilken prompt slutter du å skrive nå?
2. Når hentet agenten skillen, og når ikke?
3. Hvilken skill tar du med deg inn i det daglige arbeidet?
