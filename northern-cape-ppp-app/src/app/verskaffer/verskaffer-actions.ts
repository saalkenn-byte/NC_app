"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { businesses, submissions } from "@/db/schema";
import { getSession } from "@/lib/auth";

export async function requireSupplier() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

export async function updateExistingBusiness(formData: FormData) {
  const session = await requireSupplier();
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const location = String(formData.get("location") || "Boegoebaai / Noord-Kaap").trim();
  const services = String(formData.get("services") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const contactPerson = String(formData.get("contactPerson") || session.fullName).trim();
  const phone = String(formData.get("phone") || "").trim();
  const bbbeeLevel = String(formData.get("bbbeeLevel") || "").trim();

  if (!id || !name) return;

  // 1. Dateer die besigheid op en merk as "wag_verifikasie"
  await db
    .update(businesses)
    .set({
      name,
      category,
      location,
      services,
      description,
      contactPerson,
      phone,
      bbbeeLevel,
      status: "wag_verifikasie",
    })
    .where(and(eq(businesses.id, id), eq(businesses.contactEmail, session.email)));

  // 2. Stuur ook 'n verifikasie-indiening na die Admin Paneel sodat Admin dit kan sien en goedkeur
  await db.insert(submissions).values({
    type: "besigheid",
    referenceLabel: `Wysiging: ${name}`,
    fullName: contactPerson,
    email: session.email,
    phone,
    organisation: name,
    category,
    message: `Verskaffer het profiel gewysig en gestuur vir verifiëring. Dienste: ${services}. Beskrywing: ${description}`,
    status: "hersien",
  });

  revalidatePath("/verskaffer");
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function updateSubmissionBusiness(formData: FormData) {
  const session = await requireSupplier();
  const id = Number(formData.get("id"));
  const organisation = String(formData.get("organisation") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!id || !organisation) return;

  await db
    .update(submissions)
    .set({
      organisation,
      category,
      phone,
      message,
      status: "hersien",
    })
    .where(and(eq(submissions.id, id), eq(submissions.email, session.email)));

  revalidatePath("/verskaffer");
  revalidatePath("/admin");
  revalidatePath("/");
}

