import { Hono } from "hono";
import type { ImageProcessor } from "../../common/image-processor.ts";
import { created, idParam, idSegment, noContent } from "../../common/http.ts";
import { errorProblem } from "../../common/problem-details.ts";
import { formBody, jsonBody } from "../../common/validation.ts";
import type { Db } from "../../db/client.ts";
import { createPersonSchema, personImageSchema, updatePersonSchema } from "./schemas.ts";
import {
  createPerson,
  deletePerson,
  deletePersonImage,
  getPersonById,
  getPersonImage,
  getPersons,
  updatePerson,
  uploadPersonImage,
} from "./use-cases.ts";

// Personer - CRUD og bildebehandling
export function personRoutes(db: Db, imageProcessor: ImageProcessor) {
  return new Hono()
    .get("/", (c) => c.json(getPersons(db)))

    .get(idSegment, (c) => {
      const result = getPersonById(db, idParam(c));
      return result.ok ? c.json(result.value) : errorProblem(c, result.error);
    })

    .post("/", jsonBody(createPersonSchema), (c) => {
      const result = createPerson(db, c.req.valid("json"));
      if (!result.ok) return errorProblem(c, result.error);
      return created(c, `/api/v1/persons/${result.value}`, result.value);
    })

    .put(idSegment, jsonBody(updatePersonSchema), (c) => {
      const result = updatePerson(db, idParam(c), c.req.valid("json"));
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    .delete(idSegment, (c) => {
      const result = deletePerson(db, idParam(c));
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    // no-cache gjør at et nytt bilde vises med en gang, selv om adressen er den samme
    .get(`${idSegment}/image`, (c) => {
      const result = getPersonImage(db, idParam(c));
      if (!result.ok) return errorProblem(c, result.error);
      return c.body(new Uint8Array(result.value.data), 200, {
        "Content-Type": result.value.contentType,
        "Cache-Control": "no-cache",
      });
    })

    // Laster opp profilbilde for en person
    .put(`${idSegment}/image`, formBody(personImageSchema), async (c) => {
      const { image } = c.req.valid("form");
      const bytes = Buffer.from(await image.arrayBuffer());
      const result = await uploadPersonImage(db, imageProcessor, idParam(c), bytes);
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    .delete(`${idSegment}/image`, (c) => {
      const result = deletePersonImage(db, idParam(c));
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    });
}
