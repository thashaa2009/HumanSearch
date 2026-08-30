 "use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const supabase = createClient();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data, error }) => {
      if (error || !data.user) setError("This reset link is invalid or has expired.");
      else setReady(true);
    });
  }, [supabase.auth]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setError(error.message);
      return;
    }

    setDone(true);
    await supabase.auth.signOut();
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <Header />
      <div className="mx-auto max-w-[520px] px-6 py-14 md:py-20">
        <div className="rounded-[28px] border border-black/10 bg-white p-7 shadow-sm md:p-10">
          {done ? (
            <div className="py-8 text-center">
              <h1 className="text-3xl font-bold">Password updated.</h1>
              <p className="mt-3 text-[#666]">Your new password is active. Please log in again.</p>
              <Link href="/login" className="mt-8 inline-flex rounded-full bg-black px-7 py-3 text-sm font-medium text-white">Log in</Link>
            </div>
          ) : (
            <>
              <p className="text-sm font-medium uppercase tracking-[3px] text-[#52708d]">Secure reset</p>
              <h1 className="mt-4 text-4xl font-bold tracking-[-1.5px]">Choose a new password.</h1>
              {ready && (
                <form onSubmit={submit} className="mt-8 space-y-5">
                  <label className="block text-sm font-medium">New password
                    <input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black" />
                  </label>
                  {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                  <button className="w-full rounded-full bg-black py-4 text-sm font-medium text-white">Update password</button>
                </form>
              )}
              {!ready && error && <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            </>
          )}
        </div>
      </div>
    </main>
  );
}