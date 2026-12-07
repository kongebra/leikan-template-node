import { getAuth } from "@/lib/auth";

// Håndterer alle better-auth API-forespørsler under /api/auth/*.
async function handler(request: Request) {
  const auth = await getAuth();
  return auth.handler(request);
}

export { handler as GET, handler as POST };
