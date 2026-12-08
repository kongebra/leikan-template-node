# `SUBAGENTS.md`

**Mål:** du delegerer til subagenter, du reviewer endringene dine med subagenter før du lager PR, og PR-en følger et fast format.

**Du trenger:** endringer på en branch som er klare for review.
Har du en `SPEC.md`, se [`SPEC.md`](spec.md), bruker du akseptkriteriene som en av review-profilene.

**Plass i flyten:** Ingest -> Spec -> Spec review -> Plan -> Implement -> **Code review** -> **PR**.

## Review-profiler

Hver reviewer får en profil.
Profilen sier hva den leter etter, og den ser bare på det.
Eksempler:

- **Akseptkriterier:** oppfyller diffen hvert kriterium i `SPEC.md`?
  Vis beviset for hvert.
- **Korrekthet:** logikkfeil, kanttilfeller og feil håndtering.
- **Tester:** tester de det som er viktig, og feiler de hvis koden er feil?
- **Sikkerhet:** secrets, input fra brukeren og tilgang.
- **Vedlikehold:** lesbarhet, navn og unødvendig kompleksitet.

Velg to eller tre.
En reviewer med én profil har ett klart oppdrag.

## PR-formatet

PR-beskrivelsen forteller de som reviewer hva de skal sjekke.
Den har tre deler:

```
## Sammendrag
Hva endres, og hvorfor, i to eller tre setninger.

## Akseptkriterier
- [x] <kriterium fra work itemet>. Bevis: <testnavn eller kommando>
- [x] <kriterium>. Bevis: <testnavn eller kommando>

## Work item
<lenke>
```

`SPEC.md` og `PLAN.md` ligger ikke i repoet.
Akseptkriteriene kommer fra work itemet, se [`SPEC.md`](spec.md#hvor-specen-bor).
I workshopen er storyen i backlogen work itemet.
Lenk til den, eller til en GitHub-issue du har laget av den.
Du kan gjøre formatet til en skill, se [`SKILL.md`](skill.md).

## Oppgave

**Start**

Be hovedagenten starte subagenter som reviewer endringene dine i fersk kontekst, én per review-profil, før du lager PR.
Har du laget `/goldfish` i [spec review](spec-review.md), holder det med `/goldfish kodeendringene`.
Den bruker korrekthet, sikkerhet og konvensjoner hvis du ikke velger noe annet.
Ellers skriver du hand-offen selv, se [hand-off til en subagent](../WORKSHOP.md#hand-off-til-en-subagent).
Ta med review-profilen og diffen den skal se på.

Bestem per funn: rett, avvis med én linje, eller svar.
Lag så PR-en med formatet over, og åpne den som draft.
En vanlig prompt holder.

**Utforsk**

- Velg modell til reviewerne bevisst.
  Kjør samme profil på en rask modell og på den sterkeste du har.
  Hva skiller funnene?
- Kjør `/context` før og etter at du delegerer.
  Hva ble igjen i hovedsesjonen?
- Lag en definert subagent i `.claude/agents/` (gjelder Claude Code).
  Se [examples/reviewer.eksempel.md](../examples/reviewer.eksempel.md).
  Start gjerne fra en samling, men les den før du bruker den: [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents), [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code), [github/awesome-copilot](https://github.com/github/awesome-copilot) eller [VoltAgent/awesome-codex-subagents](https://github.com/VoltAgent/awesome-codex-subagents).
- Gjelder Claude Code: `/code-review` og `/security-review`.
  Sammenlign funnene med dine egne profiler.
- Har du Copilot code review i GitHub: se hva den finner på PR-en etter at subagentene har reviewet.

**Ferdig tidlig**

- La en skill skrive PR-beskrivelsen.
  Kopier [examples/skill-pr-beskrivelse.eksempel.md](../examples/skill-pr-beskrivelse.eksempel.md) til `.claude/skills/pr-beskrivelse/SKILL.md` og fjern kommentaren øverst.
  Andre harnesser har egne mapper for skills, se [andre harnesser](../WORKSHOP.md#andre-harnesser).
  Hentet agenten skillen uten at du skrev `/pr-beskrivelse`?
  Gjorde den ikke det, er det beskrivelsen i frontmatter som må bli bedre.
- Gjør reviewen til en definert subagent eller en skill, og bruk den før hver PR.
- Kjør en profil til, og se om den finner noe de andre ikke fant.

**Ferdig når:** funnene er fulgt opp, draft-PR-en er laget, og beskrivelsen har akseptkriteriene med bevis.

**Recap:**

1. Hva fant reviewen som du ikke så selv?
2. Hvordan så hand-offen din ut, og hva manglet?
3. Hva ville du stolt på en agent-review med, og hva må et menneske fortsatt se på?
