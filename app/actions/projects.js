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

function revalidateAll() {
  revalidatePath("/dashboard/projects");
  revalidatePath("/experience");
  revalidatePath("/");
}

export async function createProject(payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("projects").insert({
    title: payload.title,
    description: payload.description,
    image: payload.image,
    livelink: payload.livelink || null,
    githublink: payload.githublink,
    technologies: payload.technologies ?? [],
    top: payload.top === true || payload.top === "true",
  });
  if (error) {
    console.error("createProject:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true };
}

export async function updateProject(id, payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin
    .from("projects")
    .update({
      title: payload.title,
      description: payload.description,
      image: payload.image,
      livelink: payload.livelink || null,
      githublink: payload.githublink,
      technologies: payload.technologies ?? [],
      top: payload.top === true || payload.top === "true",
    })
    .eq("id", id);
  if (error) {
    console.error("updateProject:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true };
}

export async function deleteProject(id) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("projects").delete().eq("id", id);
  if (error) {
    console.error("deleteProject:", error);
    return { error: error.message };
  }
  revalidateAll();
  return { ok: true };
}
