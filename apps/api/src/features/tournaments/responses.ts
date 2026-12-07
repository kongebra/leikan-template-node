import type { Tournament, TournamentPointRules } from "@leikan/domain";

export interface TournamentPointRulesResponse {
  participation: number;
  firstPlace: number;
  secondPlace: number;
  thirdPlace: number;
  organizedWithParticipation: number;
  organizedWithoutParticipation: number;
  spectator: number;
}

export interface TournamentSummaryResponse {
  id: string;
  name: string;
  slug: string;
}

export interface TournamentDetailResponse extends TournamentSummaryResponse {
  pointRules: TournamentPointRulesResponse;
}

export interface ScoreboardEntryResponse {
  personId: string;
  firstName: string;
  lastName: string;
  totalPoints: number;
  rank: number;
}

export const toPointRulesResponse = (rules: TournamentPointRules): TournamentPointRulesResponse => ({
  participation: rules.participation,
  firstPlace: rules.firstPlace,
  secondPlace: rules.secondPlace,
  thirdPlace: rules.thirdPlace,
  organizedWithParticipation: rules.organizedWithParticipation,
  organizedWithoutParticipation: rules.organizedWithoutParticipation,
  spectator: rules.spectator,
});

export const toTournamentSummaryResponse = (tournament: Tournament): TournamentSummaryResponse => ({
  id: tournament.id,
  name: tournament.name,
  slug: tournament.slug,
});

export const toTournamentDetailResponse = (tournament: Tournament): TournamentDetailResponse => ({
  ...toTournamentSummaryResponse(tournament),
  pointRules: toPointRulesResponse(tournament.pointRules),
});
