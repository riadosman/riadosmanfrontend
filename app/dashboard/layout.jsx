import React from "react";
import Link from "next/link";
import { createSupabaseServerClient } from "../../src/lib/supabase/server";

export default async function DashboardLayout({ children }) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      {user && (
        <header className="p-8 text-xl flex items-center justify-between">
          <nav className="flex">
            <ul className="flex items-center justify-between gap-12">
              <li>
                <Link href="/dashboard/blogs">Blogs</Link>
              </li>
              <li>
                <Link href="/dashboard/lastnews">last News</Link>
              </li>
              <li>
                <Link href="/dashboard/projects">Projects</Link>
              </li>
              <li>
                <Link href="/dashboard/faqs">FAQs</Link>
              </li>
              <li>
                <Link href="/dashboard/tech">Tech</Link>
              </li>
              <li>
                <Link href="/dashboard/experiences">Experience</Link>
              </li>
              <li>
                <Link href="/dashboard/subscribers">Subscribers</Link>
              </li>
            </ul>
          </nav>
        </header>
      )}
      {children}
    </>
  );
}
