import { createApp } from "../../src/app.ts";
import type { ImageProcessor } from "../../src/common/image-processor.ts";
import type { Db } from "../../src/db/client.ts";

// Response.json() er unknown i typene, men testene kjenner formen på svaret de leser
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TestResponse = Omit<Response, "json"> & { json(): Promise<any> };

// En klient mot createApp(db) uten nettverk. Forespørselsloggen er slått av for å holde testutskriften ren.
export function createClient(db: Db, imageProcessor?: ImageProcessor) {
  const app = createApp(db, { log: () => {}, imageProcessor });

  const request = (path: string, init?: RequestInit): Promise<TestResponse> => Promise.resolve(app.request(path, init));

  const send = (method: string, path: string, body?: unknown): Promise<TestResponse> =>
    request(path, {
      method,
      headers: body === undefined ? undefined : { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

  return {
    request,
    get: (path: string) => send("GET", path),
    post: (path: string, body?: unknown) => send("POST", path, body),
    put: (path: string, body?: unknown) => send("PUT", path, body),
    delete: (path: string) => send("DELETE", path),

    // Oppretter noe og gir tilbake id-en fra svaret
    async create(path: string, body: unknown): Promise<string> {
      const response = await send("POST", path, body);
      return response.json() as Promise<string>;
    },
  };
}
