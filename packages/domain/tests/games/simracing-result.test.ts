import { describe, expect, it } from "vitest";
import { newId, SimracingResult } from "../../src/index.ts";

describe("SimracingResult", () => {
  it("Register_SetsAlleVerdier", () => {
    const gameId = newId();
    const personId = newId();

    const result = SimracingResult.register(gameId, personId, 92_543);

    expect(result.id).not.toBe("");
    expect(result.gameId).toBe(gameId);
    expect(result.personId).toBe(personId);
    expect(result.raceTimeMs).toBe(92_543);
  });
});
