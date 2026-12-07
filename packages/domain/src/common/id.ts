// Alle id-er er UUID-strenger
export function newId(): string {
  return crypto.randomUUID();
}
