import { describe, expect, it } from "vitest";
import { seedIfEmpty } from "../../src/db/seed.ts";
import { createClient } from "../helpers/http.ts";
import { createTestDb } from "../helpers/test-db.ts";

describe("demodata", () => {
  it("SeedIfEmpty_TomDatabase_LeggerInnToTurneringer", async () => {
    const db = createTestDb();

    const seeded = seedIfEmpty(db);

    expect(seeded).toBe(true);
    const client = createClient(db);
    const tournaments = (await (await client.get("/api/v1/tournaments")).json()) as { slug: string }[];
    expect(tournaments.map((tournament) => tournament.slug)).toEqual(["fredagspils-2026", "lagtur-toscana-2026"]);
    expect(await (await client.get("/api/v1/persons")).json()).toHaveLength(10);
    expect(await (await client.get("/api/v1/departments")).json()).toHaveLength(3);
  });

  it("SeedIfEmpty_DatabaseMedData_GjorIngenting", async () => {
    const db = createTestDb();
    seedIfEmpty(db);

    const seededAgain = seedIfEmpty(db);

    expect(seededAgain).toBe(false);
    const client = createClient(db);
    expect(await (await client.get("/api/v1/tournaments")).json()).toHaveLength(2);
  });

  it("SeedIfEmpty_Scoreboard_GirKjenteResultater", async () => {
    const db = createTestDb();
    seedIfEmpty(db);
    const client = createClient(db);
    const lagtur = await (await client.get("/api/v1/tournaments/lagtur-toscana-2026")).json();

    const scoreboard = (await (await client.get(`/api/v1/tournaments/${lagtur.id}/scoreboard`)).json()) as {
      firstName: string;
      totalPoints: number;
      rank: number;
    }[];

    // Kari og Magnus deler førsteplassen med 15 poeng, og Astrid er sist med 4
    expect(scoreboard.slice(0, 2).map((entry) => [entry.firstName, entry.totalPoints, entry.rank])).toEqual([
      ["Kari", 15, 1],
      ["Magnus", 15, 1],
    ]);
    expect(scoreboard.at(-1)).toMatchObject({ firstName: "Astrid", totalPoints: 4, rank: 10 });
  });

  it("SeedIfEmpty_Simracing_FordelerPlasseringerMedTies", async () => {
    const db = createTestDb();
    seedIfEmpty(db);
    const client = createClient(db);
    const lagtur = await (await client.get("/api/v1/tournaments/lagtur-toscana-2026")).json();
    const games = (await (await client.get(`/api/v1/tournaments/${lagtur.id}/games`)).json()) as {
      id: string;
      gameType: string;
    }[];
    const mugello = games.find((game) => game.gameType === "Simracing");

    const detail = await (await client.get(`/api/v1/games/${mugello?.id}`)).json();

    expect(detail.isDone).toBe(true);
    expect(detail.firstPlace).toHaveLength(1);
    expect(detail.secondPlace).toHaveLength(2);
    expect(detail.thirdPlace).toHaveLength(1);
  });
});
