import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../../src/lib/supabase/server";
import BlogsClient from "./BlogsClient";

export const dynamic = "force-dynamic";

export default async function BlogsDashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard");

  const { data: blogs } = await supabase
    .from("blogs")
    .select("id, title, description, image, content, tags, author, is_published")
    .order("created_at", { ascending: false });

  return <BlogsClient initialBlogs={blogs ?? []} />;
}
