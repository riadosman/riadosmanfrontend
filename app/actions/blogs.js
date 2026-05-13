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

export async function createBlog(payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("blogs").insert({
    title: payload.title,
    description: payload.description,
    image: payload.image,
    content: payload.content,
    tags: payload.tags ?? [],
    author: payload.author,
    is_published: !!payload.isPublished,
    views: payload.views ?? 0,
    likes: payload.likes ?? 0,
  });
  if (error) {
    console.error("createBlog:", error);
    return { error: error.message };
  }
  revalidatePath("/dashboard/blogs");
  revalidatePath("/blogs");
  revalidatePath("/");
  return { ok: true };
}

export async function updateBlog(id, payload) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin
    .from("blogs")
    .update({
      title: payload.title,
      description: payload.description,
      image: payload.image,
      content: payload.content,
      tags: payload.tags ?? [],
      author: payload.author,
      is_published: !!payload.isPublished,
    })
    .eq("id", id);
  if (error) {
    console.error("updateBlog:", error);
    return { error: error.message };
  }
  revalidatePath("/dashboard/blogs");
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);
  revalidatePath("/");
  return { ok: true };
}

export async function deleteBlog(id) {
  const auth = await requireAdmin();
  if (auth.error) return { error: auth.error };
  const { error } = await auth.admin.from("blogs").delete().eq("id", id);
  if (error) {
    console.error("deleteBlog:", error);
    return { error: error.message };
  }
  revalidatePath("/dashboard/blogs");
  revalidatePath("/blogs");
  revalidatePath("/");
  return { ok: true };
}
