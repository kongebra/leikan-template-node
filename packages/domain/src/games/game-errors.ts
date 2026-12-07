import { AppError } from "../common/error.ts";

export const GameErrors = {
  NotFound: AppError.notFound("Game.NotFound", "Spillet finnes ikke."),
  AlreadyCompleted: AppError.conflict("Game.AlreadyCompleted", "Spillet er allerede fullført."),
  NoSimracingResults: AppError.validation(
    "Game.NoSimracingResults",
    "Ingen racetider registrert for dette spillet.",
  ),
} as const;
