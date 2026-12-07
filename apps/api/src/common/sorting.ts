// Norsk sortering, så Æ, Ø og Å havner sist og store og små bokstaver blandes
const collator = new Intl.Collator("nb");

export const compareText = (a: string, b: string): number => collator.compare(a, b);
