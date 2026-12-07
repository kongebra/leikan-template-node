import { describe, expect, it } from "vitest";
import {
  Game,
  newId,
  type PersonPoints,
  PointCalculator,
  PointRole,
  TournamentPointRules,
} from "../../src/index.ts";

const rules = TournamentPointRules.default();

const total = (points: ReadonlyMap<string, PersonPoints>, personId: string): number =>
  points.get(personId)?.total ?? 0;

describe("PointCalculator", () => {
  it("Calculate_Deltaker_FarDeltakerpoeng", () => {
    const person = newId();
    const game = Game.create("Spill", newId());
    game.addParticipant(person);
    game.complete([], [], []);

    const points = PointCalculator.calculate([game], rules);

    expect(total(points, person)).toBe(3);
  });

  it("Calculate_Plassering_ErAdditivOppaaDeltakerpoeng", () => {
    const a = newId();
    const b = newId();
    const c = newId();
    const game = Game.create("Spill", newId());
    game.addParticipant(a);
    game.addParticipant(b);
    game.addParticipant(c);
    game.complete([a], [b], [c]);

    const points = PointCalculator.calculate([game], rules);

    expect(total(points, a)).toBe(3 + 3);
    expect(total(points, b)).toBe(3 + 2);
    expect(total(points, c)).toBe(3 + 1);
  });

  it("Calculate_ArrangorUtenDeltakelse_FarBareArrangorpoeng", () => {
    const person = newId();
    const game = Game.create("Spill", newId());
    game.addOrganizer(person, false);
    game.complete([], [], []);

    const points = PointCalculator.calculate([game], rules);

    expect(total(points, person)).toBe(3);
  });

  it("Calculate_ArrangorMedDeltakelse_FarArrangorOgDeltakerpoeng", () => {
    const person = newId();
    const game = Game.create("Spill", newId());
    game.addOrganizer(person, true);
    game.complete([], [], []);

    const points = PointCalculator.calculate([game], rules);

    expect(total(points, person)).toBe(1 + 3);
  });

  it("Calculate_FlaggetForArrangorDeltakelse_GjelderHeleSpillet", () => {
    const medDeltakelse = newId();
    const utenDeltakelse = newId();
    const game = Game.create("Spill", newId());
    game.addOrganizer(medDeltakelse, true);
    game.addOrganizer(utenDeltakelse, false);
    game.complete([], [], []);

    const points = PointCalculator.calculate([game], rules);

    // Flagget settes for spillet, så begge arrangørene regnes med deltakelse
    expect(total(points, medDeltakelse)).toBe(1 + 3);
    expect(total(points, utenDeltakelse)).toBe(1 + 3);
  });

  it("Calculate_ArrangorSomOgsaaErDeltaker_FarDeltakerpoengToGanger", () => {
    // Kjent forhold: personen står i både participants og organizers
    const person = newId();
    const game = Game.create("Spill", newId());
    game.addParticipant(person);
    game.addOrganizer(person, true);
    game.complete([], [], []);

    const points = PointCalculator.calculate([game], rules);

    expect(total(points, person)).toBe(3 + 1 + 3);
  });

  it("Calculate_Tilskuer_FarTilskuerpoeng", () => {
    const person = newId();
    const game = Game.create("Spill", newId());
    game.addSpectator(person);
    game.complete([], [], []);

    const points = PointCalculator.calculate([game], rules);

    expect(total(points, person)).toBe(1);
  });

  it("Calculate_DeltPlassering_GirFullePoengTilAlle", () => {
    const a = newId();
    const b = newId();
    const game = Game.create("Spill", newId());
    game.addParticipant(a);
    game.addParticipant(b);
    game.complete([a, b], [], []);

    const points = PointCalculator.calculate([game], rules);

    expect(total(points, a)).toBe(3 + 3);
    expect(total(points, b)).toBe(3 + 3);
  });

  it("Calculate_UfullfortSpill_Ignoreres", () => {
    const person = newId();
    const game = Game.create("Spill", newId());
    game.addParticipant(person);

    const points = PointCalculator.calculate([game], rules);

    expect(points.size).toBe(0);
  });

  it("Calculate_FlereSpill_SummererOgFordelerPerSpillOgRolle", () => {
    const person = newId();
    const spill1 = Game.create("Spill 1", newId());
    spill1.addParticipant(person);
    spill1.complete([person], [], []);
    const spill2 = Game.create("Spill 2", newId());
    spill2.addSpectator(person);
    spill2.complete([], [], []);

    const points = PointCalculator.calculate([spill1, spill2], rules);

    const personPoints = points.get(person);
    expect(personPoints?.total).toBe(3 + 3 + 1);
    expect(personPoints?.entries).toEqual([
      { gameId: spill1.id, role: PointRole.Participant, points: 3 },
      { gameId: spill1.id, role: PointRole.FirstPlace, points: 3 },
      { gameId: spill2.id, role: PointRole.Spectator, points: 1 },
    ]);
  });

  it("Calculate_EgendefinerteRegler_BrukesIStedetForStandard", () => {
    const person = newId();
    const custom = TournamentPointRules.custom({
      participation: 5,
      firstPlace: 4,
      secondPlace: 3,
      thirdPlace: 2,
      organizedWithParticipation: 1,
      organizedWithoutParticipation: 6,
      spectator: 7,
    });
    const game = Game.create("Spill", newId());
    game.addParticipant(person);
    game.complete([person], [], []);

    const points = PointCalculator.calculate([game], custom);

    expect(total(points, person)).toBe(5 + 4);
  });
});
