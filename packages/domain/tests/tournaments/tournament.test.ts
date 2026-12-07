import { describe, expect, it } from "vitest";
import { Tournament, TournamentPointRules } from "../../src/index.ts";

describe("Tournament", () => {
  it("Create_SetsNavnSlugOgId", () => {
    const tournament = Tournament.create("Høst-leikan 2026", "host-leikan-2026");

    expect(tournament.id).not.toBe("");
    expect(tournament.name).toBe("Høst-leikan 2026");
    expect(tournament.slug).toBe("host-leikan-2026");
  });

  it("Create_HarStandardpoengregler", () => {
    const tournament = Tournament.create("Test", "test");

    expect(tournament.pointRules.participation).toBe(3);
    expect(tournament.pointRules.firstPlace).toBe(3);
  });

  it("UpdatePointRules_EndrerRegler", () => {
    const tournament = Tournament.create("Test", "test");
    const nyeRegler = TournamentPointRules.custom({
      participation: 5,
      firstPlace: 5,
      secondPlace: 3,
      thirdPlace: 1,
      organizedWithParticipation: 2,
      organizedWithoutParticipation: 4,
      spectator: 0,
    });

    tournament.updatePointRules(nyeRegler);

    expect(tournament.pointRules.participation).toBe(5);
  });
});
