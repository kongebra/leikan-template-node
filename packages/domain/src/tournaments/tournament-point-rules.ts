export interface TournamentPointRulesProps {
  participation: number;
  firstPlace: number;
  secondPlace: number;
  thirdPlace: number;
  organizedWithParticipation: number;
  organizedWithoutParticipation: number;
  spectator: number;
}

export class TournamentPointRules implements TournamentPointRulesProps {
  private constructor(
    readonly participation: number,
    readonly firstPlace: number,
    readonly secondPlace: number,
    readonly thirdPlace: number,
    readonly organizedWithParticipation: number,
    readonly organizedWithoutParticipation: number,
    readonly spectator: number,
  ) {}

  static default(): TournamentPointRules {
    return new TournamentPointRules(3, 3, 2, 1, 1, 3, 1);
  }

  static custom(props: TournamentPointRulesProps): TournamentPointRules {
    return new TournamentPointRules(
      props.participation,
      props.firstPlace,
      props.secondPlace,
      props.thirdPlace,
      props.organizedWithParticipation,
      props.organizedWithoutParticipation,
      props.spectator,
    );
  }
}
