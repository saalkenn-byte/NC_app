"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { businesses, opportunities, projects, submissions, users } from "@/db/schema";
import { destroySession, getSession } from "@/lib/auth";

export async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/login");
  return session;
}

export async function logoutAction() {
  await destroySession();
  redirect("/login");
}

export async function updateSubmission(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "nuut");
  await db.update(submissions).set({ status }).where(eq(submissions.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteSubmission(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await db.delete(submissions).where(eq(submissions.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function updateUser(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const role = String(formData.get("role") || "gebruiker");
  const subscriptionPlan = String(formData.get("subscriptionPlan") || "gratis");
  const subscriptionStatus = String(formData.get("subscriptionStatus") || "aktief");
  const active = formData.get("active") === "true";

  await db
    .update(users)
    .set({ role, subscriptionPlan, subscriptionStatus, active })
    .where(eq(users.id, id));
  revalidatePath("/admin");
}

export async function deleteUser(formData: FormData) {
  const session = await requireAdmin();
  const id = Number(formData.get("id"));
  if (id === session.id) return;
  await db.delete(users).where(eq(users.id, id));
  revalidatePath("/admin");
}

export async function updateBusiness(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "geverifieer");
  await db.update(businesses).set({ status }).where(eq(businesses.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteBusiness(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await db.delete(businesses).where(eq(businesses.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function toggleProjectActive(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const active = formData.get("active") === "true";
  await db.update(projects).set({ active }).where(eq(projects.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await db.delete(projects).where(eq(projects.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function toggleOpportunityActive(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const active = formData.get("active") === "true";
  await db.update(opportunities).set({ active }).where(eq(opportunities.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteOpportunity(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await db.delete(opportunities).where(eq(opportunities.id, id));
  revalidatePath("/admin");
  revalidatePath("/");
}

