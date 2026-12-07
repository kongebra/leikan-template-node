import sharp from "sharp";
import { beforeEach, describe, expect, it } from "vitest";
import { personImages } from "../../src/db/schema.ts";
import type { Db } from "../../src/db/client.ts";
import { createClient } from "../helpers/http.ts";
import { createTestDb } from "../helpers/test-db.ts";

describe("persons API", () => {
  let db: Db;
  let client: ReturnType<typeof createClient>;

  beforeEach(() => {
    db = createTestDb();
    client = createClient(db);
  });

  it("POST_persons_returnerer_201_med_guid", async () => {
    const response = await client.post("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });

    expect(response.status).toBe(201);
    expect(await response.json()).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("GET_person_som_ikke_finnes_returnerer_404_problem_details", async () => {
    const response = await client.get(`/api/v1/persons/${crypto.randomUUID()}`);

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("application/problem+json");
    const body = await response.json();
    expect(body.title).toBe("Person.NotFound");
    expect(body.status).toBe(404);
    expect(body.detail).toBe("Personen finnes ikke.");
  });

  it("Opprett_og_hent_person_happy_path", async () => {
    const createResponse = await client.post("/api/v1/persons", {
      firstName: "Kari",
      lastName: "Nordmann",
      departmentId: null,
    });
    expect(createResponse.status).toBe(201);
    const id = await createResponse.json();

    const getResponse = await client.get(`/api/v1/persons/${id}`);
    expect(getResponse.status).toBe(200);

    const body = await getResponse.json();
    expect(body.firstName).toBe("Kari");
    expect(body.lastName).toBe("Nordmann");
    expect(body.hasProfileImage).toBe(false);
  });

  it("PUT_person_oppdaterer_navn", async () => {
    const id = await client.create("/api/v1/persons", { firstName: "Gammel", lastName: "Navn" });

    const updateResponse = await client.put(`/api/v1/persons/${id}`, {
      personId: id,
      firstName: "Nytt",
      lastName: "Navn",
    });
    expect(updateResponse.status).toBe(204);

    const body = await (await client.get(`/api/v1/persons/${id}`)).json();
    expect(body.firstName).toBe("Nytt");
  });

  it("DELETE_person_returnerer_204", async () => {
    const id = await client.create("/api/v1/persons", { firstName: "Slett", lastName: "Meg" });

    const deleteResponse = await client.delete(`/api/v1/persons/${id}`);

    expect(deleteResponse.status).toBe(204);
  });

  it("DELETE_person_som_ikke_finnes_returnerer_404", async () => {
    const response = await client.delete(`/api/v1/persons/${crypto.randomUUID()}`);

    expect(response.status).toBe(404);
  });

  it("GET_persons_returnerer_liste", async () => {
    const postResponse = await client.post("/api/v1/persons", { firstName: "Liste", lastName: "Test" });
    expect(postResponse.status).toBe(201);
    const newId = await postResponse.json();

    const response = await client.get("/api/v1/persons");

    expect(response.status).toBe(200);
    const body = (await response.json()) as { id: string }[];
    expect(body.map((person) => person.id)).toContain(newId);
  });

  it("POST_persons_gir_Location_header_til_personen", async () => {
    const response = await client.post("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });
    const id = await response.json();

    expect(response.headers.get("location")).toBe(`http://localhost/api/v1/persons/${id}`);
  });

  it("PUT_image_lagrer_webp_og_setter_hasProfileImage", async () => {
    const id = await client.create("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });
    const png = await sharp({ create: { width: 600, height: 300, channels: 3, background: "tomato" } }).png().toBuffer();
    const form = new FormData();
    form.append("image", new Blob([new Uint8Array(png)], { type: "image/png" }), "ola.png");

    const response = await client.request(`/api/v1/persons/${id}/image`, { method: "PUT", body: form });

    expect(response.status).toBe(204);
    const person = await (await client.get(`/api/v1/persons/${id}`)).json();
    expect(person.hasProfileImage).toBe(true);
    const stored = db.select().from(personImages).get();
    const metadata = await sharp(stored?.imageData).metadata();
    expect(metadata).toMatchObject({ format: "webp", width: 256, height: 256 });
  });

  it("PUT_image_uten_fil_returnerer_400", async () => {
    const id = await client.create("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });

    const response = await client.request(`/api/v1/persons/${id}/image`, { method: "PUT", body: new FormData() });

    expect(response.status).toBe(400);
    expect((await response.json()).errors).toEqual({ image: ["The image field is required."] });
  });

  it("DELETE_image_fjerner_bildet_og_nullstiller_hasProfileImage", async () => {
    const id = await client.create("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });
    const png = await sharp({ create: { width: 10, height: 10, channels: 3, background: "red" } }).png().toBuffer();
    const form = new FormData();
    form.append("image", new Blob([new Uint8Array(png)]), "ola.png");
    await client.request(`/api/v1/persons/${id}/image`, { method: "PUT", body: form });

    const response = await client.delete(`/api/v1/persons/${id}/image`);

    expect(response.status).toBe(204);
    expect((await (await client.get(`/api/v1/persons/${id}`)).json()).hasProfileImage).toBe(false);
    expect(db.select().from(personImages).all()).toHaveLength(0);
  });

  it("GET_image_returnerer_bildet_som_webp", async () => {
    const id = await client.create("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });
    const png = await sharp({ create: { width: 10, height: 10, channels: 3, background: "red" } }).png().toBuffer();
    const form = new FormData();
    form.append("image", new Blob([new Uint8Array(png)]), "ola.png");
    await client.request(`/api/v1/persons/${id}/image`, { method: "PUT", body: form });

    const response = await client.get(`/api/v1/persons/${id}/image`);

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("image/webp");
    expect(response.headers.get("cache-control")).toBe("no-cache");
    const metadata = await sharp(Buffer.from(await response.arrayBuffer())).metadata();
    expect(metadata.format).toBe("webp");
  });

  it("GET_image_uten_bilde_returnerer_404", async () => {
    const id = await client.create("/api/v1/persons", { firstName: "Ola", lastName: "Nordmann" });

    const response = await client.get(`/api/v1/persons/${id}/image`);

    expect(response.status).toBe(404);
    expect((await response.json()).title).toBe("Person.ImageNotFound");
  });

  it("GET_image_for_person_som_ikke_finnes_returnerer_404", async () => {
    const response = await client.get(`/api/v1/persons/${crypto.randomUUID()}/image`);

    expect(response.status).toBe(404);
    expect((await response.json()).title).toBe("Person.NotFound");
  });
});
