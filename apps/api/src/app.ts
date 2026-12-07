import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { jsonCharset } from "./common/json-charset.ts";
import { requestLogger } from "./common/request-logger.ts";
import { sharpImageProcessor, type ImageProcessor } from "./common/image-processor.ts";
import { statusProblem, traceIdOf, unexpectedProblem } from "./common/problem-details.ts";
import type { Db } from "./db/client.ts";
import { departmentRoutes } from "./features/departments/routes.ts";
import { gameRoutes } from "./features/games/routes.ts";
import { personRoutes } from "./features/persons/routes.ts";
import { tournamentRoutes } from "./features/tournaments/routes.ts";

export interface AppOptions {
  imageProcessor?: ImageProcessor;
  // Hvor forespørselsloggen skrives. Standard er stdout.
  log?: (line: string) => void;
}

// Bygger hele API-et rundt en database. Testene bruker denne med en database i minnet.
export function createApp(db: Db, options: AppOptions = {}) {
  const imageProcessor = options.imageProcessor ?? sharpImageProcessor;

  const app = new Hono();

  app.use(requestLogger(options.log));
  app.use(jsonCharset);

  app.get("/health", (c) => c.text("Healthy"));

  app.route("/api/v1/departments", departmentRoutes(db));
  app.route("/api/v1/persons", personRoutes(db, imageProcessor));
  app.route("/api/v1/games", gameRoutes(db, imageProcessor));
  app.route("/api/v1/tournaments", tournamentRoutes(db));

  // Finnes stien, men ikke med denne metoden, er svaret 405 og ikke 404
  app.notFound((c) => {
    const allowedElsewhere = ["GET", "POST", "PUT", "DELETE"].some(
      (method) => method !== c.req.method && matchesRoute(app, method, c.req.path),
    );
    return statusProblem(c, allowedElsewhere ? 405 : 404);
  });

  app.onError((error, c) => {
    if (error instanceof HTTPException) return error.getResponse();

    console.error(`Uventet feil, traceId=${traceIdOf(c)}`, error);
    return unexpectedProblem(c, error);
  });

  return app;
}

// Middleware (som loggeren) er registrert for alle metoder, så bare rutene med egen metode teller med
function matchesRoute(app: Hono, method: string, path: string): boolean {
  const [matches] = app.router.match(method, path);
  return matches.some(([[, route]]) => (route as { method: string }).method !== "ALL");
}
