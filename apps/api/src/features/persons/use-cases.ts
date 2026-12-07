import { fail, ok, Person, PersonErrors, type Result } from "@leikan/domain";
import type { ImageProcessor } from "../../common/image-processor.ts";
import { compareText } from "../../common/sorting.ts";
import type { Db } from "../../db/client.ts";
import {
  deletePerson as removePerson,
  deletePersonImage as removePersonImage,
  findPerson,
  findPersonImage,
  insertPerson,
  listPersons,
  savePerson,
  savePersonImage,
} from "../../db/repository.ts";
import {
  toPersonDetailResponse,
  toPersonSummaryResponse,
  type PersonDetailResponse,
  type PersonSummaryResponse,
} from "./responses.ts";
import type { CreatePersonInput, UpdatePersonInput } from "./schemas.ts";

export function createPerson(db: Db, input: CreatePersonInput): Result<string> {
  const person = Person.create(input.firstName, input.lastName, input.departmentId);
  insertPerson(db, person);
  return ok(person.id);
}

export function updatePerson(db: Db, personId: string, input: UpdatePersonInput): Result {
  const person = findPerson(db, personId);
  if (!person) return fail(PersonErrors.NotFound);

  person.update(input.firstName, input.lastName);
  person.updateDepartment(input.departmentId);
  savePerson(db, person);
  return ok();
}

export function deletePerson(db: Db, personId: string): Result {
  const person = findPerson(db, personId);
  if (!person) return fail(PersonErrors.NotFound);

  removePerson(db, personId);
  return ok();
}

export async function uploadPersonImage(
  db: Db,
  imageProcessor: ImageProcessor,
  personId: string,
  image: Buffer,
): Promise<Result> {
  const person = findPerson(db, personId);
  if (!person) return fail(PersonErrors.NotFound);

  const processed = await imageProcessor.processPersonImage(image);

  // Bildet og flagget på personen skal lagres sammen eller ikke i det hele tatt
  db.transaction((tx) => {
    savePersonImage(tx, personId, processed);
    person.setProfileImage();
    savePerson(tx, person);
  });
  return ok();
}

export function getPersonImage(db: Db, personId: string): Result<{ data: Buffer; contentType: string }> {
  if (!findPerson(db, personId)) return fail(PersonErrors.NotFound);

  const image = findPersonImage(db, personId);
  if (!image) return fail(PersonErrors.ImageNotFound);
  return ok({ data: image.imageData, contentType: image.contentType });
}

export function deletePersonImage(db: Db, personId: string): Result {
  const person = findPerson(db, personId);
  if (!person) return fail(PersonErrors.NotFound);

  db.transaction((tx) => {
    removePersonImage(tx, personId);
    person.removeProfileImage();
    savePerson(tx, person);
  });
  return ok();
}

export function getPersons(db: Db): PersonSummaryResponse[] {
  return listPersons(db)
    .sort((a, b) => compareText(a.lastName, b.lastName) || compareText(a.firstName, b.firstName))
    .map(toPersonSummaryResponse);
}

export function getPersonById(db: Db, personId: string): Result<PersonDetailResponse> {
  const person = findPerson(db, personId);
  if (!person) return fail(PersonErrors.NotFound);

  return ok(toPersonDetailResponse(person));
}
