"use server";

import { db } from "../db";
import { incidents } from "../db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export async function createIncident(formData: FormData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const latitude = formData.get("latitude") as string;
  const longitude = formData.get("longitude") as string;

  await db.insert(incidents).values({
    title,
    description,
    latitude: latitude || null,
    longitude: longitude || null,
    authorId: userId,
  });

  revalidatePath("/");
}

export async function updateIncidentStatus(
  id: number,
  newStatus: "SIGNALÉ" | "EN_COURS" | "RÉSOLU" | "CLOS",
) {
  await db
    .update(incidents)
    .set({
      status: newStatus,
      updatedAt: new Date(),
    })
    .where(eq(incidents.id, id));

  revalidatePath("/");
}
