import { beforeEach, describe, expect, it } from "vitest";
import { createClient } from "../helpers/http.ts";
import { createTestDb } from "../helpers/test-db.ts";

describe("departments API", () => {
  let client: ReturnType<typeof createClient>;

  beforeEach(() => {
    client = createClient(createTestDb());
  });

  it("GET_departments_returnerer_200_med_array", async () => {
    const response = await client.get("/api/v1/departments");

    expect(response.status).toBe(200);
    expect(Array.isArray(await response.json())).toBe(true);
  });

  it("POST_departments_returnerer_201_med_guid", async () => {
    const response = await client.post("/api/v1/departments", { name: "IT-avdelingen" });

    expect(response.status).toBe(201);
    const id = await response.json();
    expect(id).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("POST_departments_med_tomt_navn_returnerer_400", async () => {
    const response = await client.post("/api/v1/departments", { name: "" });

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.title).toBe("Department.NameEmpty");
    expect(body.status).toBe(400);
  });

  it("Opprett_og_hent_department_happy_path", async () => {
    const postResponse = await client.post("/api/v1/departments", { name: "Salg" });
    expect(postResponse.status).toBe(201);

    const response = await client.get("/api/v1/departments");
    const body = (await response.json()) as { name: string }[];
    expect(body.map((department) => department.name)).toContain("Salg");
  });

  it("POST_departments_for_lang_navn_returnerer_400_med_egen_feilkode", async () => {
    const response = await client.post("/api/v1/departments", { name: "x".repeat(201) });

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.title).toBe("Department.NameTooLong");
    expect(body.detail).toBe("Avdelingsnavn kan ikke være lengre enn 200 tegn.");
  });

  it("GET_departments_er_sortert_paa_navn", async () => {
    await client.post("/api/v1/departments", { name: "Salg" });
    await client.post("/api/v1/departments", { name: "Økonomi" });
    await client.post("/api/v1/departments", { name: "Drift" });

    const body = (await (await client.get("/api/v1/departments")).json()) as { name: string }[];

    expect(body.map((department) => department.name)).toEqual(["Drift", "Salg", "Økonomi"]);
  });
});
