import { newId } from "../common/id.ts";

// Representerer én persons racetid i et simracing-spill. Tider lagres i millisekunder.
export class SimracingResult {
  private constructor(
    readonly id: string,
    readonly gameId: string,
    readonly personId: string,
    // Racetid i millisekunder
    readonly raceTimeMs: number,
  ) {}

  // Registrerer en ny simracing-tid
  static register(gameId: string, personId: string, raceTimeMs: number): SimracingResult {
    return new SimracingResult(newId(), gameId, personId, raceTimeMs);
  }

  // Brukes når en rad leses fra databasen
  static restore(props: { id: string; gameId: string; personId: string; raceTimeMs: number }): SimracingResult {
    return new SimracingResult(props.id, props.gameId, props.personId, props.raceTimeMs);
  }
}
