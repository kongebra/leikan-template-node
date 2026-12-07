import { defineConfig } from "drizzle-kit";

// Migrasjonene genereres fra src/db/schema.ts med `npm run db:generate` og sjekkes inn i drizzle/
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
});
