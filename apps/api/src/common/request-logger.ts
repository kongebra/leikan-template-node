import type { MiddlewareHandler } from "hono";
import { traceIdOf } from "./problem-details.ts";

// Logger metode, sti, status og varighet for hver forespørsel. Feilsvar får med traceId fra svaret.
export function requestLogger(write: (line: string) => void = console.log): MiddlewareHandler {
  return async (c, next) => {
    const start = performance.now();
    await next();
    const duration = Math.round(performance.now() - start);
    const trace = c.res.status >= 500 ? ` traceId=${traceIdOf(c)}` : "";
    write(`${c.req.method} ${c.req.path} ${c.res.status} ${duration}ms${trace}`);
  };
}
