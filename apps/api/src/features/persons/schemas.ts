import { z } from "zod";
import { maxLength, notEmpty, optionalGuid } from "../../common/validation.ts";

export const createPersonSchema = z.object({
  firstName: z.string().check(notEmpty("First Name"), maxLength("First Name", 200)),
  lastName: z.string().check(notEmpty("Last Name"), maxLength("Last Name", 200)),
  departmentId: optionalGuid,
});

// Oppdatering har ingen regler, bare at feltene finnes
export const updatePersonSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  departmentId: optionalGuid,
});

export const personImageSchema = z.object({ image: z.file() });

export type CreatePersonInput = z.infer<typeof createPersonSchema>;
export type UpdatePersonInput = z.infer<typeof updatePersonSchema>;
