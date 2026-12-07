import { Game, Person, Tournament } from "@leikan/domain";
import { describe, expect, it } from "vitest";
import { findTournament, insertGame, insertPerson, insertTournament } from "../../../src/db/repository.ts";
import {
  createTournament,
  getScoreboard,
  getTournamentBySlug,
  getTournaments,
  updateTournamentPointRules,
} from "../../../src/features/tournaments/use-cases.ts";
import { createTestDb } from "../../helpers/test-db.ts";

describe("tournament commands", () => {
  it("CreateTournament_GyldigInput_LagrerTurnering", () => {
    const db = createTestDb();

    const result = createTournament(db, { name: "NM 2026", slug: "nm-2026" });

    expect(result.ok).toBe(true);
    expect(getTournaments(db)).toHaveLength(1);
  });

  it("UpdateTournamentPointRules_OppdatererRegler", () => {
    const db = createTestDb();
    const tournament = Tournament.create("NM 2026", "nm-2026");
    insertTournament(db, tournament);

    const result = updateTournamentPointRules(db, tournament.id, {
      participation: 5,
      firstPlace: 4,
      secondPlace: 3,
      thirdPlace: 2,
      organizedWithParticipation: 2,
      organizedWithoutParticipation: 4,
      spectator: 1,
    });

    expect(result.ok).toBe(true);
    expect(findTournament(db, tournament.id)?.pointRules.participation).toBe(5);
  });

  it("UpdateTournamentPointRules_NullVerdierLagres", () => {
    const db = createTestDb();
    const tournament = Tournament.create("NM 2026", "nm-2026");
    insertTournament(db, tournament);

    updateTournamentPointRules(db, tournament.id, {
      participation: 0,
      firstPlace: 0,
      secondPlace: 0,
      thirdPlace: 0,
      organizedWithParticipation: 0,
      organizedWithoutParticipation: 0,
      spectator: 0,
    });

    expect(findTournament(db, tournament.id)?.pointRules.spectator).toBe(0);
  });
});

describe("tournament queries", () => {
  it("GetTournaments_ReturnererAlleTurneringer", () => {
    const db = createTestDb();
    insertTournament(db, Tournament.create("NM 2026", "nm-2026"));

    expect(getTournaments(db)).toHaveLength(1);
  });

  it("GetTournamentBySlug_FinnerTurnering", () => {
    const db = createTestDb();
    insertTournament(db, Tournament.create("NM 2026", "nm-2026"));

    const result = getTournamentBySlug(db, "nm-2026");

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.name).toBe("NM 2026");
  });

  it("GetScoreboard_BeregnerPoengRiktig", () => {
    const db = createTestDb();
    const tournament = Tournament.create("NM", "nm");
    insertTournament(db, tournament);
    const ola = Person.create("Ola", "Nordmann");
    const kari = Person.create("Kari", "Traa");
    insertPerson(db, ola);
    insertPerson(db, kari);
    // Ola 1. plass, Kari 2. plass - begge deltakere
    const game = Game.create("Spill 1", tournament.id);
    game.addParticipant(ola.id);
    game.addParticipant(kari.id);
    game.complete([ola.id], [kari.id], []);
    insertGame(db, game);

    const result = getScoreboard(db, tournament.id);

    // Ola: participation(3) + firstPlace(3) = 6, Kari: participation(3) + secondPlace(2) = 5
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const olaEntry = result.value.find((entry) => entry.personId === ola.id);
    const kariEntry = result.value.find((entry) => entry.personId === kari.id);
    expect(olaEntry?.totalPoints).toBe(6);
    expect(kariEntry?.totalPoints).toBe(5);
    expect(olaEntry?.rank).toBe(1);
    expect(kariEntry?.rank).toBe(2);
  });

  it("GetScoreboard_SlettetPerson_GirIkkeHullIPlasseringene", () => {
    const db = createTestDb();
    const tournament = Tournament.create("NM", "nm");
    insertTournament(db, tournament);
    const ola = Person.create("Ola", "Nordmann");
    const kari = Person.create("Kari", "Traa");
    const slettet = crypto.randomUUID(); // finnes ikke i persons, som etter en sletting
    insertPerson(db, ola);
    insertPerson(db, kari);
    // Den slettede personen vinner, Ola blir nummer to og Kari nummer tre
    const game = Game.create("Spill 1", tournament.id);
    game.addParticipant(slettet);
    game.addParticipant(ola.id);
    game.addParticipant(kari.id);
    game.complete([slettet], [ola.id], [kari.id]);
    insertGame(db, game);

    const result = getScoreboard(db, tournament.id);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value).toHaveLength(2);
    expect(result.value.find((entry) => entry.personId === ola.id)?.rank).toBe(1);
    expect(result.value.find((entry) => entry.personId === kari.id)?.rank).toBe(2);
  });

  it("GetScoreboard_LikPoengsum_DelerPlasseringOgNesteHopperNedover", () => {
    const db = createTestDb();
    const tournament = Tournament.create("NM", "nm");
    insertTournament(db, tournament);
    const [a, b, c] = [Person.create("A", "A"), Person.create("B", "B"), Person.create("C", "C")] as [Person, Person, Person];
    [a, b, c].forEach((person) => insertPerson(db, person));
    const game = Game.create("Spill", tournament.id);
    [a, b, c].forEach((person) => game.addParticipant(person.id));
    game.complete([a.id, b.id], [], []);
    insertGame(db, game);

    const result = getScoreboard(db, tournament.id);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.map((entry) => entry.rank)).toEqual([1, 1, 3]);
  });
});
