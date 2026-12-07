import type { Department, Game, Person, SimracingResult, Tournament } from "@leikan/domain";
import { eq, inArray, sql } from "drizzle-orm";
import type { Executor } from "./client.ts";
import {
  departmentFromRow,
  departmentToRow,
  gameFromRow,
  gameToRow,
  personFromRow,
  personToRow,
  simracingResultFromRow,
  simracingResultToRow,
  tournamentFromRow,
  tournamentToRow,
} from "./mappers.ts";
import { departments, gameBanners, games, personImages, persons, simracingResults, tournaments } from "./schema.ts";

// Henter og lagrer domeneobjekter, og er det eneste stedet use-casene møter tabellene.
// Lister kommer i innsettingsrekkefølge (rowid), og use-casene sorterer dem der svaret krever det.

const insertionOrder = sql`rowid`;

export function findDepartment(db: Executor, id: string): Department | undefined {
  const row = db.select().from(departments).where(eq(departments.id, id)).get();
  return row && departmentFromRow(row);
}

export function insertDepartment(db: Executor, department: Department): void {
  db.insert(departments).values(departmentToRow(department)).run();
}

export function listDepartments(db: Executor): Department[] {
  return db.select().from(departments).orderBy(insertionOrder).all().map(departmentFromRow);
}

export function findPerson(db: Executor, id: string): Person | undefined {
  const row = db.select().from(persons).where(eq(persons.id, id)).get();
  return row && personFromRow(row);
}

export function insertPerson(db: Executor, person: Person): void {
  db.insert(persons).values(personToRow(person)).run();
}

export function savePerson(db: Executor, person: Person): void {
  db.update(persons).set(personToRow(person)).where(eq(persons.id, person.id)).run();
}

export function deletePerson(db: Executor, id: string): void {
  db.delete(persons).where(eq(persons.id, id)).run();
}

export function listPersonsByIds(db: Executor, ids: string[]): Person[] {
  if (ids.length === 0) return [];
  return db.select().from(persons).where(inArray(persons.id, ids)).orderBy(insertionOrder).all().map(personFromRow);
}

export function listPersons(db: Executor): Person[] {
  return db.select().from(persons).orderBy(insertionOrder).all().map(personFromRow);
}

export function findTournament(db: Executor, id: string): Tournament | undefined {
  const row = db.select().from(tournaments).where(eq(tournaments.id, id)).get();
  return row && tournamentFromRow(row);
}

export function findTournamentBySlug(db: Executor, slug: string): Tournament | undefined {
  const row = db.select().from(tournaments).where(eq(tournaments.slug, slug)).get();
  return row && tournamentFromRow(row);
}

export function insertTournament(db: Executor, tournament: Tournament): void {
  db.insert(tournaments).values(tournamentToRow(tournament)).run();
}

export function saveTournament(db: Executor, tournament: Tournament): void {
  db.update(tournaments).set(tournamentToRow(tournament)).where(eq(tournaments.id, tournament.id)).run();
}

export function listTournaments(db: Executor): Tournament[] {
  return db.select().from(tournaments).orderBy(insertionOrder).all().map(tournamentFromRow);
}

export function findGame(db: Executor, id: string): Game | undefined {
  const row = db.select().from(games).where(eq(games.id, id)).get();
  return row && gameFromRow(row);
}

export function insertGame(db: Executor, game: Game): void {
  db.insert(games).values(gameToRow(game)).run();
}

export function saveGame(db: Executor, game: Game): void {
  db.update(games).set(gameToRow(game)).where(eq(games.id, game.id)).run();
}

export function listGamesByTournament(db: Executor, tournamentId: string): Game[] {
  return db.select().from(games).where(eq(games.tournamentId, tournamentId)).orderBy(insertionOrder).all().map(gameFromRow);
}

export function insertSimracingResult(db: Executor, result: SimracingResult): void {
  db.insert(simracingResults).values(simracingResultToRow(result)).run();
}

export function listSimracingResults(db: Executor, gameId: string): SimracingResult[] {
  return db
    .select()
    .from(simracingResults)
    .where(eq(simracingResults.gameId, gameId))
    .orderBy(insertionOrder)
    .all()
    .map(simracingResultFromRow);
}

// Bildene er ikke domeneobjekter, så de lagres som rene bytes
export function savePersonImage(db: Executor, personId: string, imageData: Buffer): void {
  db.insert(personImages)
    .values({ personId, imageData, contentType: "image/webp" })
    .onConflictDoUpdate({ target: personImages.personId, set: { imageData } })
    .run();
}

export function findPersonImage(db: Executor, personId: string): { imageData: Buffer; contentType: string } | undefined {
  return db
    .select({ imageData: personImages.imageData, contentType: personImages.contentType })
    .from(personImages)
    .where(eq(personImages.personId, personId))
    .get();
}

export function deletePersonImage(db: Executor, personId: string): void {
  db.delete(personImages).where(eq(personImages.personId, personId)).run();
}

export function saveGameBanner(db: Executor, gameId: string, imageData: Buffer): void {
  db.insert(gameBanners)
    .values({ gameId, imageData, contentType: "image/webp" })
    .onConflictDoUpdate({ target: gameBanners.gameId, set: { imageData } })
    .run();
}
