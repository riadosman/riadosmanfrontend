import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../../src/lib/supabase/server";
import ExperiencesClient from "./ExperiencesClient";

export const dynamic = "force-dynamic";

export default async function ExperiencesDashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard");

  const { data: items } = await supabase
    .from("experiences")
    .select("id, title, company, period, description, technologies, display_order")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  return <ExperiencesClient initialItems={items ?? []} />;
}
