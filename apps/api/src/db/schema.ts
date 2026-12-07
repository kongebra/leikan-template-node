import { index, integer, sqliteTable, text, uniqueIndex, blob } from "drizzle-orm/sqlite-core";

export const departments = sqliteTable("departments", {
  id: text("id").primaryKey(),
  name: text("name").notNull().unique(),
});

export const persons = sqliteTable("persons", {
  id: text("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  // Avdeling er valgfri, og null betyr ingen avdeling. Slettes avdelingen, nullstilles feltet.
  departmentId: text("department_id").references(() => departments.id, { onDelete: "set null" }),
  hasProfileImage: integer("has_profile_image", { mode: "boolean" }).notNull().default(false),
});

// Bilder ligger i egne tabeller så bytes ikke lastes med vanlige spørringer
export const personImages = sqliteTable("person_images", {
  personId: text("person_id")
    .primaryKey()
    .references(() => persons.id, { onDelete: "cascade" }),
  imageData: blob("image_data", { mode: "buffer" }).notNull(),
  contentType: text("content_type").notNull().default("image/webp"),
});

export const tournaments = sqliteTable("tournaments", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  // Poengreglene er flatet ut i turneringstabellen
  pointRulesParticipation: integer("point_rules_participation").notNull().default(3),
  pointRulesFirstPlace: integer("point_rules_first_place").notNull().default(3),
  pointRulesSecondPlace: integer("point_rules_second_place").notNull().default(2),
  pointRulesThirdPlace: integer("point_rules_third_place").notNull().default(1),
  pointRulesOrgWithParticipation: integer("point_rules_org_with_participation").notNull().default(1),
  pointRulesOrgWithoutParticipation: integer("point_rules_org_without_participation").notNull().default(3),
  pointRulesSpectator: integer("point_rules_spectator").notNull().default(1),
});

export const games = sqliteTable(
  "games",
  {
    id: text("id").primaryKey(),
    // Ingen fremmednøkkel mot turneringer, slik databasen i .NET-versjonen heller ikke hadde
    tournamentId: text("tournament_id").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    location: text("location"),
    isDone: integer("is_done", { mode: "boolean" }).notNull().default(false),
    gameType: text("game_type", { enum: ["Standard", "Simracing", "Bracket"] })
      .notNull()
      .default("Standard"),
    isOrganizersParticipating: integer("is_organizers_participating", { mode: "boolean" }).notNull().default(false),
    hasBanner: integer("has_banner", { mode: "boolean" }).notNull().default(false),
    // Personlistene lagres som JSON-arrayer av person-id-er
    participants: text("participants", { mode: "json" }).$type<string[]>().notNull().default([]),
    organizers: text("organizers", { mode: "json" }).$type<string[]>().notNull().default([]),
    spectators: text("spectators", { mode: "json" }).$type<string[]>().notNull().default([]),
    firstPlace: text("first_place", { mode: "json" }).$type<string[]>().notNull().default([]),
    secondPlace: text("second_place", { mode: "json" }).$type<string[]>().notNull().default([]),
    thirdPlace: text("third_place", { mode: "json" }).$type<string[]>().notNull().default([]),
  },
  (table) => [index("games_tournament_id_idx").on(table.tournamentId)],
);

export const gameBanners = sqliteTable("game_banners", {
  gameId: text("game_id")
    .primaryKey()
    .references(() => games.id, { onDelete: "cascade" }),
  imageData: blob("image_data", { mode: "buffer" }).notNull(),
  contentType: text("content_type").notNull().default("image/webp"),
});

export const simracingResults = sqliteTable(
  "simracing_results",
  {
    id: text("id").primaryKey(),
    gameId: text("game_id").notNull(),
    personId: text("person_id").notNull(),
    // Racetid i millisekunder
    raceTimeMs: integer("race_time_ms").notNull(),
  },
  // Unik per person per spill, én tid per løper. Indeksen dekker også oppslag på spill.
  (table) => [uniqueIndex("simracing_results_game_id_person_id_idx").on(table.gameId, table.personId)],
);
