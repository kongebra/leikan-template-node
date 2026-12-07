import type { Game } from "../games/game.ts";
import type { TournamentPointRules } from "./tournament-point-rules.ts";

// Hvilken rolle eller plassering et poeng kommer fra
export const PointRole = {
  Participant: "Participant",
  Organizer: "Organizer",
  Spectator: "Spectator",
  FirstPlace: "FirstPlace",
  SecondPlace: "SecondPlace",
  ThirdPlace: "ThirdPlace",
} as const;

export type PointRole = (typeof PointRole)[keyof typeof PointRole];

// Ett poengbidrag: hvilket spill, hvilken rolle og hvor mange poeng
export interface PointEntry {
  readonly gameId: string;
  readonly role: PointRole;
  readonly points: number;
}

// Samlet poengsum for en person med fordeling per spill og rolle
export interface PersonPoints {
  readonly personId: string;
  readonly total: number;
  readonly entries: readonly PointEntry[];
}

// Ren poengberegning: tar ferdige spill og poengregler, gir poeng per person.
// Mapet beholder rekkefølgen personene først fikk poeng i, og scoreboardet er avhengig av den for å bryte likhet.
function calculate(
  games: Iterable<Game>,
  rules: TournamentPointRules,
): ReadonlyMap<string, PersonPoints> {
  const entries = new Map<string, PointEntry[]>();

  const add = (personId: string, gameId: string, role: PointRole, points: number): void => {
    let list = entries.get(personId);
    if (!list) {
      list = [];
      entries.set(personId, list);
    }
    list.push({ gameId, role, points });
  };

  for (const game of games) {
    if (!game.isDone) continue;

    // Deltakere får deltakerpoeng
    for (const personId of game.participants) add(personId, game.id, PointRole.Participant, rules.participation);

    // Arrangører - deltakelse avhenger av isOrganizersParticipating, som gjelder hele spillet.
    // Står en person både som deltaker og som arrangør med deltakelse, får hun deltakerpoeng to ganger.
    for (const personId of game.organizers) {
      if (game.isOrganizersParticipating) {
        add(personId, game.id, PointRole.Organizer, rules.organizedWithParticipation);
        add(personId, game.id, PointRole.Participant, rules.participation);
      } else {
        add(personId, game.id, PointRole.Organizer, rules.organizedWithoutParticipation);
      }
    }

    // Tilskuere
    for (const personId of game.spectators) add(personId, game.id, PointRole.Spectator, rules.spectator);

    // Plasseringer er additive oppå deltakerpoeng, og delt plassering gir fulle poeng til alle
    for (const personId of game.firstPlace) add(personId, game.id, PointRole.FirstPlace, rules.firstPlace);
    for (const personId of game.secondPlace) add(personId, game.id, PointRole.SecondPlace, rules.secondPlace);
    for (const personId of game.thirdPlace) add(personId, game.id, PointRole.ThirdPlace, rules.thirdPlace);
  }

  const result = new Map<string, PersonPoints>();
  for (const [personId, list] of entries) {
    result.set(personId, { personId, total: list.reduce((sum, e) => sum + e.points, 0), entries: list });
  }
  return result;
}

export const PointCalculator = { calculate } as const;
