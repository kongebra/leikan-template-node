import { zValidator } from "@hono/zod-validator";
import { AppError } from "@leikan/domain";
import type { Context } from "hono";
import { z } from "zod";
import { bindingProblem, errorProblem, statusProblem } from "./problem-details.ts";

// Validering skjer i to steg, slik den gjorde i .NET-versjonen:
//
// 1. Selve forespørselen må kunne leses som riktig type. Mangler et obligatorisk felt, eller har et felt feil type,
//    svarer API-et 400 med en `errors`-liste (som ASP.NET sin modellbinding).
// 2. Reglene fra FluentValidation (tomme og for lange verdier osv.). Første regel som brytes gir feilkoden,
//    og alle meldingene settes sammen til `detail`. Reglene er zod-sjekker som bærer feilkoden i `params.code`.

export const EMPTY_GUID = "00000000-0000-0000-0000-000000000000";

// Gyldig UUID/GUID med bindestreker. Brukes både i zod og som regex i rutene.
export const GUID_PATTERN = "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}";

const guidRegex = new RegExp(`^${GUID_PATTERN}$`);

// Id-er normaliseres til små bokstaver, som .NET gjorde
export const guid = z
  .string()
  .regex(guidRegex)
  .transform((value) => value.toLowerCase());

// Mangler feltet, blir det en tom GUID, slik en verdi som ikke er nullable fungerte i .NET
export const guidOrEmpty = guid.default(EMPTY_GUID);

export const optionalGuid = guid.nullish().transform((value) => value ?? null);

export const optionalText = z
  .string()
  .nullish()
  .transform((value) => value ?? null);

const int32 = z.number().int().min(-2_147_483_648).max(2_147_483_647);

// Mangler et tall, blir det 0, slik en verdi som ikke er nullable fungerte i .NET
export const int32OrZero = int32.default(0);
export const int64OrZero = z.number().int().default(0);

export const booleanOrFalse = z.boolean().default(false);

// ---- Regler (FluentValidation) ----

interface RuleOptions {
  code?: string;
  message?: string;
}

// `label` er navnet FluentValidation viser i standardmeldingene, for eksempel "First Name"
export const notEmpty = (label: string, options: RuleOptions = {}) =>
  z.refine<string>((value) => value.trim() !== "", {
    error: options.message ?? `'${label}' kan ikke være tom.`,
    params: { code: options.code ?? "NotEmptyValidator" },
  });

// En GUID som er alle nuller regnes som tom
export const notEmptyGuid = (label: string) =>
  z.refine<string>((value) => value !== EMPTY_GUID, {
    error: `'${label}' kan ikke være tom.`,
    params: { code: "NotEmptyValidator" },
  });

export const maxLength = (label: string, max: number, options: RuleOptions = {}) =>
  z.refine<string>((value) => value.length <= max, {
    error: (issue) =>
      options.message ??
      `'${label}' skal være mindre enn eller lik ${max} tegn. Du tastet inn ${String(issue.input).length} tegn.`,
    params: { code: options.code ?? "MaximumLengthValidator" },
  });

export const matches = (pattern: RegExp, options: Required<RuleOptions>) =>
  z.refine<string>((value) => pattern.test(value), {
    error: options.message,
    params: { code: options.code },
  });

// ---- Svar ved ugyldige forespørsler ----

type Issue = z.core.$ZodIssue;

const ruleCode = (issue: Issue): string | undefined =>
  issue.code === "custom" && typeof issue.params?.code === "string" ? issue.params.code : undefined;

const pascalCase = (name: string): string => name.charAt(0).toUpperCase() + name.slice(1);

function valueAt(data: unknown, path: readonly PropertyKey[]): unknown {
  let current = data;
  for (const key of path) {
    if (current === null || typeof current !== "object") return undefined;
    current = (current as Record<PropertyKey, unknown>)[key];
  }
  return current;
}

// Stien til feltet slik .NET skrev den i feilmeldingene, for eksempel $.firstPlace[1]
function jsonPath(path: readonly PropertyKey[]): string {
  return path.reduce<string>((result, key) => (typeof key === "number" ? `${result}[${key}]` : `${result}.${String(key)}`), "$");
}

function addError(errors: Record<string, string[]>, key: string, message: string): void {
  (errors[key] ??= []).push(message);
}

// Typer som ikke kan være null i .NET, slik at manglende eller null-verdi gir "påkrevd"
const requiredKinds = new Set(["string", "array", "object", "file"]);

function bindingErrors(issues: Issue[], data: unknown, target: string): Record<string, string[]> {
  const errors: Record<string, string[]> = {};
  for (const issue of issues) {
    if (ruleCode(issue)) continue;

    if (issue.path.length === 0) {
      if (data === null || data === undefined) addError(errors, "", "A non-empty request body is required.");
      else addError(errors, "$", "The JSON value could not be converted to the expected type.");
      continue;
    }

    const missing = valueAt(data, issue.path) == null;
    const expected = issue.code === "invalid_type" ? issue.expected : undefined;
    if (missing && expected !== undefined && requiredKinds.has(expected)) {
      const field = issue.path.join(".");
      const key = target === "json" ? pascalCase(field) : field;
      addError(errors, key, `The ${key} field is required.`);
    } else {
      const path = jsonPath(issue.path);
      addError(errors, path, `The JSON value could not be converted to the expected type. Path: ${path}`);
    }
  }
  return errors;
}

// Brukes som tredje argument til zValidator
const invalidRequest = (
  result: { success: boolean; target: string; data: unknown; error?: z.core.$ZodError },
  c: Context,
): Response | undefined => {
  if (result.success || !result.error) return undefined;
  const issues = result.error.issues;

  const errors = bindingErrors(issues, result.data, result.target);
  if (Object.keys(errors).length > 0) return bindingProblem(c, errors);

  // Alt kunne leses, så det er reglene som er brutt
  const [first] = issues;
  return errorProblem(
    c,
    AppError.validation((first && ruleCode(first)) ?? "Validation.Failed", issues.map((issue) => issue.message).join("; ")),
  );
};

// ---- Middleware for forespørselsbody ----

const jsonContentType = /^application\/([\w.-]+\+)?json$/i;
const formContentType = /^(multipart\/form-data|application\/x-www-form-urlencoded)$/i;

const mediaType = (c: Context): string => (c.req.header("content-type") ?? "").split(";")[0]?.trim() ?? "";

async function checkJson(c: Context): Promise<Response | undefined> {
  if (!jsonContentType.test(mediaType(c))) return statusProblem(c, 415);

  const text = await c.req.text();
  let parsed: unknown;
  try {
    parsed = text.trim() === "" ? null : JSON.parse(text);
  } catch {
    return bindingProblem(c, { $: ["The request body contains malformed JSON."] });
  }
  if (parsed === null) return bindingProblem(c, { "": ["A non-empty request body is required."] });
  return undefined;
}

// Leser JSON-bodyen og validerer den mot schemaet. Verdien hentes med c.req.valid("json").
export function jsonBody<T extends z.ZodType>(schema: T) {
  const validate = zValidator("json", schema, invalidRequest);
  const guarded: typeof validate = async (c, next) => {
    const early = await checkJson(c);
    if (early) return early;
    return validate(c, next);
  };
  return guarded;
}

// Leser et skjema (multipart) og validerer det mot schemaet. Verdien hentes med c.req.valid("form").
export function formBody<T extends z.ZodType>(schema: T) {
  const validate = zValidator("form", schema, invalidRequest);
  const guarded: typeof validate = async (c, next) => {
    const type = mediaType(c);
    if (type !== "" && !formContentType.test(type)) return statusProblem(c, 415);
    return validate(c, next);
  };
  return guarded;
}
