import type { Context } from "hono";
import { GUID_PATTERN } from "./validation.ts";

// Rutesegment som bare treffer en GUID. Andre verdier gir 404, slik ASP.NET sin {id:guid} gjorde.
export const idSegment = `:id{${GUID_PATTERN}}`;

export const idParam = (c: Context): string => c.req.param("id")?.toLowerCase() ?? "";

// 201 med id-en som JSON-streng og en Location-header med full URL
export function created(c: Context, path: string, id: string): Response {
  return c.json(id, 201, { Location: new URL(path, c.req.url).toString() });
}

export function noContent(c: Context): Response {
  return c.body(null, 204);
}
