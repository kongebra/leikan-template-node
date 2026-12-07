import type { Person } from "@leikan/domain";

export interface PersonSummaryResponse {
  id: string;
  firstName: string;
  lastName: string;
  departmentId: string | null;
  hasProfileImage: boolean;
}

export type PersonDetailResponse = PersonSummaryResponse;

export const toPersonSummaryResponse = (person: Person): PersonSummaryResponse => ({
  id: person.id,
  firstName: person.firstName,
  lastName: person.lastName,
  departmentId: person.departmentId,
  hasProfileImage: person.hasProfileImage,
});

export const toPersonDetailResponse: (person: Person) => PersonDetailResponse = toPersonSummaryResponse;
