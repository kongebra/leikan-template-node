import { describe, expect, it } from "vitest";
import { newId, Person } from "../../src/index.ts";

describe("Person", () => {
  it("Create_SetsNavnOgId", () => {
    const person = Person.create("Ola", "Nordmann");

    expect(person.id).not.toBe("");
    expect(person.firstName).toBe("Ola");
    expect(person.lastName).toBe("Nordmann");
    expect(person.departmentId).toBeNull();
    expect(person.hasProfileImage).toBe(false);
  });

  it("Create_MedAvdeling_SetsDepartmentId", () => {
    const departmentId = newId();

    const person = Person.create("Kari", "Nordmann", departmentId);

    expect(person.departmentId).toBe(departmentId);
  });

  it("SetProfileImage_SetsHasProfileImageTilTrue", () => {
    const person = Person.create("Ola", "Nordmann");

    person.setProfileImage();

    expect(person.hasProfileImage).toBe(true);
  });

  it("RemoveProfileImage_SetsHasProfileImageTilFalse", () => {
    const person = Person.create("Ola", "Nordmann");
    person.setProfileImage();

    person.removeProfileImage();

    expect(person.hasProfileImage).toBe(false);
  });

  it("UpdateDepartment_EndrerAvdeling", () => {
    const person = Person.create("Ola", "Nordmann");
    const nyAvdeling = newId();

    person.updateDepartment(nyAvdeling);

    expect(person.departmentId).toBe(nyAvdeling);
  });
});
