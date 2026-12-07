import type { MiddlewareHandler } from "hono";

// ASP.NET svarte med application/json; charset=utf-8, så vi gjør det samme
export const jsonCharset: MiddlewareHandler = async (c, next) => {
  await next();
  const contentType = c.res.headers.get("content-type");
  if (contentType === "application/json") c.res.headers.set("content-type", "application/json; charset=utf-8");
};
