// API-basis-URL - hentes fra miljøvariabel eller faller tilbake til localhost
export const API_BASE = process.env.API_BASE_URL ?? "http://localhost:5080";

// Kaller API-et og kaster en feil med detail/title fra problem-details-svaret når kallet feiler
export async function apiFetch(
  path: string,
  init?: RequestInit
): Promise<Response> {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (res.ok) return res;

  let message = `API-kallet feilet (${res.status})`;
  try {
    const problem = (await res.json()) as { detail?: string; title?: string };
    message = problem.detail ?? problem.title ?? message;
  } catch {
    // Svaret var ikke JSON - behold standardmeldingen
  }
  throw new Error(message);
}
