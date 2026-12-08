---
name: goldfish
description: Reviewer en spec, en plan eller kodeendringer med ferske subagenter, én per persona, og samler funnene som Blocker, Major eller Nit. Bruk når SPEC.md, PLAN.md eller en diff skal vurderes før neste steg, eller når brukeren ber om spec review, code review eller goldfish.
---

<!--
Eksempel på en skill for modulen Spec review, som også brukes på planen og i code review.
Kopier fila til .claude/skills/goldfish/SKILL.md og fjern denne kommentaren.
Copilot leser også .claude/skills/. Codex leser .agents/skills/goldfish/SKILL.md og kalles med $goldfish.
Starter ikke Copilot subagenter, skriv: «Start subagentene. Ikke spill rollene selv.»
-->

# Goldfish

Du er elephant: du har hele samtalen.
En goldfish er en fersk subagent som bare har teksten den får.
Jobben din er å starte goldfish, samle svarene og la brukeren bestemme.

## Hva skal vurderes

Les det brukeren skrev etter `/goldfish`.

- En fil, for eksempel `SPEC.md` eller `PLAN.md`: vurder fila og koden den peker til.
- «Kodeendringene» eller «diffen»: vurder `git diff main`, og bruk `SPEC.md` som fasit hvis den finnes.
- Ingenting: spør hva som skal vurderes.

## Personas

Har brukeren valgt personas, bruk dem.
Ellers bruker du standardsettet:

| Vurderer | Personas |
|---|---|
| Spec | zoom-out, comprehension, design critic |
| Plan | implementation readiness |
| Kode | korrekthet, sikkerhet, konvensjoner |

- **Zoom-out:** skeptisk arkitekt. Trengs dette? Finnes det noe vi kan gjenbruke?
- **Comprehension:** naiv leser. Leser bare fila, ikke koden. Hvilke begreper er ikke definert?
- **Design critic:** arkitektur og risiko. Hva kan gå galt?
- **Implementation readiness:** kan noen bygge uten å ta designvalg selv? Har hvert akseptkriterium et steg?
- **Korrekthet:** gjør koden det specen sier? Har hvert akseptkriterium et bevis?
- **Sikkerhet:** hemmeligheter, input fra brukeren og tilgang.
- **Konvensjoner:** følger diffen `AGENTS.md`?

Ber brukeren om færre, for eksempel fordi kvoten er liten, ta de viktigste først: design critic for spec, korrekthet for kode.

## Hand-off til hver goldfish

Start én fersk subagent per persona, parallelt.
Ikke fork.
En fork arver samtalen, og da er den ikke en goldfish.

Fyll inn denne hand-offen for hver persona:

```
Mål: Vurder <hva> som <persona og hva den ser etter>.
Les: <filer>. Comprehension leser bare <fila>.
Bestemt: <det brukeren har avgjort, så det ikke flagges på nytt>.
Svar: Maks 8 funn, viktigst først. Slå sammen like funn.
For hvert funn: Blocker, Major eller Nit, hvor, problemet og et forslag.
Ikke endre filer.
```

Ta ikke med noe fra samtalen utover «Bestemt».

## Alvorlighetsgrad

- **Blocker:** kan ikke bygges eller merges slik det står.
- **Major:** kan bli feil uten at noen merker det.
- **Nit:** resten, som språk og rekkefølge.

## Svar til brukeren

Vis funnene samlet i én tabell: nummer, persona, grad, hvor, funn og forslag.
Blocker og Major først.

Ikke rett noe, og ikke avgjør funnene selv.
Brukeren sier per funn: rett, avvis eller svar.
Rett fila etter det brukeren bestemte.

## Runder

Én runde er standard.
Ber brukeren om flere, for eksempel «til ingen Blocker eller Major» eller «to rene runder på rad»:

1. Kjør runden, og la brukeren avgjøre funnene.
2. Rett fila.
3. Start nye, ferske subagenter.
   Legg det brukeren avgjorde inn under «Bestemt».

En runde er ren når ingen uavgjort Blocker eller Major står igjen.
Stopp når målet er nådd, eller etter tre runder hvis brukeren ikke har sagt noe annet.
Si alltid hvor mange runder som ble kjørt.
