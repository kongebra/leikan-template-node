export { AppError, ErrorType } from "./common/error.ts";
export { fail, ok } from "./common/result.ts";
export type { Result } from "./common/result.ts";
export { newId } from "./common/id.ts";

export { Department } from "./departments/department.ts";
export { DepartmentErrors } from "./departments/department-errors.ts";

export { Person } from "./persons/person.ts";
export type { PersonProps } from "./persons/person.ts";
export { PersonErrors } from "./persons/person-errors.ts";

export { Game } from "./games/game.ts";
export type { GameProps } from "./games/game.ts";
export { GameType, gameTypes } from "./games/game-type.ts";
export { GameErrors } from "./games/game-errors.ts";
export { SimracingResult } from "./games/simracing-result.ts";

export { Tournament } from "./tournaments/tournament.ts";
export { TournamentErrors } from "./tournaments/tournament-errors.ts";
export { TournamentPointRules } from "./tournaments/tournament-point-rules.ts";
export type { TournamentPointRulesProps } from "./tournaments/tournament-point-rules.ts";
export { PointCalculator, PointRole } from "./tournaments/point-calculator.ts";
export type { PersonPoints, PointEntry } from "./tournaments/point-calculator.ts";
