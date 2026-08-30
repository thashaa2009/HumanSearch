 "use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [stage, setStage] = useState<"request" | "done">("request");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setStage("done");
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <Header />
      <div className="mx-auto max-w-[520px] px-6 py-14 md:py-20">
        <div className="rounded-[28px] border border-black/10 bg-white p-7 shadow-sm md:p-10">
          {stage === "done" ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#edfff4] text-2xl text-[#169653]">✓</div>
              <h1 className="mt-6 text-3xl font-bold">Check your email.</h1>
              <p className="mt-3 text-[#666]">If an account exists for that address, Supabase has sent a secure password-reset link.</p>
              <Link href="/login" className="mt-8 inline-flex rounded-full bg-black px-7 py-3 text-sm font-medium text-white">Back to login</Link>
            </div>
          ) : (
            <>
              <p className="text-sm font-medium uppercase tracking-[3px] text-[#52708d]">Account recovery</p>
              <h1 className="mt-4 text-4xl font-bold tracking-[-1.5px]">Reset password.</h1>
              <p className="mt-3 text-[#666]">We’ll email you a secure reset link.</p>

              <form onSubmit={submit} className="mt-8 space-y-5">
                <label className="block text-sm font-medium">Email
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black" />
                </label>
                {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                <button disabled={loading} className="w-full rounded-full bg-black py-4 text-sm font-medium text-white disabled:opacity-50">
                  {loading ? "Sending..." : "Send reset link"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-[#666]"><Link href="/login" className="underline">Back to login</Link></p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}