import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { closeDb, createDb, databasePath } from "./db/client.ts";
import { migrateDb } from "./db/migrate.ts";
import { seedIfEmpty } from "./db/seed.ts";

// Ikke 5000: AirPlay-mottakeren på macOS lytter der
const port = Number(process.env.PORT ?? 5080);

// Databasen settes opp ved hver oppstart: migrasjoner først, deretter demodata hvis databasen er tom
const db = createDb();
migrateDb(db);
if (seedIfEmpty(db)) console.log("Demodata lagt inn.");

const server = serve({ fetch: createApp(db).fetch, port }, () => {
  console.log(`API lytter på http://localhost:${port} (database: ${databasePath()})`);
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") console.error(`Port ${port} er opptatt. Velg en annen med PORT=<port>.`);
  else console.error(error);
  process.exit(1);
});

function shutdown(): void {
  server.close();
  closeDb(db);
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
