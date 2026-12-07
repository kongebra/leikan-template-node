import { Hono } from "hono";
import { created } from "../../common/http.ts";
import { errorProblem } from "../../common/problem-details.ts";
import { jsonBody } from "../../common/validation.ts";
import type { Db } from "../../db/client.ts";
import { createDepartmentSchema } from "./schemas.ts";
import { createDepartment, getDepartments } from "./use-cases.ts";

// Avdelinger - GET og POST
export function departmentRoutes(db: Db) {
  return new Hono()
    .get("/", (c) => c.json(getDepartments(db)))

    .post("/", jsonBody(createDepartmentSchema), (c) => {
      const result = createDepartment(db, c.req.valid("json"));
      if (!result.ok) return errorProblem(c, result.error);
      return created(c, "/api/v1/departments", result.value);
    });
}
