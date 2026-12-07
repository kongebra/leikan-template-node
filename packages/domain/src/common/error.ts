// Feiltypene speiler HTTP-statuskodene API-et svarer med, se apps/api/src/common/problem-details.ts
export const ErrorType = {
  Validation: "Validation", // 400
  Unauthorized: "Unauthorized", // 401
  Forbidden: "Forbidden", // 403
  NotFound: "NotFound", // 404
  MethodNotAllowed: "MethodNotAllowed", // 405
  Conflict: "Conflict", // 409
  Gone: "Gone", // 410
  UnprocessableEntity: "UnprocessableEntity", // 422
  TooManyRequests: "TooManyRequests", // 429
  Unexpected: "Unexpected", // 500
  ServiceUnavailable: "ServiceUnavailable", // 503
} as const;

export type ErrorType = (typeof ErrorType)[keyof typeof ErrorType];

// Heter AppError og ikke Error, så den ikke skygger for den innebygde Error-klassen
export interface AppError {
  readonly code: string;
  readonly type: ErrorType;
  readonly description: string;
}

const create =
  (type: ErrorType) =>
  (code: string, description: string): AppError => ({ code, type, description });

export const AppError = {
  notFound: create(ErrorType.NotFound),
  validation: create(ErrorType.Validation),
  conflict: create(ErrorType.Conflict),
  forbidden: create(ErrorType.Forbidden),
  unauthorized: create(ErrorType.Unauthorized),
  unexpected: create(ErrorType.Unexpected),
};
