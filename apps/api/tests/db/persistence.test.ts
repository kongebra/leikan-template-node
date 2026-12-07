import { Game, Tournament } from "@leikan/domain";
import { describe, expect, it } from "vitest";
import { findGame, findTournament, insertGame, insertTournament } from "../../src/db/repository.ts";
import { createTestDb } from "../helpers/test-db.ts";

// Disse testene kjører mot SQLite i minnet med migrasjonene fra drizzle/ - de trenger ikke Docker
describe("persistering", () => {
  it("Game_MedDeltakere_KanLagresOgHentes", () => {
    const db = createTestDb();
    const alice = crypto.randomUUID();
    const bob = crypto.randomUUID();
    const game = Game.create("Kubb", crypto.randomUUID());
    game.addParticipant(alice);
    game.addParticipant(bob);

    insertGame(db, game);
    const lagretGame = findGame(db, game.id);

    expect(lagretGame).toBeDefined();
    expect(lagretGame?.participants).toHaveLength(2);
    expect(lagretGame?.participants).toContain(alice);
    expect(lagretGame?.participants).toContain(bob);
  });

  it("Game_Complete_LagrerPlasseringer", () => {
    const db = createTestDb();
    const alice = crypto.randomUUID();
    const bob = crypto.randomUUID();
    const charlie = crypto.randomUUID();
    const game = Game.create("Dart", crypto.randomUUID());
    game.complete([alice], [bob], [charlie]);

    insertGame(db, game);
    const lagretGame = findGame(db, game.id);

    expect(lagretGame?.isDone).toBe(true);
    expect(lagretGame?.firstPlace).toEqual([alice]);
    expect(lagretGame?.secondPlace).toEqual([bob]);
    expect(lagretGame?.thirdPlace).toEqual([charlie]);
  });

  it("Tournament_MedPointRules_KanLagresOgHentes", () => {
    const db = createTestDb();
    const tournament = Tournament.create("Høst-leikan", "host-leikan");

    insertTournament(db, tournament);
    const lagretTournament = findTournament(db, tournament.id);

    expect(lagretTournament?.pointRules.participation).toBe(3);
    expect(lagretTournament?.pointRules.firstPlace).toBe(3);
  });

  it("Game_AlleFelter_Roundtripper", () => {
    const db = createTestDb();
    const game = Game.create("Simracing", crypto.randomUUID(), "Simracing");
    game.updateDescription("Beskrivelse");
    game.updateLocation("Stua");
    game.addOrganizer(crypto.randomUUID(), true);
    game.addSpectator(crypto.randomUUID());
    game.setBanner();

    insertGame(db, game);
    const lagretGame = findGame(db, game.id);

    expect(lagretGame?.description).toBe("Beskrivelse");
    expect(lagretGame?.location).toBe("Stua");
    expect(lagretGame?.gameType).toBe("Simracing");
    expect(lagretGame?.isOrganizersParticipating).toBe(true);
    expect(lagretGame?.hasBanner).toBe(true);
    expect(lagretGame?.organizers).toEqual(game.organizers);
    expect(lagretGame?.spectators).toEqual(game.spectators);
  });
});
