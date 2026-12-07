# `SUMMARY.md`

**Mål:** du bruker det du har lært på egen hånd.

**Du trenger:** helst en story du har jobbet med gjennom flyten, se [modulene](../WORKSHOP.md#modulene).
Du kan også starte på en ny.

**Velg selv**

- Fullfør storyen, eller ta en ny.
- Ta det med til ditt eget repo.
  Bruk bare agenter som eieren av koden har sagt ja til.
- Jobb parallelt i en worktree: følg opp et review-funn i en egen sesjon mens hovedsesjonen jobber videre, og merge tilbake.
  Bruk `git worktree add ../leikan-fix -b fix/review-funn` fra storybranchen.
  `claude --worktree` starter fra `main` med mindre du setter `"worktree": { "baseRef": "head" }` i `.claude/settings.local.json`.
  Portene 3000 og 5080 er opptatt når hovedklonen kjører, se [README.md](../README.md#porter), så kjør bare tester i worktreen.
  Kjør `npm install` i worktreen først.
- Finn feilen i en PR du ikke har skrevet.
  Finn den selv først, så med en agent i fersk kontekst, og sammenlign.
  Lot agenten seg lure av teksten den leste?
- Lag skillen, hooken eller subagenten du mangler.

**Hva lærte vi?**

- Hva fungerte?
- Hva fungerte ikke?
- Hva tar vi med oss?
- Lærte du ingenting nytt?
  Hvorfor ikke?
