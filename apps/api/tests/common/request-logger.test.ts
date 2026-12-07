import { Hono } from "hono";
import { describe, expect, it } from "vitest";
import { requestLogger } from "../../src/common/request-logger.ts";

describe("requestLogger", () => {
  it("Handle_VellykketForespoersel_LoggerMetodeStiStatusOgVarighet", async () => {
    const lines: string[] = [];
    const app = new Hono().use(requestLogger((line) => lines.push(line))).get("/ping", (c) => c.text("pong"));

    await app.request("/ping");

    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(/^GET \/ping 200 \d+ms$/);
  });

  it("Handle_FeilendeForespoersel_LoggerFeilstatusMedTraceId", async () => {
    const lines: string[] = [];
    const app = new Hono()
      .use(requestLogger((line) => lines.push(line)))
      .get("/feil", () => {
        throw new Error("noe gikk galt");
      })
      .onError((_error, c) => c.text("feil", 500));

    await app.request("/feil");

    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(/^GET \/feil 500 \d+ms traceId=00-[0-9a-f]{32}-[0-9a-f]{16}-00$/);
  });
});
