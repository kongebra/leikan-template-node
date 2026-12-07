import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";
import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Kun for lokal utvikling: lar `npm run dev` fungere uten oppsett.
// Utenfor utvikling kreves BETTER_AUTH_SECRET, ellers stopper oppstarten.
const DEV_ONLY_AUTH_SECRET = "dev-only-secret-do-not-use-in-production-0000";

// Admin-brukeren som opprettes ved første oppstart. Offentlig registrering er slått av.
const SEED_ADMIN = {
  email: "admin@leikan.local",
  password: "Password1!",
  name: "Admin",
};

function resolveSecret(): string {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "development") return DEV_ONLY_AUTH_SECRET;
  throw new Error("BETTER_AUTH_SECRET må settes utenfor utviklingsmodus.");
}

function openDatabase() {
  // Stien er kjøretidsstyrt, så Turbopack skal ikke prøve å spore filen
  const path = resolve(
    /*turbopackIgnore: true*/ process.env.AUTH_DATABASE_PATH ?? "data/auth.db"
  );
  mkdirSync(dirname(path), { recursive: true });
  const db = new Database(path);
  db.pragma("journal_mode = WAL");
  db.pragma("busy_timeout = 5000");
  return db;
}

function createAuth() {
  return betterAuth({
    secret: resolveSecret(),
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    database: openDatabase(),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
    },
  });
}

type Auth = ReturnType<typeof createAuth>;

// Oppretter better-auth-tabellene hvis de mangler. Trygt å kjøre flere ganger.
async function migrate(auth: Auth) {
  const { runMigrations } = await getMigrations(auth.options);
  await runMigrations();
}

// Oppretter admin-brukeren hvis den ikke finnes fra før.
// Går rett mot adapteret, siden sign-up-endepunktet er slått av.
async function seedAdmin(auth: Auth) {
  const ctx = await auth.$context;
  const existing = await ctx.internalAdapter.findUserByEmail(SEED_ADMIN.email);
  if (existing) return;

  try {
    const hash = await ctx.password.hash(SEED_ADMIN.password);
    const user = await ctx.internalAdapter.createUser({
      email: SEED_ADMIN.email,
      name: SEED_ADMIN.name,
      emailVerified: true,
    }, { method: "email-password" });
    await ctx.internalAdapter.linkAccount({
      userId: user.id,
      providerId: "credential",
      accountId: user.id,
      password: hash,
    });
  } catch (error) {
    // En annen prosess kan ha rukket å opprette brukeren samtidig
    if (!(await ctx.internalAdapter.findUserByEmail(SEED_ADMIN.email))) {
      throw error;
    }
  }
}

// Initialiseres én gang per prosess (og overlever hot reload i dev).
// Lazy, slik at `next build` ikke åpner databasen eller krever hemmeligheten.
const globalForAuth = globalThis as typeof globalThis & {
  __leikanAuth?: Promise<Auth>;
};

export function getAuth(): Promise<Auth> {
  globalForAuth.__leikanAuth ??= (async () => {
    const auth = createAuth();
    await migrate(auth);
    await seedAdmin(auth);
    return auth;
  })().catch((error) => {
    // Ikke cache en mislykket initialisering
    globalForAuth.__leikanAuth = undefined;
    throw error;
  });
  return globalForAuth.__leikanAuth;
}
