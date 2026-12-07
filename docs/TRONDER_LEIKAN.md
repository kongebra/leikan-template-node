# Trønder Leikan

Trønder Leikan er et poengsystem for uformelle konkurranser i en organisasjon.
Det brukes på lagturer og sosiale kvelder gjennom året, der kollegaer spiller mot hverandre i alt fra kubb til kortspill.
Systemet holder styr på hvem som var med, hvem som vant, og hvem som leder totalt.

## Hva systemet skal gjøre

Administratorer registrerer turneringer, spillene i dem, og hvem som deltok i hver rolle.
Alle andre kan se resultater, scoreboard og hver enkelt persons historikk.

Det finnes to roller: administrator og alle andre.
Administrator logger inn.
De andre trenger ikke å logge inn.

## Begreper

En **turnering** er en samling spill over en periode, med sitt eget sett poengregler og sitt eget scoreboard.

Et **spill** er én konkurranse i en turnering.
Et spill har deltakere, arrangører og tilskuere.
Når spillet er ferdig registreres første-, andre- og tredjeplass.
Flere personer kan dele en plassering.
Bare spill som er markert som ferdige teller på scoreboardet.

Et spill har en **speltype**:

- **Standard:** arrangøren registrerer pallen selv.
- **Simracing:** deltakerne registrerer racetid.
  Beste tid gir førsteplass.
  Lik tid deler plass, og neste tid får neste plass.
- **Utslagsturnering:** planlagt, ikke bygget, se story 26.

En **person** kan delta, arrangere eller se på, og samler poeng på tvers av turneringer.
En person kan høre til en **avdeling**, men trenger ikke.

## Poengregler

Hver turnering setter sine egne poengverdier.
Poeng gis for å delta, for å komme på pallen, for å arrangere og for å se på.

- Plasspoeng kommer i tillegg til deltakerpoeng.
- Alle som deler en plassering får fulle poeng for plassen.
- En arrangør som også spiller får deltakerpoeng og et arrangørtillegg.
- En arrangør som ikke spiller får et eget, høyere arrangørtillegg og ingen deltakerpoeng.
- Tilskuere får en liten anerkjennelse.
- Om arrangører spiller, er ett valg for hele spillet, ikke for hver arrangør (story 5).
- En arrangør som spiller, skal bare stå som arrangør.
  Står personen også som deltaker, får hen deltakerpoeng to ganger.

Standardverdiene er 3 for deltakelse, 3/2/1 for første-, andre- og tredjeplass, 1 for å arrangere med deltakelse, 3 for å arrangere uten deltakelse og 1 for å se på.

Eksempel med standardverdiene: Anna, Bo, Cato og Dina spiller, og Anna vinner foran Bo.
Cato og Dina deler tredjeplass.
Eva arrangerer og spiller, og Gro ser på.
I et annet spill i samme turnering arrangerer Finn uten å spille.

| Person | Utregning | Poeng |
|---|---|---|
| Anna | 3 deltakelse + 3 førsteplass | 6 |
| Bo | 3 deltakelse + 2 andreplass | 5 |
| Cato | 3 deltakelse + 1 tredjeplass | 4 |
| Dina | 3 deltakelse + 1 tredjeplass | 4 |
| Eva | 3 deltakelse + 1 arrangør med deltakelse | 4 |
| Finn | 3 arrangør uten deltakelse | 3 |
| Gro | 1 tilskuer | 1 |

Tanken bak er at det skal lønne seg å møte opp, at det skal lønne seg å vinne, og at den som tar jobben med å arrangere ikke skal tape på det.

## Scoreboard og historikk

Scoreboardet for en turnering summerer poengene fra alle ferdige spill og rangerer personene etter totalsum.
Personer med lik poengsum deler plassering, og neste person hopper tilsvarende ned.
I eksemplet over deler Cato, Dina og Eva tredjeplass, og Finn blir nummer seks.
Personer uten ferdige spill vises ikke på scoreboardet.
Hver person har en historikk som viser hvilke spill de har vært med i, hvilken plassering de fikk og om de arrangerte.

## Kjente forhold

Dette er hull vi vet om.
Flere av storyene i [backlog.md](backlog.md) handler om dem.

- Ingen validering av plasseringer: samme person kan stå på flere plasser, og personen trenger ikke å ha deltatt (story 10).
- API-et har ingen innlogging, så alle med adressen kan endre data.
  Bare admin-sidene i frontend er låst (story 18 og 20).
- Utslagsturnering finnes som speltype, men er ikke bygget (story 26).
