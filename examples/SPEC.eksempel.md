# Spec: Tenk deg om før du sletter

Work item: story 9 i `docs/backlog.md`.

## Bakgrunn

En administrator kan i dag slette en person med ett klikk på «Slett» i `/admin/persons`.
Det kommer ingen bekreftelse, og ingenting sier hva personen har vært med på.

Et spill lagrer personene som en liste med ID-er.
Når personen slettes, blir ID-ene liggende igjen i spillene.
Scoreboardet hopper over personer det ikke finner, så poengene personen tjente blir borte uten spor.

Produkteieren vil ikke kunne ødelegge en turnering med ett uforsiktig klikk.

## Akseptkriterier

1. Før en person slettes, viser admin-siden hvor mange spill personen er registrert i, uansett rolle, og hvor mange poeng personen har i hver turnering.
2. En person som ikke er registrert i noe spill, kan slettes etter én bekreftelse.
   Etter slettingen finnes personen ikke i `GET /api/v1/persons`.
3. En person som er registrert i minst ett spill, kan ikke slettes.
   `DELETE /api/v1/persons/{id}` gir `409 Conflict`, og personen finnes fortsatt etterpå.
4. Når slettingen blir nektet, sier admin-siden hvorfor, og listen over personer er uendret.
5. Avbryter administratoren bekreftelsen, skjer ingenting.
6. Bekreftelsen kan brukes med bare tastatur: fokus flyttes til dialogen, `Escape` avbryter, og fokus går tilbake til «Slett»-knappen.

## Ikke-mål

- Å arkivere eller deaktivere personer i stedet for å slette dem.
- Å slå sammen to personer. Det er story 15.
- Å rydde ID-er som allerede ligger igjen etter tidligere slettinger.
- Tilgangskontroll på API-et. Det er story 18.

## Åpne spørsmål

- Skal en administrator kunne tvinge gjennom en sletting av en person med historikk?
  Denne specen sier nei, og produkteieren er på ferie.
- Teller en person som bare er tilskuer, som «registrert i et spill»?
  Denne specen sier ja, fordi tilskuere også får poeng.
