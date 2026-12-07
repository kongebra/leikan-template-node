import { mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema.ts";

export type Db = BetterSQLite3Database<typeof schema> & { $client: Database.Database };

// Det som både Db og en transaksjon kan brukes til, så repository-funksjonene virker i begge
export type Executor = Pick<Db, "select" | "insert" | "update" | "delete">;

export function databasePath(): string {
  return process.env.DATABASE_PATH ?? path.resolve(import.meta.dirname, "../../data/leikan.db");
}

// Åpner databasen og oppretter mappen den ligger i. ":memory:" gir en tom database som forsvinner når tilkoblingen lukkes.
export function createDb(file: string = databasePath()): Db {
  if (file !== ":memory:") mkdirSync(path.dirname(file), { recursive: true });

  const sqlite = new Database(file);
  sqlite.pragma("journal_mode = WAL");
  // SQLite sjekker ikke fremmednøkler med mindre vi ber om det
  sqlite.pragma("foreign_keys = ON");

  return drizzle(sqlite, { schema });
}

export function closeDb(db: Db): void {
  db.$client.close();
}
