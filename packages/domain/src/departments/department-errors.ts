import { AppError } from "../common/error.ts";

export const DepartmentErrors = {
  NotFound: AppError.notFound("Department.NotFound", "Avdelingen finnes ikke."),
  NameEmpty: AppError.validation("Department.NameEmpty", "Navn kan ikke være tomt."),
} as const;
