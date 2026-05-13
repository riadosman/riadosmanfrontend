"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient, createSupabaseAdminClient } from "../../src/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    return { error: "Not authenticated. Please log in again." };
  }
  return { admin: createSupabaseAdminClient() };
}

function revalidateAll() {
  revalidatePath("/dashboard/experiences");
  revalidatePath("/experience");
}

function normalize(payload) {
  return {
    title: payload.title,
    company: payload.company,
    period: payload.period,
    description: payload.description,
    technologies: payload.technologies ?? [],
    display_order: Number(payload.display_order) || 0,
  };
}

export async function createExperience(payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("experiences")
    .insert(normalize(payload))
    .select("id, title, company, period, description, technologies, display_order")
    .single();
  if (error) {
    console.error("createExperience:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true, data };
}

export async function updateExperience(id, payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("experiences")
    .update(normalize(payload))
    .eq("id", id)
    .select("id, title, company, period, description, technologies, display_order")
    .single();
  if (error) {
    console.error("updateExperience:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true, data };
}

export async function deleteExperience(id) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("experiences").delete().eq("id", id);
  if (error) {
    console.error("deleteExperience:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true };
}
