"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient, createSupabaseAdminClient } from "../../src/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) {
    console.error("auth.getUser error:", error);
    return { error: "Not authenticated. Please log in again." };
  }
  if (!user) {
    return { error: "Not authenticated. Please log in again." };
  }
  return { admin: createSupabaseAdminClient() };
}

export async function createLanguage(payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("languages")
    .insert({
      name: payload.name,
      proficiency: String(payload.proficiency).toLowerCase(),
    })
    .select("id, name, proficiency")
    .single();
  if (error) {
    console.error("createLanguage:", error);
    return { error: error.message };
  }
  revalidatePath("/dashboard/lastnews");
  revalidatePath("/about");
  revalidatePath("/");
  return { ok: true, data };
}

export async function updateLanguage(id, payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("languages")
    .update({
      name: payload.name,
      proficiency: String(payload.proficiency).toLowerCase(),
    })
    .eq("id", id)
    .select("id, name, proficiency")
    .single();
  if (error) {
    console.error("updateLanguage:", error);
    return { error: error.message };
  }
  revalidatePath("/dashboard/lastnews");
  revalidatePath("/about");
  revalidatePath("/");
  return { ok: true, data };
}

export async function deleteLanguage(id) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("languages").delete().eq("id", id);
  if (error) {
    console.error("deleteLanguage:", error);
    return { error: error.message };
  }
  revalidatePath("/dashboard/lastnews");
  revalidatePath("/about");
  revalidatePath("/");
  return { ok: true };
}
