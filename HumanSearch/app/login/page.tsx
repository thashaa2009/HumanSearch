"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState(
    searchParams.get("error") === "auth_callback_failed"
      ? "Authentication could not be completed. Please try again."
      : ""
  );

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword(form);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/");
    router.refresh();
  }

  async function googleLogin() {
    setError("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/`,
      },
    });

    if (error) {
      setError(error.message);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <Header />

      <div className="mx-auto max-w-[520px] px-6 py-14 md:py-20">
        <div className="rounded-[28px] border border-black/10 bg-white p-7 shadow-sm md:p-10">
          <p className="text-sm font-medium uppercase tracking-[3px] text-[#52708d]">
            Welcome back
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-[-1.5px]">
            Log in.
          </h1>

          <button
            onClick={googleLogin}
            className="mt-8 w-full rounded-full border border-black/15 py-4 text-sm font-medium hover:bg-[#f4f4f4]"
          >
            Continue with Google
          </button>

          <div className="my-7 flex items-center gap-3 text-xs text-[#999]">
            <span className="h-px flex-1 bg-black/10" />
            OR
            <span className="h-px flex-1 bg-black/10" />
          </div>

          <form onSubmit={submit} className="space-y-5">
            <label className="block text-sm font-medium">
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
              />
            </label>

            <label className="block text-sm font-medium">
              Password
              <input
                required
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
              />
            </label>

            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm text-[#52708d] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-xl bg-[#edfff4] px-4 py-3 text-sm text-[#169653]">
                {message}
              </p>
            )}

            <button
              disabled={loading}
              className="w-full rounded-full bg-black py-4 text-sm font-medium text-white disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#666]">
            New to HumanSearch?{" "}
            <Link
              href="/signup"
              className="font-medium text-black underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f7f7f5]">
          <Header />
          <div className="mx-auto max-w-[520px] px-6 py-20 text-center">
            Loading...
          </div>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}