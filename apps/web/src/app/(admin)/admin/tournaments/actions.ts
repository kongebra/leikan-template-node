"use server";
import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";

// Oppretter en ny turnering via POST /api/v1/tournaments
export async function createTournamentAction(formData: FormData) {
  const name = formData.get("name") as string;
  // Genererer slug fra navn — små bokstaver, mellomrom til bindestrek, fjerner spesialtegn
  const slug = name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  await apiFetch(`/api/v1/tournaments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, slug }),
  });

  revalidatePath("/admin/tournaments");
}
