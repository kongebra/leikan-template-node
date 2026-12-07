"use server";
import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";

// Oppretter en ny spiller via POST /api/v1/persons
export async function createPersonAction(formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;

  await apiFetch(`/api/v1/persons`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstName, lastName }),
  });

  revalidatePath("/admin/persons");
}

// Sletter en spiller via DELETE /api/v1/persons/:id
export async function deletePersonAction(id: string) {
  await apiFetch(`/api/v1/persons/${id}`, {
    method: "DELETE",
  });

  revalidatePath("/admin/persons");
}
