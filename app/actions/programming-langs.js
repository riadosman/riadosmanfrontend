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
  revalidatePath("/dashboard/tech");
  revalidatePath("/experience");
  revalidatePath("/");
}

export async function createProgrammingLang(payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("programming_langs")
    .insert({
      name: payload.name,
      description: payload.description,
      proficiency: Number(payload.proficiency) || 0,
      logo: payload.logo,
    })
    .select("id, name, description, proficiency, logo")
    .single();
  if (error) {
    console.error("createProgrammingLang:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true, data };
}

export async function updateProgrammingLang(id, payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("programming_langs")
    .update({
      name: payload.name,
      description: payload.description,
      proficiency: Number(payload.proficiency) || 0,
      logo: payload.logo,
    })
    .eq("id", id)
    .select("id, name, description, proficiency, logo")
    .single();
  if (error) {
    console.error("updateProgrammingLang:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true, data };
}

export async function deleteProgrammingLang(id) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("programming_langs").delete().eq("id", id);
  if (error) {
    console.error("deleteProgrammingLang:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true };
}
