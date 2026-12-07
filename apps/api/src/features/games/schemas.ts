import { GameType, gameTypes } from "@leikan/domain";
import { z } from "zod";
import {
  booleanOrFalse,
  guid,
  guidOrEmpty,
  int64OrZero,
  maxLength,
  notEmpty,
  notEmptyGuid,
  optionalText,
} from "../../common/validation.ts";

// Speltypen kan sendes som navn ("Simracing", uavhengig av store og små bokstaver) eller som tall (0, 1, 2).
// Utelatt speltype blir Standard.
const gameTypeSchema = z
  .unknown()
  .transform((value, ctx): GameType => {
  const byName = typeof value === "string" ? gameTypes.find((type) => type.toLowerCase() === value.toLowerCase()) : undefined;
  const byNumber = typeof value === "number" ? gameTypes[value] : undefined;
  const gameType = byName ?? byNumber;
  if (gameType) return gameType;

  ctx.issues.push({ code: "custom", message: "Ukjent speltype.", input: value });
  return z.NEVER;
  })
  .default(GameType.Standard);

export const createGameSchema = z.object({
  name: z.string().check(notEmpty("Name"), maxLength("Name", 500)),
  tournamentId: guidOrEmpty.check(notEmptyGuid("Tournament Id")),
  gameType: gameTypeSchema,
});

export const updateGameSchema = z.object({
  name: z.string(),
  description: optionalText,
});

export const personReferenceSchema = z.object({ personId: guidOrEmpty });

export const addOrganizerSchema = z.object({
  personId: guidOrEmpty,
  withParticipation: booleanOrFalse,
});

export const completeGameSchema = z.object({
  firstPlace: z.array(guid),
  secondPlace: z.array(guid),
  thirdPlace: z.array(guid),
});

export const registerSimracingResultSchema = z.object({
  personId: guidOrEmpty,
  raceTimeMs: int64OrZero,
});

export const gameBannerSchema = z.object({ banner: z.file() });

export type CreateGameInput = z.infer<typeof createGameSchema>;
export type UpdateGameInput = z.infer<typeof updateGameSchema>;
export type CompleteGameInput = z.infer<typeof completeGameSchema>;
