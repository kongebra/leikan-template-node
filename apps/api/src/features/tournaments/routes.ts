import { Hono } from "hono";
import { created, idParam, idSegment, noContent } from "../../common/http.ts";
import { errorProblem } from "../../common/problem-details.ts";
import { jsonBody } from "../../common/validation.ts";
import type { Db } from "../../db/client.ts";
import { getGamesByTournament } from "../games/use-cases.ts";
import { createTournamentSchema, updateTournamentPointRulesSchema } from "./schemas.ts";
import {
  createTournament,
  getScoreboard,
  getTournamentBySlug,
  getTournaments,
  updateTournamentPointRules,
} from "./use-cases.ts";

export function tournamentRoutes(db: Db) {
  return new Hono()
    .get("/", (c) => c.json(getTournaments(db)))

    // Slug-basert oppslag - brukes av frontend for navigasjon
    .get("/:slug", (c) => {
      const result = getTournamentBySlug(db, c.req.param("slug"));
      return result.ok ? c.json(result.value) : errorProblem(c, result.error);
    })

    .post("/", jsonBody(createTournamentSchema), (c) => {
      const input = c.req.valid("json");
      const result = createTournament(db, input);
      if (!result.ok) return errorProblem(c, result.error);
      return created(c, `/api/v1/tournaments/${input.slug}`, result.value);
    })

    .put(`${idSegment}/point-rules`, jsonBody(updateTournamentPointRulesSchema), (c) => {
      const result = updateTournamentPointRules(db, idParam(c), c.req.valid("json"));
      return result.ok ? noContent(c) : errorProblem(c, result.error);
    })

    // Spillene i en turnering, brukes av turnerings- og admin-sidene for navigasjon til enkeltspill
    .get(`${idSegment}/games`, (c) => {
      const result = getGamesByTournament(db, idParam(c));
      return result.ok ? c.json(result.value) : errorProblem(c, result.error);
    })

    .get(`${idSegment}/scoreboard`, (c) => {
      const result = getScoreboard(db, idParam(c));
      return result.ok ? c.json(result.value) : errorProblem(c, result.error);
    });
}
