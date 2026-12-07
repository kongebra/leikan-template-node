import { AppError } from "../common/error.ts";

export const TournamentErrors = {
  NotFound: AppError.notFound("Tournament.NotFound", "Turneringen finnes ikke."),
  SlugTaken: AppError.conflict("Tournament.SlugTaken", "Slug er allerede i bruk."),
} as const;
