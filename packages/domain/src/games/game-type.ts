export const GameType = {
  Standard: "Standard",
  Simracing: "Simracing",
  Bracket: "Bracket", // reservert for fremtidig implementasjon
} as const;

export type GameType = (typeof GameType)[keyof typeof GameType];

// Rekkefølgen tilsvarer tallverdiene 0, 1 og 2 som API-et også godtar som input
export const gameTypes: readonly GameType[] = [GameType.Standard, GameType.Simracing, GameType.Bracket];
