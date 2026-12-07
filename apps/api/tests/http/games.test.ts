import { beforeEach, describe, expect, it } from "vitest";
import { createClient } from "../helpers/http.ts";
import { createTestDb } from "../helpers/test-db.ts";

describe("games API", () => {
  let client: ReturnType<typeof createClient>;

  beforeEach(() => {
    client = createClient(createTestDb());
  });

  // Hjelper - oppretter turnering og returnerer id
  const opprettTurnering = () =>
    client.create("/api/v1/tournaments", { name: "Test", slug: `t-${crypto.randomUUID().replaceAll("-", "")}` });

  // Hjelper - oppretter person og returnerer id
  const opprettPerson = (fornavn: string, etternavn: string) =>
    client.create("/api/v1/persons", { firstName: fornavn, lastName: etternavn });

  it("POST_games_returnerer_201_med_guid", async () => {
    const tournamentId = await opprettTurnering();

    const response = await client.post("/api/v1/games", {
      tournamentId,
      name: "Testspill",
      gameType: 0, // Standard
    });

    expect(response.status).toBe(201);
    expect(await response.json()).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("GET_game_som_ikke_finnes_returnerer_404", async () => {
    const response = await client.get(`/api/v1/games/${crypto.randomUUID()}`);
    expect(response.status).toBe(404);

    const body = await response.json();
    expect(body.title).toBe("Game.NotFound");
  });

  it("POST_participants_og_complete_game_happy_path", async () => {
    const tournamentId = await opprettTurnering();
    const personId1 = await opprettPerson("Per", "Testesen");
    const personId2 = await opprettPerson("Pål", "Testesen");
    const personId3 = await opprettPerson("Espen", "Testesen");

    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Finalespill", gameType: 0 });

    // Legg til deltakere
    for (const personId of [personId1, personId2, personId3]) {
      const response = await client.post(`/api/v1/games/${gameId}/participants`, { gameId, personId });
      expect(response.status).toBe(204);
    }

    // Fullfør spill
    const completeResponse = await client.post(`/api/v1/games/${gameId}/complete`, {
      gameId,
      firstPlace: [personId1],
      secondPlace: [personId2],
      thirdPlace: [personId3],
    });
    expect(completeResponse.status).toBe(204);

    // Verifiser at spillet er done
    const body = await (await client.get(`/api/v1/games/${gameId}`)).json();
    expect(body.isDone).toBe(true);
  });

  it("POST_simracing_results_og_complete_beregner_plasseringer", async () => {
    const tournamentId = await opprettTurnering();
    const p1 = await opprettPerson("Rask", "Raser");
    const p2 = await opprettPerson("Midt", "Raser");
    const p3 = await opprettPerson("Treg", "Raser");

    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Simracing 1", gameType: 1 }); // Simracing

    // Registrer racetider (lavest er best)
    await client.post(`/api/v1/games/${gameId}/simracing-results`, { gameId, personId: p1, raceTimeMs: 90000 });
    await client.post(`/api/v1/games/${gameId}/simracing-results`, { gameId, personId: p2, raceTimeMs: 95000 });
    await client.post(`/api/v1/games/${gameId}/simracing-results`, { gameId, personId: p3, raceTimeMs: 100000 });

    // Fullfør automatisk
    const completeResponse = await client.post(`/api/v1/games/${gameId}/simracing-results/complete`);
    expect(completeResponse.status).toBe(204);

    // Verifiser at spillet er done
    const body = await (await client.get(`/api/v1/games/${gameId}`)).json();
    expect(body.isDone).toBe(true);

    // Verifiser plasseringer
    expect(body.firstPlace).toContain(p1);
  });

  it("GET_simracing_results_returnerer_sortert_liste", async () => {
    const tournamentId = await opprettTurnering();
    const p1 = await opprettPerson("Rask2", "Raser");
    const p2 = await opprettPerson("Treg2", "Raser");

    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Simracing 2", gameType: 1 });

    await client.post(`/api/v1/games/${gameId}/simracing-results`, { gameId, personId: p2, raceTimeMs: 100000 });
    await client.post(`/api/v1/games/${gameId}/simracing-results`, { gameId, personId: p1, raceTimeMs: 90000 });

    const response = await client.get(`/api/v1/games/${gameId}/simracing-results`);
    expect(response.status).toBe(200);

    const body = (await response.json()) as { raceTimeMs: number }[];
    const times = body.map((result) => result.raceTimeMs);
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });

  it("POST_games_godtar_speltype_som_navn_og_serialiserer_den_som_navn", async () => {
    const tournamentId = await opprettTurnering();

    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Sim", gameType: "simracing" });
    const body = await (await client.get(`/api/v1/games/${gameId}`)).json();

    expect(body.gameType).toBe("Simracing");
  });

  it("POST_games_uten_speltype_gir_Standard", async () => {
    const tournamentId = await opprettTurnering();

    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Boccia" });
    const body = await (await client.get(`/api/v1/games/${gameId}`)).json();

    expect(body.gameType).toBe("Standard");
  });

  it("POST_games_med_ukjent_speltype_returnerer_400", async () => {
    const tournamentId = await opprettTurnering();

    const response = await client.post("/api/v1/games", { tournamentId, name: "Boccia", gameType: "Bogus" });

    expect(response.status).toBe(400);
    expect(Object.keys((await response.json()).errors)).toEqual(["$.gameType"]);
  });

  it("POST_games_uten_turnering_returnerer_400_med_feilkode", async () => {
    const response = await client.post("/api/v1/games", { name: "Boccia" });

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.title).toBe("NotEmptyValidator");
    expect(body.detail).toBe("'Tournament Id' kan ikke være tom.");
  });

  it("POST_complete_to_ganger_returnerer_409", async () => {
    const tournamentId = await opprettTurnering();
    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Spill" });
    const places = { firstPlace: [], secondPlace: [], thirdPlace: [] };
    await client.post(`/api/v1/games/${gameId}/complete`, places);

    const response = await client.post(`/api/v1/games/${gameId}/complete`, places);

    expect(response.status).toBe(409);
    expect((await response.json()).title).toBe("Game.AlreadyCompleted");
  });

  it("POST_simracing_complete_uten_tider_returnerer_400", async () => {
    const tournamentId = await opprettTurnering();
    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Sim", gameType: 1 });

    const response = await client.post(`/api/v1/games/${gameId}/simracing-results/complete`);

    expect(response.status).toBe(400);
    expect((await response.json()).title).toBe("Game.NoSimracingResults");
  });

  it("POST_simracing_results_gir_Location_til_listen", async () => {
    const tournamentId = await opprettTurnering();
    const personId = await opprettPerson("Rask", "Raser");
    const gameId = await client.create("/api/v1/games", { tournamentId, name: "Sim", gameType: 1 });

    const response = await client.post(`/api/v1/games/${gameId}/simracing-results`, { personId, raceTimeMs: 90000 });

    expect(response.status).toBe(201);
    expect(response.headers.get("location")).toBe(`http://localhost/api/v1/games/${gameId}/simracing-results`);
  });
});
