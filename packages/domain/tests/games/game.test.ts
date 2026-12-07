import { describe, expect, it } from "vitest";
import { Game, GameType, newId } from "../../src/index.ts";

describe("Game", () => {
  it("Create_SetsNavnTournamentIdOgStandardverdier", () => {
    const tournamentId = newId();

    const game = Game.create("Kubb", tournamentId);

    expect(game.id).not.toBe("");
    expect(game.name).toBe("Kubb");
    expect(game.tournamentId).toBe(tournamentId);
    expect(game.gameType).toBe(GameType.Standard);
    expect(game.isDone).toBe(false);
    expect(game.isOrganizersParticipating).toBe(false);
    expect(game.hasBanner).toBe(false);
  });

  it("Create_MedGameType_SetsGameType", () => {
    const game = Game.create("Simracing", newId(), GameType.Simracing);

    expect(game.gameType).toBe(GameType.Simracing);
  });

  it("AddParticipant_LeggTilPerson", () => {
    const game = Game.create("Kubb", newId());
    const personId = newId();

    game.addParticipant(personId);

    expect(game.participants).toEqual([personId]);
  });

  it("AddParticipant_DuplikatIgnoreres", () => {
    const game = Game.create("Kubb", newId());
    const personId = newId();

    game.addParticipant(personId);
    game.addParticipant(personId);

    expect(game.participants).toHaveLength(1);
  });

  it("AddOrganizer_LeggTilArrangør", () => {
    const game = Game.create("Kubb", newId());
    const personId = newId();

    game.addOrganizer(personId, false);

    expect(game.organizers).toEqual([personId]);
    expect(game.isOrganizersParticipating).toBe(false);
  });

  it("AddOrganizer_MedDeltakelse_SetsIsOrganizersParticipating", () => {
    const game = Game.create("Kubb", newId());

    game.addOrganizer(newId(), true);

    expect(game.isOrganizersParticipating).toBe(true);
  });

  it("AddSpectator_LeggTilTilskuer", () => {
    const game = Game.create("Kubb", newId());
    const personId = newId();

    game.addSpectator(personId);

    expect(game.spectators).toEqual([personId]);
  });

  it("Complete_SetsIsDoneOgPlasseringer", () => {
    const game = Game.create("Kubb", newId());
    const alice = newId();
    const bob = newId();
    const charlie = newId();

    game.complete([alice], [bob], [charlie]);

    expect(game.isDone).toBe(true);
    expect(game.firstPlace).toEqual([alice]);
    expect(game.secondPlace).toEqual([bob]);
    expect(game.thirdPlace).toEqual([charlie]);
  });

  it("Complete_SupportsTies", () => {
    const game = Game.create("Kubb", newId());
    const alice = newId();
    const bob = newId();

    game.complete([alice, bob], [], []);

    expect(game.firstPlace).toHaveLength(2);
    expect(game.firstPlace).toContain(alice);
    expect(game.firstPlace).toContain(bob);
  });

  it("SetBanner_SetsHasBannerTilTrue", () => {
    const game = Game.create("Kubb", newId());

    game.setBanner();

    expect(game.hasBanner).toBe(true);
  });
});
