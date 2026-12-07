import { AppError } from "../common/error.ts";

export const PersonErrors = {
  NotFound: AppError.notFound("Person.NotFound", "Personen finnes ikke."),
} as const;
