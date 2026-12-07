// Kjører én gang når serveren starter: oppretter auth-databasen og admin-brukeren.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getAuth } = await import("@/lib/auth");
    await getAuth();
  }
}
