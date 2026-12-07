import { Game, GameType, Person, SimracingResult, Tournament } from "@leikan/domain";
import { describe, expect, it } from "vitest";
import {
  findGame,
  insertGame,
  insertPerson,
  insertSimracingResult,
  insertTournament,
  listGamesByTournament,
  listSimracingResults,
} from "../../../src/db/repository.ts";
import { gameBanners } from "../../../src/db/schema.ts";
import {
  addParticipant,
  completeGame,
  completeSimracingGame,
  createGame,
  getGameById,
  registerSimracingResult,
  uploadGameBanner,
} from "../../../src/features/games/use-cases.ts";
import { createTestDb, fakeImageProcessor } from "../../helpers/test-db.ts";

describe("game commands", () => {
  it("CreateGame_LagrerSpill", () => {
    const db = createTestDb();
    const tournament = Tournament.create("NM", "nm");
    insertTournament(db, tournament);

    const result = createGame(db, { tournamentId: tournament.id, name: "Dartspill", gameType: GameType.Standard });

    expect(result.ok).toBe(true);
    expect(listGamesByTournament(db, tournament.id)).toHaveLength(1);
  });

  it("AddParticipant_LeggerTilDeltaker", () => {
    const db = createTestDb();
    const game = Game.create("Spill", crypto.randomUUID());
    insertGame(db, game);
    const person = Person.create("Ola", "Nordmann");
    insertPerson(db, person);

    const result = addParticipant(db, game.id, person.id);

    expect(result.ok).toBe(true);
    expect(findGame(db, game.id)?.participants).toContain(person.id);
  });

  it("CompleteGame_SetterIsDoneOgPlasseringer", () => {
    const db = createTestDb();
    const personA = Person.create("A", "A");
    const personB = Person.create("B", "B");
    insertPerson(db, personA);
    insertPerson(db, personB);
    const game = Game.create("Spill", crypto.randomUUID());
    insertGame(db, game);

    const result = completeGame(db, game.id, { firstPlace: [personA.id], secondPlace: [personB.id], thirdPlace: [] });

    expect(result.ok).toBe(true);
    const updated = findGame(db, game.id);
    expect(updated?.isDone).toBe(true);
    expect(updated?.firstPlace).toContain(personA.id);
  });

  it("CompleteGame_AlleredeFullfort_ReturnererKonflikt", () => {
    const db = createTestDb();
    const game = Game.create("Spill", crypto.randomUUID());
    game.complete([], [], []);
    insertGame(db, game);

    const result = completeGame(db, game.id, { firstPlace: [], secondPlace: [], thirdPlace: [] });

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe("Game.AlreadyCompleted");
  });
});

describe("game banner and queries", () => {
  it("UploadGameBanner_LagrerBannerOgSetterFlag", async () => {
    const db = createTestDb();
    const game = Game.create("Spill", crypto.randomUUID());
    insertGame(db, game);

    const result = await uploadGameBanner(db, fakeImageProcessor, game.id, Buffer.from([9]));

    expect(result.ok).toBe(true);
    expect(findGame(db, game.id)?.hasBanner).toBe(true);
    expect(db.select().from(gameBanners).get()?.imageData).toEqual(Buffer.from([4, 5, 6]));
  });

  it("GetGameById_ReturnererSpillDetaljer", () => {
    const db = createTestDb();
    const game = Game.create("Spill", crypto.randomUUID());
    insertGame(db, game);

    const result = getGameById(db, game.id);

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.name).toBe("Spill");
  });
});

describe("simracing", () => {
  it("RegisterSimracingResult_LagrerResultat", () => {
    const db = createTestDb();
    const game = Game.create("F1 Race", crypto.randomUUID(), GameType.Simracing);
    const person = Person.create("Ola", "Nordmann");
    insertGame(db, game);
    insertPerson(db, person);

    const result = registerSimracingResult(db, game.id, person.id, 93500);

    expect(result.ok).toBe(true);
    expect(listSimracingResults(db, game.id)).toHaveLength(1);
  });

  it("RegisterSimracingResult_LeggerPersonenTilSomDeltaker", () => {
    const db = createTestDb();
    const game = Game.create("F1 Race", crypto.randomUUID(), GameType.Simracing);
    const person = Person.create("Ola", "Nordmann");
    insertGame(db, game);
    insertPerson(db, person);

    registerSimracingResult(db, game.id, person.id, 93500);

    expect(findGame(db, game.id)?.participants).toContain(person.id);
  });

  it("CompleteSimracingGame_BeregnerPlasseringerFraRacetider", () => {
    const db = createTestDb();
    const game = Game.create("F1 Race", crypto.randomUUID(), GameType.Simracing);
    const [personA, personB, personC] = [Person.create("A", "A"), Person.create("B", "B"), Person.create("C", "C")] as [
      Person,
      Person,
      Person,
    ];
    insertGame(db, game);
    [personA, personB, personC].forEach((person) => insertPerson(db, person));
    insertSimracingResult(db, SimracingResult.register(game.id, personA.id, 90000));
    insertSimracingResult(db, SimracingResult.register(game.id, personB.id, 95000));
    insertSimracingResult(db, SimracingResult.register(game.id, personC.id, 92000));

    const result = completeSimracingGame(db, game.id);

    expect(result.ok).toBe(true);
    const completed = findGame(db, game.id);
    expect(completed?.isDone).toBe(true);
    expect(completed?.firstPlace).toContain(personA.id);
    expect(completed?.secondPlace).toContain(personC.id);
    expect(completed?.thirdPlace).toContain(personB.id);
  });

  it("CompleteSimracingGame_Ties_DelerPlassering", () => {
    const db = createTestDb();
    const game = Game.create("F1 Race", crypto.randomUUID(), GameType.Simracing);
    const personA = Person.create("A", "A");
    const personB = Person.create("B", "B");
    insertGame(db, game);
    insertPerson(db, personA);
    insertPerson(db, personB);
    insertSimracingResult(db, SimracingResult.register(game.id, personA.id, 90000));
    insertSimracingResult(db, SimracingResult.register(game.id, personB.id, 90000));

    const result = completeSimracingGame(db, game.id);

    expect(result.ok).toBe(true);
    const completed = findGame(db, game.id);
    expect(completed?.firstPlace).toContain(personA.id);
    expect(completed?.firstPlace).toContain(personB.id);
    expect(completed?.secondPlace).toHaveLength(0);
  });

  it("CompleteSimracingGame_UtenRacetider_ReturnererFeil", () => {
    const db = createTestDb();
    const game = Game.create("F1 Race", crypto.randomUUID(), GameType.Simracing);
    insertGame(db, game);

    const result = completeSimracingGame(db, game.id);

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe("Game.NoSimracingResults");
  });
});
