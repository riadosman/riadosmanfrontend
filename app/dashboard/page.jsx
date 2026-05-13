"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "../../src/lib/supabase/browser";

function Dashboard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.push("/dashboard/projects");
    });
  }, [router, supabase]);

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (signInError) {
      setError(signInError.message);
      return;
    }
    router.push("/dashboard/projects");
    router.refresh();
  };

  return (
    <div className="my-20 flex items-center justify-center">
      <div
        className="p-8 rounded-2xl shadow-lg w-full max-w-md"
        style={{
          backgroundColor: "var(--color-secondary-secondary-color)",
          color: "var(--color-light-gray)",
        }}
      >
        <h1
          className="text-2xl font-bold mb-6 text-center"
          style={{ color: "var(--color-main-secondary-color)" }}
        >
          Hello 👋
        </h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl focus:outline-none"
            style={{
              backgroundColor: "var(--color-secondary-primary-color)",
              border: "1px solid var(--color-light-gray)",
              color: "var(--color-light-gray)",
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full p-3 rounded-xl focus:outline-none"
            style={{
              backgroundColor: "var(--color-secondary-primary-color)",
              border: "1px solid var(--color-light-gray)",
              color: "var(--color-light-gray)",
            }}
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="cursor-pointer w-full p-3 rounded-xl font-semibold transition disabled:opacity-50"
            style={{
              backgroundColor: "var(--color-main-color)",
              color: "var(--color-main-primary-color)",
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
