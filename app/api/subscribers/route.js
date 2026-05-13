import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { email, ip, hostname, city, region, country, loc, org, postal, timezone, readme } = body;
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }

  const { error } = await supabase.from("subscribers").insert({
    email: email.toLowerCase().trim(),
    ip: ip ?? null,
    hostname: hostname ?? null,
    city: city ?? null,
    region: region ?? null,
    country: country ?? null,
    loc: loc ?? null,
    org: org ?? null,
    postal: postal ?? null,
    timezone: timezone ?? null,
    readme: readme ?? null,
  });
  if (error) {
    console.error("subscriber insert failed:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
  return NextResponse.json({ message: "success" });
}
