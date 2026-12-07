import { fail, Game, GameErrors, ok, SimracingResult, TournamentErrors, type Result } from "@leikan/domain";
import type { ImageProcessor } from "../../common/image-processor.ts";
import { compareText } from "../../common/sorting.ts";
import type { Db } from "../../db/client.ts";
import {
  findGame,
  findTournament,
  insertGame,
  insertSimracingResult,
  listGamesByTournament,
  listSimracingResults,
  saveGame,
  saveGameBanner,
} from "../../db/repository.ts";
import {
  toGameDetailResponse,
  toGameSummaryResponse,
  toSimracingResultResponse,
  type GameDetailResponse,
  type GameSummaryResponse,
  type SimracingResultResponse,
} from "./responses.ts";
import type { CompleteGameInput, CreateGameInput, UpdateGameInput } from "./schemas.ts";

export function createGame(db: Db, input: CreateGameInput): Result<string> {
  const game = Game.create(input.name, input.tournamentId, input.gameType);
  insertGame(db, game);
  return ok(game.id);
}

export function updateGame(db: Db, gameId: string, input: UpdateGameInput): Result {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);

  game.updateName(input.name);
  game.updateDescription(input.description);
  saveGame(db, game);
  return ok();
}

export function addParticipant(db: Db, gameId: string, personId: string): Result {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);

  game.addParticipant(personId);
  saveGame(db, game);
  return ok();
}

export function addOrganizer(db: Db, gameId: string, personId: string, withParticipation: boolean): Result {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);

  game.addOrganizer(personId, withParticipation);
  saveGame(db, game);
  return ok();
}

export function addSpectator(db: Db, gameId: string, personId: string): Result {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);

  game.addSpectator(personId);
  saveGame(db, game);
  return ok();
}

export function completeGame(db: Db, gameId: string, input: CompleteGameInput): Result {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);
  if (game.isDone) return fail(GameErrors.AlreadyCompleted);

  game.complete(input.firstPlace, input.secondPlace, input.thirdPlace);
  saveGame(db, game);
  return ok();
}

export function completeSimracingGame(db: Db, gameId: string): Result {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);
  if (game.isDone) return fail(GameErrors.AlreadyCompleted);

  const results = listSimracingResults(db, gameId).sort((a, b) => a.raceTimeMs - b.raceTimeMs);
  if (results.length === 0) return fail(GameErrors.NoSimracingResults);

  // Grupper like tider - de deler plassering (ties)
  const groups = Map.groupBy(results, (result) => result.raceTimeMs);
  const places = [...groups.keys()]
    .sort((a, b) => a - b)
    .map((raceTimeMs) => (groups.get(raceTimeMs) ?? []).map((result) => result.personId));

  game.complete(places[0] ?? [], places[1] ?? [], places[2] ?? []);
  saveGame(db, game);
  return ok();
}

export function registerSimracingResult(
  db: Db,
  gameId: string,
  personId: string,
  raceTimeMs: number,
): Result<string> {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);
  if (game.isDone) return fail(GameErrors.AlreadyCompleted);

  const result = SimracingResult.register(gameId, personId, raceTimeMs);
  // Racere er deltakere, så de får deltakerpoeng uten et ekstra kall
  game.addParticipant(personId);

  // Tiden og deltakerlisten lagres sammen eller ikke i det hele tatt
  db.transaction((tx) => {
    saveGame(tx, game);
    insertSimracingResult(tx, result);
  });
  return ok(result.id);
}

export async function uploadGameBanner(
  db: Db,
  imageProcessor: ImageProcessor,
  gameId: string,
  banner: Buffer,
): Promise<Result> {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);

  const processed = await imageProcessor.processGameBanner(banner);

  db.transaction((tx) => {
    saveGameBanner(tx, gameId, processed);
    game.setBanner();
    saveGame(tx, game);
  });
  return ok();
}

export function getGameById(db: Db, gameId: string): Result<GameDetailResponse> {
  const game = findGame(db, gameId);
  if (!game) return fail(GameErrors.NotFound);

  return ok(toGameDetailResponse(game));
}

export function getGamesByTournament(db: Db, tournamentId: string): Result<GameSummaryResponse[]> {
  if (!findTournament(db, tournamentId)) return fail(TournamentErrors.NotFound);

  return ok(
    listGamesByTournament(db, tournamentId)
      .sort((a, b) => compareText(a.name, b.name))
      .map(toGameSummaryResponse),
  );
}

export function getSimracingResults(db: Db, gameId: string): SimracingResultResponse[] {
  return listSimracingResults(db, gameId)
    .sort((a, b) => a.raceTimeMs - b.raceTimeMs)
    .map(toSimracingResultResponse);
}
