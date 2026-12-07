import type { Game, GameType, SimracingResult } from "@leikan/domain";

export interface GameDetailResponse {
  id: string;
  tournamentId: string;
  name: string;
  description: string | null;
  isDone: boolean;
  gameType: GameType;
  hasBanner: boolean;
  isOrganizersParticipating: boolean;
  participants: string[];
  organizers: string[];
  spectators: string[];
  firstPlace: string[];
  secondPlace: string[];
  thirdPlace: string[];
}

// Kortform av et spill til lister, uten deltakere og plasseringer
export interface GameSummaryResponse {
  id: string;
  tournamentId: string;
  name: string;
  location: string | null;
  isDone: boolean;
  gameType: GameType;
}

export interface SimracingResultResponse {
  id: string;
  personId: string;
  raceTimeMs: number;
}

export const toGameDetailResponse = (game: Game): GameDetailResponse => ({
  id: game.id,
  tournamentId: game.tournamentId,
  name: game.name,
  description: game.description,
  isDone: game.isDone,
  gameType: game.gameType,
  hasBanner: game.hasBanner,
  isOrganizersParticipating: game.isOrganizersParticipating,
  participants: [...game.participants],
  organizers: [...game.organizers],
  spectators: [...game.spectators],
  firstPlace: [...game.firstPlace],
  secondPlace: [...game.secondPlace],
  thirdPlace: [...game.thirdPlace],
});

export const toGameSummaryResponse = (game: Game): GameSummaryResponse => ({
  id: game.id,
  tournamentId: game.tournamentId,
  name: game.name,
  location: game.location,
  isDone: game.isDone,
  gameType: game.gameType,
});

export const toSimracingResultResponse = (result: SimracingResult): SimracingResultResponse => ({
  id: result.id,
  personId: result.personId,
  raceTimeMs: result.raceTimeMs,
});
