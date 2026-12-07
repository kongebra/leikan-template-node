import path from "node:path";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { closeDb, createDb, type Db } from "./client.ts";

const migrationsFolder = path.resolve(import.meta.dirname, "../../drizzle");

// Kjører alle ventende migrasjoner fra drizzle/
export function migrateDb(db: Db): void {
  migrate(db, { migrationsFolder });
}

// `npm run db:migrate`
if (import.meta.main) {
  const db = createDb();
  migrateDb(db);
  console.log("Migrasjoner fullført.");
  closeDb(db);
}
