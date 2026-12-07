import { describe, expect, it } from "vitest";
import { findDepartment } from "../../../src/db/repository.ts";
import { createDepartment } from "../../../src/features/departments/use-cases.ts";
import { createTestDb } from "../../helpers/test-db.ts";

describe("createDepartment", () => {
  it("Handle_GyldigNavn_ReturnererNyId", () => {
    const db = createTestDb();

    const result = createDepartment(db, { name: "IT" });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value).not.toBe("");
    expect(findDepartment(db, result.value)?.name).toBe("IT");
  });

  it("Handle_TomtNavn_ReturnererFeil", () => {
    const db = createTestDb();

    const result = createDepartment(db, { name: "" });

    expect(result.ok).toBe(false);
  });
});
