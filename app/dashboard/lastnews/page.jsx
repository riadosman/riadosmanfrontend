import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../../src/lib/supabase/server";
import LanguagesClient from "./LanguagesClient";

export const dynamic = "force-dynamic";

export default async function LastNewsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard");

  const { data: languages } = await supabase
    .from("languages")
    .select("id, name, proficiency")
    .order("created_at", { ascending: true });

  return <LanguagesClient initialLanguages={languages ?? []} />;
}
