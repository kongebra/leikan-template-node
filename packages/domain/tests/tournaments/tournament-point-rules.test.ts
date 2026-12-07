import { describe, expect, it } from "vitest";
import { TournamentPointRules } from "../../src/index.ts";

describe("TournamentPointRules", () => {
  it("Default_ReturnererRiktigeStandardverdier", () => {
    const rules = TournamentPointRules.default();

    expect(rules.participation).toBe(3);
    expect(rules.firstPlace).toBe(3);
    expect(rules.secondPlace).toBe(2);
    expect(rules.thirdPlace).toBe(1);
    expect(rules.organizedWithParticipation).toBe(1);
    expect(rules.organizedWithoutParticipation).toBe(3);
    expect(rules.spectator).toBe(1);
  });

  it("Custom_SetsAlleVerdier", () => {
    const rules = TournamentPointRules.custom({
      participation: 5,
      firstPlace: 5,
      secondPlace: 3,
      thirdPlace: 1,
      organizedWithParticipation: 2,
      organizedWithoutParticipation: 4,
      spectator: 0,
    });

    expect(rules.participation).toBe(5);
    expect(rules.firstPlace).toBe(5);
    expect(rules.secondPlace).toBe(3);
    expect(rules.thirdPlace).toBe(1);
    expect(rules.organizedWithParticipation).toBe(2);
    expect(rules.organizedWithoutParticipation).toBe(4);
    expect(rules.spectator).toBe(0);
  });
});
