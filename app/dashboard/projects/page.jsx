import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../../src/lib/supabase/server";
import ProjectsClient from "./ProjectsClient";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard");

  const { data: projects } = await supabase
    .from("projects")
    .select("id, title, description, image, livelink, githublink, technologies, top")
    .order("created_at", { ascending: false });

  return <ProjectsClient initialProjects={projects ?? []} />;
}
