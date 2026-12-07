import { createDb, type Db } from "../../src/db/client.ts";
import { migrateDb } from "../../src/db/migrate.ts";
import type { ImageProcessor } from "../../src/common/image-processor.ts";

// En tom database i minnet med migrasjonene kjørt, slik testene får et eget skjema hver
export function createTestDb(): Db {
  const db = createDb(":memory:");
  migrateDb(db);
  return db;
}

// Erstatter sharp i tester som ikke handler om bildebehandling
export const fakeImageProcessor: ImageProcessor = {
  processPersonImage: () => Promise.resolve(Buffer.from([1, 2, 3])),
  processGameBanner: () => Promise.resolve(Buffer.from([4, 5, 6])),
};
