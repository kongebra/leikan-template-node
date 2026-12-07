import { newId } from "../common/id.ts";
import { TournamentPointRules } from "./tournament-point-rules.ts";

export class Tournament {
  private constructor(
    readonly id: string,
    private _name: string,
    private _slug: string,
    private _pointRules: TournamentPointRules,
  ) {}

  get name(): string {
    return this._name;
  }
  get slug(): string {
    return this._slug;
  }
  get pointRules(): TournamentPointRules {
    return this._pointRules;
  }

  static create(name: string, slug: string): Tournament {
    return new Tournament(newId(), name, slug, TournamentPointRules.default());
  }

  // Brukes når en rad leses fra databasen
  static restore(props: { id: string; name: string; slug: string; pointRules: TournamentPointRules }): Tournament {
    return new Tournament(props.id, props.name, props.slug, props.pointRules);
  }

  updatePointRules(rules: TournamentPointRules): void {
    this._pointRules = rules;
  }
}
