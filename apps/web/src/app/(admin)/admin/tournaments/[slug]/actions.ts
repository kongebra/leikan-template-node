"use server";
import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";

// Oppdaterer poengregler for en turnering via PUT /api/v1/tournaments/:id/point-rules
export async function updatePointRulesAction(
  tournamentId: string,
  tournamentSlug: string,
  formData: FormData
) {
  const body = {
    tournamentId,
    participation: Number(formData.get("participation")),
    firstPlace: Number(formData.get("firstPlace")),
    secondPlace: Number(formData.get("secondPlace")),
    thirdPlace: Number(formData.get("thirdPlace")),
    organizedWithParticipation: Number(
      formData.get("organizedWithParticipation")
    ),
    organizedWithoutParticipation: Number(
      formData.get("organizedWithoutParticipation")
    ),
    spectator: Number(formData.get("spectator")),
  };

  await apiFetch(`/api/v1/tournaments/${tournamentId}/point-rules`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  revalidatePath(`/admin/tournaments/${tournamentSlug}`);
}

// Oppretter et nytt spill i turneringen via POST /api/v1/games
export async function createGameAction(
  tournamentId: string,
  tournamentSlug: string,
  formData: FormData
) {
  const body = {
    tournamentId,
    name: formData.get("name") as string,
    gameType: formData.get("gameType") as string,
    isOrganizersParticipating:
      formData.get("isOrganizersParticipating") === "on",
  };

  await apiFetch(`/api/v1/games`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  revalidatePath(`/admin/tournaments/${tournamentSlug}`);
}
