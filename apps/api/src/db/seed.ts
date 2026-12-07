import {
  Department,
  Game,
  GameType,
  Person,
  SimracingResult,
  Tournament,
  TournamentPointRules,
} from "@leikan/domain";
import type { Db, Executor } from "./client.ts";
import { insertDepartment, insertGame, insertPerson, insertSimracingResult, insertTournament } from "./repository.ts";
import { tournaments } from "./schema.ts";

// Fyller en tom database med demodata slik at scoreboard, spillerprofiler og admin-sider
// har innhold fra første oppstart.
// Gjør ingenting hvis databasen allerede har turneringer, og er dermed trygg å kjøre flere ganger.
export function seedIfEmpty(db: Db): boolean {
  // Turneringer er rotaggregatet for alt annet, finnes det én, regnes databasen som i bruk
  if (db.select().from(tournaments).limit(1).get()) return false;

  db.transaction((tx) => seed(tx));
  return true;
}

function seed(db: Executor): void {
  // Avdelinger
  const utvikling = Department.create("Utvikling");
  const plattform = Department.create("Plattform");
  const design = Department.create("Design");
  [utvikling, plattform, design].forEach((department) => insertDepartment(db, department));

  // Personer - fiktive navn fordelt på avdelingene
  const kari = Person.create("Kari", "Nordmann", utvikling.id);
  const ola = Person.create("Ola", "Hansen", utvikling.id);
  const ingrid = Person.create("Ingrid", "Berg", utvikling.id);
  const magnus = Person.create("Magnus", "Dahl", utvikling.id);
  const silje = Person.create("Silje", "Aune", plattform.id);
  const tor = Person.create("Tor", "Eide", plattform.id);
  const mari = Person.create("Mari", "Solberg", plattform.id);
  const henrik = Person.create("Henrik", "Lund", design.id);
  const astrid = Person.create("Astrid", "Vik", design.id);
  const jonas = Person.create("Jonas", "Fjeld", null);
  [kari, ola, ingrid, magnus, silje, tor, mari, henrik, astrid, jonas].forEach((person) => insertPerson(db, person));

  // Turnering 1: lagtur med standard poengregler
  const lagtur = Tournament.create("Lagtur Toscana 2026", "lagtur-toscana-2026");

  // Turnering 2: fredagspils med egne poengregler, seier veier tyngre
  const fredagspils = Tournament.create("Fredagspils 2026", "fredagspils-2026");
  fredagspils.updatePointRules(
    TournamentPointRules.custom({
      participation: 2,
      firstPlace: 5,
      secondPlace: 3,
      thirdPlace: 1,
      organizedWithParticipation: 1,
      organizedWithoutParticipation: 2,
      spectator: 1,
    }),
  );

  insertTournament(db, lagtur);
  insertTournament(db, fredagspils);

  // Boccia: ferdig, delt andreplass, arrangør deltar ikke
  const boccia = Game.create("Boccia", lagtur.id);
  boccia.updateDescription("Klassisk boccia på grusbanen. Best av tre runder.");
  boccia.updateLocation("Hagen");
  addParticipants(boccia, kari, ola, ingrid, magnus, silje, henrik);
  boccia.addOrganizer(tor.id, false);
  boccia.addSpectator(astrid.id);
  boccia.complete([kari.id], [ola.id, ingrid.id], [magnus.id]);

  // Vinquiz: ferdig, delt tredjeplass, arrangør deltar selv.
  // Arrangør med deltakelse skal ikke også stå som deltaker, scoreboardet gir deltakerpoeng via arrangørrollen.
  const vinquiz = Game.create("Vinquiz", lagtur.id);
  vinquiz.updateDescription("Ti runder med blindsmaking og spørsmål om toskansk vin.");
  vinquiz.updateLocation("Terrassen");
  addParticipants(vinquiz, kari, silje, henrik, jonas, astrid, tor);
  vinquiz.addOrganizer(mari.id, true);
  vinquiz.complete([silje.id], [henrik.id], [kari.id, jonas.id]);

  // Pizzabaking: ferdig, uten ties
  const pizza = Game.create("Pizzabaking", lagtur.id);
  pizza.updateDescription("Hver deltaker baker én pizza. Juryen er resten av gjengen.");
  pizza.updateLocation("Kjøkkenet");
  addParticipants(pizza, ingrid, magnus, tor, jonas);
  pizza.addOrganizer(ola.id, false);
  pizza.addSpectator(kari.id);
  pizza.addSpectator(silje.id);
  pizza.complete([ingrid.id], [magnus.id], [tor.id]);

  // Petanque: planlagt, ikke spilt enda
  const petanque = Game.create("Petanque", lagtur.id);
  petanque.updateDescription("Spilles siste kveld. Vinneren får siste ord i årsrapporten.");
  petanque.updateLocation("Plassen foran huset");
  addParticipants(petanque, kari, ola, silje, henrik, astrid);
  petanque.addOrganizer(magnus.id, true);

  // Simracing Mugello: ferdig, plassering avledet av rundetid, to like tider
  const mugello = Game.create("Simracing: Mugello", lagtur.id, GameType.Simracing);
  mugello.updateDescription("Én flying lap hver på Mugello. Raskeste tid vinner.");
  mugello.updateLocation("Stua");
  const mugelloTimes: [Person, number][] = [
    [magnus, 108_412],
    [jonas, 109_030],
    [ola, 109_030],
    [kari, 110_875],
    [tor, 112_204],
    [henrik, 115_990],
  ];

  const mugelloResults = seedSimracingGame(mugello, mugelloTimes);
  mugello.addSpectator(silje.id);
  mugello.addSpectator(mari.id);

  [boccia, vinquiz, pizza, petanque, mugello].forEach((game) => insertGame(db, game));
  mugelloResults.forEach((result) => insertSimracingResult(db, result));

  // Mario Kart: ferdig, første spill i fredagspils
  const marioKart = Game.create("Mario Kart", fredagspils.id);
  marioKart.updateDescription("Fire grand prix, sammenlagt plassering teller.");
  marioKart.updateLocation("Kontoret, sofakroken");
  addParticipants(marioKart, jonas, henrik, kari, astrid, silje, magnus);
  marioKart.addOrganizer(ingrid.id, false);
  marioKart.complete([jonas.id], [henrik.id], [kari.id]);

  // Dart: ferdig, delt førsteplass
  const dart = Game.create("Dart", fredagspils.id);
  dart.updateDescription("501 dobbelt ut. Første til to sett.");
  dart.updateLocation("Kontoret, kjøkkenet");
  addParticipants(dart, tor, mari, ola, kari, henrik);
  dart.addOrganizer(astrid.id, false);
  dart.addSpectator(jonas.id);
  dart.complete([tor.id, mari.id], [], [ola.id]);

  // Shuffleboard: planlagt
  const shuffleboard = Game.create("Shuffleboard", fredagspils.id);
  shuffleboard.updateDescription("Neste fredag. Ta med egne pucker om du har.");
  shuffleboard.updateLocation("Kontoret, kjøkkenet");
  addParticipants(shuffleboard, kari, ola, ingrid, silje);

  [marioKart, dart, shuffleboard].forEach((game) => insertGame(db, game));
}

function addParticipants(game: Game, ...persons: Person[]): void {
  for (const person of persons) game.addParticipant(person.id);
}

// Registrerer tider og fullfører spillet med samme grupperingslogikk som completeSimracingGame:
// like tider deler plassering
function seedSimracingGame(game: Game, times: [Person, number][]): SimracingResult[] {
  const results = times.map(([person, raceTimeMs]) => {
    game.addParticipant(person.id);
    return SimracingResult.register(game.id, person.id, raceTimeMs);
  });

  const groups = Map.groupBy(times, ([, raceTimeMs]) => raceTimeMs);
  const places = [...groups.keys()]
    .sort((a, b) => a - b)
    .map((raceTimeMs) => (groups.get(raceTimeMs) ?? []).map(([person]) => person.id));

  game.complete(places[0] ?? [], places[1] ?? [], places[2] ?? []);
  return results;
}
