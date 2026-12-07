"use server";
import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";

// Legger til en deltaker i et spill via POST /api/v1/games/:gameId/participants
export async function addParticipantAction(
  gameId: string,
  personId: string,
  tournamentSlug: string
) {
  await apiFetch(`/api/v1/games/${gameId}/participants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ personId }),
  });
  revalidatePath(`/admin/tournaments/${tournamentSlug}/games/${gameId}`);
}

// Fullfører et spill med plasseringer via POST /api/v1/games/:gameId/complete
export async function completeGameAction(
  gameId: string,
  tournamentSlug: string,
  formData: FormData
) {
  const firstPlace = formData.getAll("firstPlace") as string[];
  const secondPlace = formData.getAll("secondPlace") as string[];
  const thirdPlace = formData.getAll("thirdPlace") as string[];

  await apiFetch(`/api/v1/games/${gameId}/complete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ gameId, firstPlace, secondPlace, thirdPlace }),
  });

  revalidatePath(`/admin/tournaments/${tournamentSlug}/games/${gameId}`);
}
