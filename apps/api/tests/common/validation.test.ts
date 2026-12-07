import { describe, expect, it } from "vitest";
import { createClient } from "../helpers/http.ts";
import { createTestDb } from "../helpers/test-db.ts";

// Reglene fra FluentValidation er zod-sjekker. Første brutte regel gir feilkoden, og alle meldingene settes sammen.
describe("validering", () => {
  it("Handle_GyldigRequest_KallerHandler", async () => {
    const client = createClient(createTestDb());

    const response = await client.post("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });

    expect(response.status).toBe(201);
  });

  it("Handle_UgyldigRequest_ReturnererValidationError", async () => {
    const client = createClient(createTestDb());

    const response = await client.post("/api/v1/persons", { firstName: "", lastName: "" });

    expect(response.status).toBe(400);
    expect(response.headers.get("content-type")).toContain("application/problem+json");
    const body = await response.json();
    expect(body.title).toBe("NotEmptyValidator");
    expect(body.detail).toBe("'First Name' kan ikke være tom.; 'Last Name' kan ikke være tom.");
  });

  it("Handle_IngenRegler_KallerHandler", async () => {
    // Oppdatering av en person har ingen regler, så tomme navn slipper gjennom
    const client = createClient(createTestDb());
    const id = await client.create("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });

    const response = await client.put(`/api/v1/persons/${id}`, { firstName: "", lastName: "" });

    expect(response.status).toBe(204);
  });

  it("Handle_ManglendeFelt_ReturnererModellbindingFeil", async () => {
    const client = createClient(createTestDb());

    const response = await client.post("/api/v1/persons", {});

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.title).toBe("One or more validation errors occurred.");
    expect(body.errors).toEqual({
      FirstName: ["The FirstName field is required."],
      LastName: ["The LastName field is required."],
    });
  });

  it("Handle_FeilType_ReturnererModellbindingFeil", async () => {
    const client = createClient(createTestDb());

    const response = await client.post("/api/v1/persons", { firstName: 1, lastName: "Nordmann" });

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(Object.keys(body.errors)).toEqual(["$.firstName"]);
  });

  it("Handle_UtenJsonContentType_Returnerer415", async () => {
    const client = createClient(createTestDb());

    const response = await client.request("/api/v1/departments", { method: "POST", body: '{"name":"IT"}' });

    expect(response.status).toBe(415);
  });

  it("Handle_TomEllerUgyldigBody_Returnerer400", async () => {
    const client = createClient(createTestDb());
    const headers = { "content-type": "application/json" };

    const empty = await client.request("/api/v1/departments", { method: "POST", headers, body: "" });
    const malformed = await client.request("/api/v1/departments", { method: "POST", headers, body: "{nope" });

    expect(empty.status).toBe(400);
    expect((await empty.json()).errors).toEqual({ "": ["A non-empty request body is required."] });
    expect(malformed.status).toBe(400);
    expect(Object.keys((await malformed.json()).errors)).toEqual(["$"]);
  });
});
