import { beforeEach, describe, expect, it } from "vitest";
import { createClient } from "../helpers/http.ts";
import { createTestDb } from "../helpers/test-db.ts";

describe("tournaments API", () => {
  let client: ReturnType<typeof createClient>;

  beforeEach(() => {
    client = createClient(createTestDb());
  });

  it("POST_tournaments_returnerer_201_med_guid", async () => {
    const slug = `vm-${crypto.randomUUID().replaceAll("-", "")}`;

    const response = await client.post("/api/v1/tournaments", { name: "VM 2026", slug });

    expect(response.status).toBe(201);
    expect(await response.json()).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("GET_tournament_by_slug_returnerer_turnering", async () => {
    const slug = `nm-${crypto.randomUUID().replaceAll("-", "")}`;
    const postResponse = await client.post("/api/v1/tournaments", { name: "NM 2026", slug });
    expect(postResponse.status).toBe(201);

    const response = await client.get(`/api/v1/tournaments/${slug}`);

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.name).toBe("NM 2026");
    expect(body.slug).toBe(slug);
  });

  it("GET_tournament_som_ikke_finnes_returnerer_404", async () => {
    const response = await client.get("/api/v1/tournaments/finnes-ikke");

    expect(response.status).toBe(404);
    expect((await response.json()).title).toBe("Tournament.NotFound");
  });

  it("PUT_point_rules_oppdaterer_poengregler", async () => {
    const id = await client.create("/api/v1/tournaments", {
      name: "Test",
      slug: `test-${crypto.randomUUID().replaceAll("-", "")}`,
    });

    const response = await client.put(`/api/v1/tournaments/${id}/point-rules`, {
      participation: 5,
      firstPlace: 15,
      secondPlace: 10,
      thirdPlace: 7,
      organizedWithParticipation: 3,
      organizedWithoutParticipation: 8,
      spectator: 1,
    });

    expect(response.status).toBe(204);
  });

  it("GET_games_returnerer_spillene_i_turneringen", async () => {
    const tournamentId = await client.create("/api/v1/tournaments", {
      name: "Spill-liste",
      slug: `spill-${crypto.randomUUID().replaceAll("-", "")}`,
    });
    const gameResponse = await client.post("/api/v1/games", { name: "Boccia", tournamentId });
    expect(gameResponse.status).toBe(201);
    const gameId = await gameResponse.json();

    const response = await client.get(`/api/v1/tournaments/${tournamentId}/games`);

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toHaveLength(1);
    expect(body[0].id).toBe(gameId);
    expect(body[0].name).toBe("Boccia");
    expect(body[0].isDone).toBe(false);
  });

  it("GET_games_for_turnering_som_ikke_finnes_returnerer_404", async () => {
    const response = await client.get(`/api/v1/tournaments/${crypto.randomUUID()}/games`);

    expect(response.status).toBe(404);
  });

  it("GET_scoreboard_returnerer_tom_liste_uten_spill", async () => {
    const id = await client.create("/api/v1/tournaments", {
      name: "Scoreboard Test",
      slug: `scoreboard-${crypto.randomUUID().replaceAll("-", "")}`,
    });

    const response = await client.get(`/api/v1/tournaments/${id}/scoreboard`);

    expect(response.status).toBe(200);
    expect(await response.json()).toHaveLength(0);
  });

  it("POST_tournaments_med_ugyldig_slug_returnerer_400", async () => {
    const response = await client.post("/api/v1/tournaments", { name: "Test", slug: "Ugyldig Slug!" });

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.title).toBe("RegularExpressionValidator");
    expect(body.detail).toBe("Slug kan kun inneholde små bokstaver, tall og bindestrek.");
  });

  it("PUT_point_rules_uten_felt_gir_0_og_nullverdier_lagres", async () => {
    const id = await client.create("/api/v1/tournaments", { name: "Test", slug: "test" });

    const response = await client.put(`/api/v1/tournaments/${id}/point-rules`, { participation: 9 });

    expect(response.status).toBe(204);
    const body = await (await client.get("/api/v1/tournaments/test")).json();
    expect(body.pointRules).toEqual({
      participation: 9,
      firstPlace: 0,
      secondPlace: 0,
      thirdPlace: 0,
      organizedWithParticipation: 0,
      organizedWithoutParticipation: 0,
      spectator: 0,
    });
  });
});
