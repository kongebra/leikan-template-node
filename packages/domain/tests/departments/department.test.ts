import { describe, expect, it } from "vitest";
import { Department } from "../../src/index.ts";

describe("Department", () => {
  it("Create_SetsNameOgId", () => {
    const department = Department.create("Teknologi");

    expect(department.id).not.toBe("");
    expect(department.name).toBe("Teknologi");
  });

  it("Rename_EndrerNavn", () => {
    const department = Department.create("Gammelt navn");

    department.rename("Nytt navn");

    expect(department.name).toBe("Nytt navn");
  });
});
