import {
  fail,
  ok,
  PointCalculator,
  Tournament,
  TournamentErrors,
  TournamentPointRules,
  type Result,
} from "@leikan/domain";
import { compareText } from "../../common/sorting.ts";
import type { Db } from "../../db/client.ts";
import {
  findTournament,
  findTournamentBySlug,
  insertTournament,
  listGamesByTournament,
  listPersonsByIds,
  listTournaments,
  saveTournament,
} from "../../db/repository.ts";
import {
  toTournamentDetailResponse,
  toTournamentSummaryResponse,
  type ScoreboardEntryResponse,
  type TournamentDetailResponse,
  type TournamentSummaryResponse,
} from "./responses.ts";
import type { CreateTournamentInput, UpdateTournamentPointRulesInput } from "./schemas.ts";

export function createTournament(db: Db, input: CreateTournamentInput): Result<string> {
  const tournament = Tournament.create(input.name, input.slug);
  insertTournament(db, tournament);
  return ok(tournament.id);
}

export function updateTournamentPointRules(
  db: Db,
  tournamentId: string,
  input: UpdateTournamentPointRulesInput,
): Result {
  const tournament = findTournament(db, tournamentId);
  if (!tournament) return fail(TournamentErrors.NotFound);

  tournament.updatePointRules(TournamentPointRules.custom(input));
  saveTournament(db, tournament);
  return ok();
}

export function getTournaments(db: Db): TournamentSummaryResponse[] {
  return listTournaments(db)
    .sort((a, b) => compareText(a.name, b.name))
    .map(toTournamentSummaryResponse);
}

export function getTournamentBySlug(db: Db, slug: string): Result<TournamentDetailResponse> {
  const tournament = findTournamentBySlug(db, slug);
  if (!tournament) return fail(TournamentErrors.NotFound);

  return ok(toTournamentDetailResponse(tournament));
}

export function getScoreboard(db: Db, tournamentId: string): Result<ScoreboardEntryResponse[]> {
  const tournament = findTournament(db, tournamentId);
  if (!tournament) return fail(TournamentErrors.NotFound);

  // Bare fullførte spill teller
  const games = listGamesByTournament(db, tournamentId).filter((game) => game.isDone);

  const allPersonIds = new Set(games.flatMap((game) => [...game.participants, ...game.organizers, ...game.spectators]));
  const persons = new Map(listPersonsByIds(db, [...allPersonIds]).map((person) => [person.id, person]));

  const points = PointCalculator.calculate(games, tournament.pointRules);

  // Sorter synkende og beregn rank med ties, bare over personene som vises. Sorteringen er stabil,
  // så personer med lik poengsum beholder rekkefølgen de fikk poeng i.
  const sorted = [...points.values()]
    .filter((personPoints) => persons.has(personPoints.personId))
    .sort((a, b) => b.total - a.total);

  let rank = 1;
  const entries = sorted.map((personPoints, index): ScoreboardEntryResponse => {
    const previous = sorted[index - 1];
    if (previous && personPoints.total < previous.total) rank = index + 1;

    const person = persons.get(personPoints.personId)!;
    return {
      personId: person.id,
      firstName: person.firstName,
      lastName: person.lastName,
      totalPoints: personPoints.total,
      rank,
    };
  });

  return ok(entries);
}
