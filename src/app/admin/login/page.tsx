
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError || !data.user) {
        setError("Email ykn password sirrii miti.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError(
        "Login hin milkoofne. Connection fi qindaa'ina Supabase ilaali."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080808] px-5 py-12">
      <section className="w-full max-w-md rounded-2xl border border-[#d4af37]/40 bg-[#151515] p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm tracking-widest text-[#d4af37]">
            AT-TAWBAA CENTER
          </p>

          <h1 className="text-3xl font-bold text-white">
            Admin Login
          </h1>

          <p className="mt-3 text-sm text-[#a9a39a]">
            Dashboard bulchuuf account keessaniin seenaa.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm text-white"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-white/20 bg-black px-4 py-3 text-white outline-none focus:border-[#d4af37]"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm text-white"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-white/20 bg-black px-4 py-3 text-white outline-none focus:border-[#d4af37]"
              placeholder="Password keessan"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-950/30 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#d4af37] px-5 py-3 font-bold text-black disabled:opacity-60"
          >
            {loading ? "Seenaa jira..." : "Seeni"}
          </button>
        </form>

        <p className="mt-7 text-center text-xs text-[#a9a39a]">
          Authorized administrators only.
        </p>
      </section>
    </main>
  );
}
