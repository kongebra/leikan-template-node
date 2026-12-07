import { ErrorType, type AppError } from "@leikan/domain";
import type { Context } from "hono";

// Svarene følger RFC 7807 (application/problem+json), på samme måte som ASP.NET gjorde

const typeUrls: Record<number, string> = {
  400: "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  401: "https://tools.ietf.org/html/rfc9110#section-15.5.2",
  403: "https://tools.ietf.org/html/rfc9110#section-15.5.4",
  404: "https://tools.ietf.org/html/rfc9110#section-15.5.5",
  405: "https://tools.ietf.org/html/rfc9110#section-15.5.6",
  409: "https://tools.ietf.org/html/rfc9110#section-15.5.10",
  410: "https://tools.ietf.org/html/rfc9110#section-15.5.11",
  415: "https://tools.ietf.org/html/rfc9110#section-15.5.16",
  422: "https://tools.ietf.org/html/rfc9110#section-15.5.21",
  429: "https://tools.ietf.org/html/rfc9110#section-15.5.30",
  500: "https://tools.ietf.org/html/rfc9110#section-15.6.1",
  503: "https://tools.ietf.org/html/rfc9110#section-15.6.4",
};

const reasonPhrases: Record<number, string> = {
  404: "Not Found",
  405: "Method Not Allowed",
  415: "Unsupported Media Type",
};

export function errorTypeToStatus(type: ErrorType): number {
  switch (type) {
    case ErrorType.Validation:
      return 400;
    case ErrorType.Unauthorized:
      return 401;
    case ErrorType.Forbidden:
      return 403;
    case ErrorType.NotFound:
      return 404;
    case ErrorType.MethodNotAllowed:
      return 405;
    case ErrorType.Conflict:
      return 409;
    case ErrorType.Gone:
      return 410;
    case ErrorType.UnprocessableEntity:
      return 422;
    case ErrorType.TooManyRequests:
      return 429;
    case ErrorType.ServiceUnavailable:
      return 503;
    default:
      return 500;
  }
}

// Én id per forespørsel, så en feil i svaret kan kobles til loggen
const traceIds = new WeakMap<Request, string>();

export function traceIdOf(c: Context): string {
  let traceId = traceIds.get(c.req.raw);
  if (!traceId) {
    const hex = crypto.randomUUID().replaceAll("-", "");
    traceId = `00-${hex}-${hex.slice(0, 16)}-00`;
    traceIds.set(c.req.raw, traceId);
  }
  return traceId;
}

interface ProblemOptions {
  status: number;
  title: string;
  detail?: string;
  errors?: Record<string, string[]>;
}

export function problem(
  c: Context,
  { status, title, detail, errors }: ProblemOptions,
  contentType = "application/problem+json; charset=utf-8",
): Response {
  const body = {
    type: typeUrls[status] ?? "about:blank",
    title,
    status,
    ...(detail !== undefined && { detail }),
    ...(errors !== undefined && { errors }),
    traceId: traceIdOf(c),
  };
  return new Response(JSON.stringify(body), { status, headers: { "content-type": contentType } });
}

// Et forventet use-case-svar: feilkoden blir title og beskrivelsen blir detail
export function errorProblem(c: Context, error: AppError): Response {
  return problem(c, {
    status: errorTypeToStatus(error.type),
    title: error.code,
    detail: error.description,
  });
}

// Standard-svar for statuskoder uten eget innhold, som 404, 405 og 415. De har ikke charset, slik ASP.NET svarte.
export function statusProblem(c: Context, status: number): Response {
  return problem(c, { status, title: reasonPhrases[status] ?? "Error" }, "application/problem+json");
}

// Svar for forespørsler som ikke lar seg lese, slik ASP.NET svarte med ValidationProblemDetails
export function bindingProblem(c: Context, errors: Record<string, string[]>): Response {
  return problem(c, { status: 400, title: "One or more validation errors occurred.", errors });
}

export function unexpectedProblem(c: Context, error: unknown): Response {
  const detail = error instanceof Error ? error.message : String(error);
  return problem(c, {
    status: 500,
    title: "An error occurred while processing your request.",
    detail,
  });
}
