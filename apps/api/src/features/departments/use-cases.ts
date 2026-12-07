import { Department, DepartmentErrors, fail, ok, type Result } from "@leikan/domain";
import { compareText } from "../../common/sorting.ts";
import type { Db } from "../../db/client.ts";
import { insertDepartment, listDepartments } from "../../db/repository.ts";
import { toDepartmentResponse, type DepartmentResponse } from "./responses.ts";
import type { CreateDepartmentInput } from "./schemas.ts";

export function createDepartment(db: Db, input: CreateDepartmentInput): Result<string> {
  if (input.name.trim() === "") return fail(DepartmentErrors.NameEmpty);

  const department = Department.create(input.name);
  insertDepartment(db, department);
  return ok(department.id);
}

export function getDepartments(db: Db): DepartmentResponse[] {
  return listDepartments(db)
    .sort((a, b) => compareText(a.name, b.name))
    .map(toDepartmentResponse);
}
