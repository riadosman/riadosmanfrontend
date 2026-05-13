import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../../src/lib/supabase/server";
import TechClient from "./TechClient";

export const dynamic = "force-dynamic";

export default async function TechDashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard");

  const { data: items } = await supabase
    .from("programming_langs")
    .select("id, name, description, proficiency, logo")
    .order("proficiency", { ascending: false });

  return <TechClient initialItems={items ?? []} />;
}
