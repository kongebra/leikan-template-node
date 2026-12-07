import { z } from "zod";
import { maxLength, notEmpty } from "../../common/validation.ts";

export const createDepartmentSchema = z.object({
  name: z
    .string()
    .check(
      notEmpty("Name", { code: "Department.NameEmpty", message: "Avdelingsnavn kan ikke være tomt." }),
      maxLength("Name", 200, {
        code: "Department.NameTooLong",
        message: "Avdelingsnavn kan ikke være lengre enn 200 tegn.",
      }),
    ),
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
