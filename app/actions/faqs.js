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
  revalidatePath("/dashboard/faqs");
  revalidatePath("/faqs");
  revalidatePath("/");
}

export async function createFaq(payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("faqs")
    .insert({ question: payload.question, answer: payload.answer })
    .select("id, question, answer")
    .single();
  if (error) {
    console.error("createFaq:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true, data };
}

export async function updateFaq(id, payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { data, error } = await auth.admin
    .from("faqs")
    .update({ question: payload.question, answer: payload.answer })
    .eq("id", id)
    .select("id, question, answer")
    .single();
  if (error) {
    console.error("updateFaq:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true, data };
}

export async function deleteFaq(id) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("faqs").delete().eq("id", id);
  if (error) {
    console.error("deleteFaq:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true };
}
