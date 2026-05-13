import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../../src/lib/supabase/server";
import FaqsClient from "./FaqsClient";

export const dynamic = "force-dynamic";

export default async function FaqsDashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard");

  const { data: faqs } = await supabase
    .from("faqs")
    .select("id, question, answer")
    .order("created_at", { ascending: true });

  return <FaqsClient initialFaqs={faqs ?? []} />;
}
