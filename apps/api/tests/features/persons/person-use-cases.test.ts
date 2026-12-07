import { Person } from "@leikan/domain";
import { describe, expect, it } from "vitest";
import { findPerson, insertPerson, listPersons } from "../../../src/db/repository.ts";
import { personImages } from "../../../src/db/schema.ts";
import {
  createPerson,
  deletePerson,
  deletePersonImage,
  getPersonById,
  getPersons,
  updatePerson,
  uploadPersonImage,
} from "../../../src/features/persons/use-cases.ts";
import { createTestDb, fakeImageProcessor } from "../../helpers/test-db.ts";

describe("person commands", () => {
  it("CreatePerson_GyldigInput_LagrerPerson", () => {
    const db = createTestDb();

    const result = createPerson(db, { firstName: "Ola", lastName: "Nordmann", departmentId: null });

    expect(result.ok).toBe(true);
    expect(listPersons(db)).toHaveLength(1);
  });

  it("UpdatePerson_EksisterendePerson_OppdatererNavn", () => {
    const db = createTestDb();
    const person = Person.create("Ola", "Nordmann");
    insertPerson(db, person);

    const result = updatePerson(db, person.id, { firstName: "Kari", lastName: "Nordmann", departmentId: null });

    expect(result.ok).toBe(true);
    expect(findPerson(db, person.id)?.firstName).toBe("Kari");
  });

  it("DeletePerson_EksisterendePerson_FjernerPerson", () => {
    const db = createTestDb();
    const person = Person.create("Ola", "Nordmann");
    insertPerson(db, person);

    const result = deletePerson(db, person.id);

    expect(result.ok).toBe(true);
    expect(listPersons(db)).toHaveLength(0);
  });

  it("DeletePerson_IkkeEksisterende_ReturnererFeil", () => {
    const db = createTestDb();

    const result = deletePerson(db, crypto.randomUUID());

    expect(result.ok).toBe(false);
  });
});

describe("person images", () => {
  it("UploadPersonImage_LagrerBildeOgSetterFlag", async () => {
    const db = createTestDb();
    const person = Person.create("Ola", "Nordmann");
    insertPerson(db, person);

    const result = await uploadPersonImage(db, fakeImageProcessor, person.id, Buffer.from([9, 8, 7]));

    expect(result.ok).toBe(true);
    expect(findPerson(db, person.id)?.hasProfileImage).toBe(true);
    const image = db.select().from(personImages).get();
    expect(image?.personId).toBe(person.id);
    expect(image?.imageData).toEqual(Buffer.from([1, 2, 3]));
  });

  it("DeletePersonImage_FjernerBildeOgClearerFlag", async () => {
    const db = createTestDb();
    const person = Person.create("Ola", "Nordmann");
    insertPerson(db, person);
    await uploadPersonImage(db, fakeImageProcessor, person.id, Buffer.from([1]));

    const result = deletePersonImage(db, person.id);

    expect(result.ok).toBe(true);
    expect(findPerson(db, person.id)?.hasProfileImage).toBe(false);
    expect(db.select().from(personImages).all()).toHaveLength(0);
  });
});

describe("person queries", () => {
  it("GetPersons_ReturnererAllePersoner", () => {
    const db = createTestDb();
    insertPerson(db, Person.create("Ola", "Nordmann"));
    insertPerson(db, Person.create("Kari", "Traa"));

    const persons = getPersons(db);

    expect(persons).toHaveLength(2);
  });

  it("GetPersons_SortererPaaEtternavnOgSaaFornavn", () => {
    const db = createTestDb();
    insertPerson(db, Person.create("Ola", "Øvrebø"));
    insertPerson(db, Person.create("Per", "Aune"));
    insertPerson(db, Person.create("Anne", "Aune"));

    const persons = getPersons(db);

    expect(persons.map((person) => person.firstName)).toEqual(["Anne", "Per", "Ola"]);
  });

  it("GetPersonById_EksisterendePerson_ReturnererDetaljer", () => {
    const db = createTestDb();
    const person = Person.create("Ola", "Nordmann");
    insertPerson(db, person);

    const result = getPersonById(db, person.id);

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.firstName).toBe("Ola");
  });

  it("GetPersonById_IkkeEksisterende_ReturnererFeil", () => {
    const db = createTestDb();

    const result = getPersonById(db, crypto.randomUUID());

    expect(result.ok).toBe(false);
  });
});
