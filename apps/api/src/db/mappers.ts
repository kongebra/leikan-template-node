import { Department, Game, Person, SimracingResult, Tournament, TournamentPointRules } from "@leikan/domain";
import type * as schema from "./schema.ts";

// Mapping mellom databaserader og domeneobjekter. Domenet kjenner ikke til radformatet.

type DepartmentRow = typeof schema.departments.$inferSelect;
type PersonRow = typeof schema.persons.$inferSelect;
type TournamentRow = typeof schema.tournaments.$inferSelect;
type GameRow = typeof schema.games.$inferSelect;
type SimracingResultRow = typeof schema.simracingResults.$inferSelect;

export const departmentFromRow = (row: DepartmentRow): Department => Department.restore(row);

export const departmentToRow = (department: Department): DepartmentRow => ({
  id: department.id,
  name: department.name,
});

export const personFromRow = (row: PersonRow): Person => Person.restore(row);

export const personToRow = (person: Person): PersonRow => ({
  id: person.id,
  firstName: person.firstName,
  lastName: person.lastName,
  departmentId: person.departmentId,
  hasProfileImage: person.hasProfileImage,
});

export const tournamentFromRow = (row: TournamentRow): Tournament =>
  Tournament.restore({
    id: row.id,
    name: row.name,
    slug: row.slug,
    pointRules: TournamentPointRules.custom({
      participation: row.pointRulesParticipation,
      firstPlace: row.pointRulesFirstPlace,
      secondPlace: row.pointRulesSecondPlace,
      thirdPlace: row.pointRulesThirdPlace,
      organizedWithParticipation: row.pointRulesOrgWithParticipation,
      organizedWithoutParticipation: row.pointRulesOrgWithoutParticipation,
      spectator: row.pointRulesSpectator,
    }),
  });

export const tournamentToRow = (tournament: Tournament): TournamentRow => ({
  id: tournament.id,
  name: tournament.name,
  slug: tournament.slug,
  pointRulesParticipation: tournament.pointRules.participation,
  pointRulesFirstPlace: tournament.pointRules.firstPlace,
  pointRulesSecondPlace: tournament.pointRules.secondPlace,
  pointRulesThirdPlace: tournament.pointRules.thirdPlace,
  pointRulesOrgWithParticipation: tournament.pointRules.organizedWithParticipation,
  pointRulesOrgWithoutParticipation: tournament.pointRules.organizedWithoutParticipation,
  pointRulesSpectator: tournament.pointRules.spectator,
});

export const gameFromRow = (row: GameRow): Game => Game.restore(row);

export const gameToRow = (game: Game): GameRow => ({
  id: game.id,
  tournamentId: game.tournamentId,
  name: game.name,
  description: game.description,
  location: game.location,
  isDone: game.isDone,
  gameType: game.gameType,
  isOrganizersParticipating: game.isOrganizersParticipating,
  hasBanner: game.hasBanner,
  participants: [...game.participants],
  organizers: [...game.organizers],
  spectators: [...game.spectators],
  firstPlace: [...game.firstPlace],
  secondPlace: [...game.secondPlace],
  thirdPlace: [...game.thirdPlace],
});

export const simracingResultFromRow = (row: SimracingResultRow): SimracingResult => SimracingResult.restore(row);

export const simracingResultToRow = (result: SimracingResult): SimracingResultRow => ({
  id: result.id,
  gameId: result.gameId,
  personId: result.personId,
  raceTimeMs: result.raceTimeMs,
});
