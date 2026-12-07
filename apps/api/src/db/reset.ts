import { rmSync } from "node:fs";
import { closeDb, createDb, databasePath } from "./client.ts";
import { migrateDb } from "./migrate.ts";
import { seedIfEmpty } from "./seed.ts";

// `npm run db:reset`: sletter databasefilen og bygger den opp igjen med migrasjoner og demodata
const file = databasePath();
for (const suffix of ["", "-wal", "-shm", "-journal"]) rmSync(`${file}${suffix}`, { force: true });

const db = createDb(file);
migrateDb(db);
console.log("Migrasjoner fullført.");
console.log(seedIfEmpty(db) ? "Demodata lagt inn." : "Databasen har allerede data, hopper over seeding.");
closeDb(db);
