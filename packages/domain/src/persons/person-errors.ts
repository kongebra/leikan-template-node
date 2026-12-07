import { AppError } from "../common/error.ts";

export const PersonErrors = {
  NotFound: AppError.notFound("Person.NotFound", "Personen finnes ikke."),
  ImageNotFound: AppError.notFound("Person.ImageNotFound", "Personen har ikke profilbilde."),
} as const;
