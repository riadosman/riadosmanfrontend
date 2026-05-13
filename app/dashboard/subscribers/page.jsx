import { redirect } from "next/navigation";
import { createSupabaseServerClient, createSupabaseAdminClient } from "../../../src/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function SubscribersPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard");

  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("subscribers")
    .select(
      "id, email, ip, hostname, city, region, country, loc, org, postal, timezone, created_at, updated_at"
    )
    .order("created_at", { ascending: false });

  const rows = data ?? [];

  if (rows.length === 0) {
    return <p className="text-light-gray text-center text-sm">No data available</p>;
  }

  return (
    <table className="mx-auto border-collapse text-secondary-primary-color bg-main-primary-color text-xs font-sans">
      <thead className="bg-main-color text-main-primary-color">
        <tr>
          {[
            "Email",
            "IP",
            "Hostname",
            "City",
            "Region",
            "Country",
            "Location",
            "Organization",
            "Postal",
            "Timezone",
            "Created At",
            "Updated At",
          ].map((heading) => (
            <th
              key={heading}
              className="py-1 px-2 text-left font-semibold border-b border-main-secondary-color"
            >
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((s) => (
          <tr
            key={s.id}
            className="border-b border-main-secondary-color hover:bg-main-secondary-color transition-colors"
          >
            <td className="py-1 px-2 text-main-color">{s.email}</td>
            <td className="py-1 px-2 text-main-color">{s.ip}</td>
            <td className="py-1 px-2 text-main-color">{s.hostname}</td>
            <td className="py-1 px-2 text-main-color">{s.city}</td>
            <td className="py-1 px-2 text-main-color">{s.region}</td>
            <td className="py-1 px-2 text-main-color">{s.country}</td>
            <td className="py-1 px-2 text-main-color">{s.loc}</td>
            <td className="py-1 px-2 text-main-color">{s.org}</td>
            <td className="py-1 px-2 text-main-color">{s.postal}</td>
            <td className="py-1 px-2 text-main-color">{s.timezone}</td>
            <td className="py-1 px-2 text-main-color">
              {s.created_at ? new Date(s.created_at).toLocaleString() : ""}
            </td>
            <td className="py-1 px-2 text-main-color">
              {s.updated_at ? new Date(s.updated_at).toLocaleString() : ""}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
