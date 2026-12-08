# Eksempler

Ferdige eksempler på filene du lager i workshopen.
Alle bygger på story 9, «Tenk deg om før du sletter», i [docs/backlog.md](../docs/backlog.md).

Prøv selv først.
Bruk eksemplene når du står fast, eller for å sammenligne etterpå.
Ditt resultat kan være like godt selv om det ser annerledes ut.

| Fil | Modul | Bruk |
|---|---|---|
| [AGENTS.eksempel.md](AGENTS.eksempel.md) | [`AGENTS.md`](../workshop/agents.md) | Sammenlign med det du kuttet fra `/init` |
| [SPEC.eksempel.md](SPEC.eksempel.md) | [`SPEC.md`](../workshop/spec.md) | Se hvordan akseptkriterier kan sjekkes |
| [PLAN.eksempel.md](PLAN.eksempel.md) | [`PLAN.md`](../workshop/plan.md) | Se steg med test først og en sjekk for hvert |
| [skill-goldfish.eksempel.md](skill-goldfish.eksempel.md) | [Spec review](../workshop/spec-review.md) | Kopier til `.claude/skills/goldfish/SKILL.md`. Brukes også på planen og koden |
| [reviewer.eksempel.md](reviewer.eksempel.md) | [`SUBAGENTS.md`](../workshop/subagents.md) | Kopier til `.claude/agents/reviewer-akseptkriterier.md` |
| [skill-pr-beskrivelse.eksempel.md](skill-pr-beskrivelse.eksempel.md) | [`SKILL.md`](../workshop/skill.md) | Kopier til `.claude/skills/pr-beskrivelse/SKILL.md` |

Filene heter `*.eksempel.md` med vilje.
Agenter laster `AGENTS.md` fra mappene de leser i, og skills og agenter fra `.claude/`.
Med disse navnene laster ingen harness eksemplene av seg selv.

Kopieringsstiene `.claude/agents/` og `.claude/skills/` gjelder Claude Code.
Bruker du en annen harness, se tabellen under [Andre harnesser](../WORKSHOP.md#andre-harnesser) i `WORKSHOP.md`.

Deny-regelen for secrets ligger ikke her.
Den er aktiv i [.claude/settings.json](../.claude/settings.json), se [`hooks.json`](../workshop/hooks.md).
