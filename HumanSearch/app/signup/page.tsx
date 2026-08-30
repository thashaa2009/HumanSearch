 "use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const supabase = createClient();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "I want to find people" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.name, role: form.role },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/`,
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      router.push("/");
      router.refresh();
    } else {
      setMessage("Account created. Check your email to verify your address, then log in.");
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <Header />
      <div className="mx-auto max-w-[560px] px-6 py-14 md:py-20">
        <div className="rounded-[28px] border border-black/10 bg-white p-7 shadow-sm md:p-10">
          <p className="text-sm font-medium uppercase tracking-[3px] text-[#52708d]">Join HumanSearch</p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-1.5px]">Create your account.</h1>
          <p className="mt-3 text-[#666]">Create a real account secured by Supabase Auth.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block text-sm font-medium">Full name
              <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black" />
            </label>
            <label className="block text-sm font-medium">Email
              <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black" />
            </label>
            <label className="block text-sm font-medium">Password
              <input required minLength={8} type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black" />
            </label>
            <label className="block text-sm font-medium">I am here to
              <select value={form.role} onChange={(e) => setForm({...form, role: e.target.value})} className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none">
                <option>I want to find people</option>
                <option>I want to offer my skills</option>
              </select>
            </label>

            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {message && <p className="rounded-xl bg-[#edfff4] px-4 py-3 text-sm text-[#169653]">{message}</p>}

            <button disabled={loading} className="w-full rounded-full bg-black py-4 text-sm font-medium text-white disabled:opacity-50">
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#666]">Already have an account? <Link href="/login" className="font-medium text-black underline">Log in</Link></p>
        </div>
      </div>
    </main>
  );
}