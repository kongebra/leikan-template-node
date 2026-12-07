import { describe, expect, it, vi } from "vitest";
import { createClient } from "../helpers/http.ts";
import { createTestDb } from "../helpers/test-db.ts";

// Svar fra selve rammeverket: helse, ukjente stier og feil
describe("app", () => {
  const client = createClient(createTestDb());

  it("GET_health_returnerer_200", async () => {
    const response = await client.get("/health");

    expect(response.status).toBe(200);
    expect(await response.text()).toBe("Healthy");
  });

  it("GET_ukjent_sti_returnerer_404_problem_details", async () => {
    const response = await client.get("/api/v1/finnes-ikke");

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toBe("application/problem+json");
    expect(await response.json()).toMatchObject({
      type: "https://tools.ietf.org/html/rfc9110#section-15.5.5",
      title: "Not Found",
      status: 404,
    });
  });

  it("GET_id_som_ikke_er_guid_returnerer_404", async () => {
    const response = await client.get("/api/v1/persons/ikke-en-guid");

    expect(response.status).toBe(404);
  });

  it("DELETE_departments_returnerer_405_fordi_stien_finnes", async () => {
    const response = await client.delete("/api/v1/departments");

    expect(response.status).toBe(405);
    expect((await response.json()).title).toBe("Method Not Allowed");
  });

  it("Uventet_feil_returnerer_500_problem_details", async () => {
    // Feilen logges til stderr, og det trenger vi ikke se i testutskriften
    vi.spyOn(console, "error").mockImplementation(() => {});
    await client.post("/api/v1/departments", { name: "Salg" });

    // Navnet er unikt i databasen, og dette sjekkes ikke i koden
    const response = await client.post("/api/v1/departments", { name: "Salg" });

    expect(response.status).toBe(500);
    expect(response.headers.get("content-type")).toContain("application/problem+json");
    const body = await response.json();
    expect(body.status).toBe(500);
    expect(body.detail).toContain("UNIQUE");
  });

  it("Svar_har_JSON_med_charset", async () => {
    const response = await client.get("/api/v1/departments");

    expect(response.headers.get("content-type")).toBe("application/json; charset=utf-8");
  });
});
