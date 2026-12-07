import { z } from "zod";
import { int32OrZero, matches, maxLength, notEmpty } from "../../common/validation.ts";

export const createTournamentSchema = z.object({
  name: z.string().check(notEmpty("Name"), maxLength("Name", 500)),
  slug: z.string().check(
    notEmpty("Slug"),
    maxLength("Slug", 200),
    matches(/^[a-z0-9-]+$/, {
      code: "RegularExpressionValidator",
      message: "Slug kan kun inneholde små bokstaver, tall og bindestrek.",
    }),
  ),
});

export const updateTournamentPointRulesSchema = z.object({
  participation: int32OrZero,
  firstPlace: int32OrZero,
  secondPlace: int32OrZero,
  thirdPlace: int32OrZero,
  organizedWithParticipation: int32OrZero,
  organizedWithoutParticipation: int32OrZero,
  spectator: int32OrZero,
});

export type CreateTournamentInput = z.infer<typeof createTournamentSchema>;
export type UpdateTournamentPointRulesInput = z.infer<typeof updateTournamentPointRulesSchema>;
