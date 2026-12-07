---
name: pr-beskrivelse
description: Skriver PR-beskrivelsen med sammendrag, akseptkriterier med bevis og lenke til work itemet. Bruk når en PR skal opprettes eller beskrivelsen skal skrives.
---

<!--
Eksempel på en skill for PR-formatet fra modulene SUBAGENTS.md og SKILL.md.
Kopier fila til .claude/skills/pr-beskrivelse/SKILL.md og fjern denne kommentaren.
-->

# PR-beskrivelse

## Finn innholdet

1. Les diffen mot `main`: `git diff main...HEAD`.
2. Finn work itemet.
   I workshopen er det storyen i `docs/backlog.md` eller en GitHub-issue laget av den.
   Finner du det ikke, spør brukeren.
3. Hent akseptkriteriene fra work itemet.
   Finnes `SPEC.md` i rota, bruk kriteriene derfra.
4. Finn beviset for hvert kriterium: testnavnet eller kommandoen som viser at det holder.
   Kjør testene hvis du ikke har sett dem grønne i denne sesjonen.

## Skriv beskrivelsen

Bruk nøyaktig denne malen:

```
## Sammendrag
<Hva endres, og hvorfor, i to eller tre setninger.>

## Akseptkriterier
- [x] <kriterium>. Bevis: <testnavn eller kommando>
- [ ] <kriterium uten bevis>. Mangler: <hva som mangler>

## Work item
<lenke>
```

## Regler

- Kryss bare av et kriterium når beviset finnes og er grønt.
- Skriv ikke om `SPEC.md` eller `PLAN.md` i beskrivelsen.
  De er stillas for økten og ligger ikke i repoet.
- Ikke ta med en fil-for-fil-liste.
  Diffen viser det.
- Opprett PR-en som draft: `gh pr create --draft --body-file <fil>`.
