import { Hono } from "hono";
import type { ImageProcessor } from "../../common/image-processor.ts";
import { created, idParam, idSegment, noContent } from "../../common/http.ts";
import { errorProblem } from "../../common/problem-details.ts";
import { formBody, jsonBody } from "../../common/validation.ts";
import type { Db } from "../../db/client.ts";
import {
  addOrganizerSchema,
  completeGameSchema,
  createGameSchema,
  gameBannerSchema,
  personReferenceSchema,
  registerSimracingResultSchema,
  updateGameSchema,
} from "./schemas.ts";
import {
  addOrganizer,
  addParticipant,
  addSpectator,
  completeGame,
  completeSimracingGame,
  createGame,
  getGameById,
  getSimracingResults,
  registerSimracingResult,
  updateGame,
  uploadGameBanner,
} from "./use-cases.ts";

export function gameRoutes(db: Db, imageProcessor: ImageProcessor) {
  return new Hono()
    .get(idSegment, (c) => {
      const result = getGameById(db, idParam(c));
      return result.ok ? c.json(result.value) : errorProblem(c, result.error);
    })

    .post("/", jsonBody(createGameSchema), (c) => {
      const result = createGame(db, c.req.valid("json"));
      if (!result.ok) return errorProblem(c, result.error);
      return created(c, `/api/v1/games/${result.value}`, result.value);
    })

    .put(idSegment, jsonBody(updateGameSchema), (c) => {
      const result = updateGame(db, idParam(c), c.req.valid("json"));
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    .post(`${idSegment}/participants`, jsonBody(personReferenceSchema), (c) => {
      const result = addParticipant(db, idParam(c), c.req.valid("json").personId);
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    .post(`${idSegment}/organizers`, jsonBody(addOrganizerSchema), (c) => {
      const { personId, withParticipation } = c.req.valid("json");
      const result = addOrganizer(db, idParam(c), personId, withParticipation);
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    .post(`${idSegment}/spectators`, jsonBody(personReferenceSchema), (c) => {
      const result = addSpectator(db, idParam(c), c.req.valid("json").personId);
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    .post(`${idSegment}/complete`, jsonBody(completeGameSchema), (c) => {
      const result = completeGame(db, idParam(c), c.req.valid("json"));
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    // Banner-opplasting
    .put(`${idSegment}/banner`, formBody(gameBannerSchema), async (c) => {
      const { banner } = c.req.valid("form");
      const bytes = Buffer.from(await banner.arrayBuffer());
      const result = await uploadGameBanner(db, imageProcessor, idParam(c), bytes);
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    .get(`${idSegment}/simracing-results`, (c) => c.json(getSimracingResults(db, idParam(c))))

    .post(`${idSegment}/simracing-results`, jsonBody(registerSimracingResultSchema), (c) => {
      const { personId, raceTimeMs } = c.req.valid("json");
      const gameId = idParam(c);
      const result = registerSimracingResult(db, gameId, personId, raceTimeMs);
      if (!result.ok) return errorProblem(c, result.error);
      return created(c, `/api/v1/games/${gameId}/simracing-results`, result.value);
    })

    .post(`${idSegment}/simracing-results/complete`, (c) => {
      const result = completeSimracingGame(db, idParam(c));
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    });
}
