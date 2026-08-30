 "use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import { getPerson } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";

export default function ContactPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const person = getPerson(params.id);
  const supabase = createClient();
  const [userReady, setUserReady] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ project: "", message: "" });

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.replace(`/login?next=/contact/${params.id}`);
      else setUserReady(true);
    });
  }, [params.id, router, supabase.auth]);

  if (!person) return <main><Header /><div className="p-20">Person not found.</div></main>;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const { data: user } = await supabase.auth.getUser();
    if (!person) {
    return;
}

if (!user.user) {
    router.push(`/login?next=/contact/${person.id}`);
    return;
}

    const { error } = await supabase.from("contact_messages").insert({
      sender_id: user.user.id,
      recipient_profile_id: person.id,
      project: form.project,
      message: form.message,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setSent(true);
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#171717]">
      <Header />
      <div className="mx-auto max-w-[1000px] px-6 py-14 md:px-8 md:py-20">
        <Link href={`/profile/${person.id}`} className="text-sm text-[#52708d] hover:underline">← Back to profile</Link>

        <div className="mt-10 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-[28px] bg-black p-8 text-white">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-xl font-semibold text-black">{person.initials}</div>
            <h1 className="mt-7 text-3xl font-bold">Contact {person.name}</h1>
            <p className="mt-2 text-white/60">{person.role}</p>
            <div className="mt-8 border-t border-white/15 pt-6 text-sm text-white/70">
              <p>📍 {person.location}</p><p className="mt-3">★ {person.rating} · {person.reviews} reviews</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-black/10 bg-white p-7 md:p-9">
            {!userReady ? <p className="py-12 text-center text-[#666]">Checking your account...</p> : sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#edfff4] text-2xl text-[#169653]">✓</div>
                <h2 className="mt-6 text-3xl font-semibold">Message sent</h2>
                <p className="mx-auto mt-3 max-w-md leading-7 text-[#666]">Your enquiry has been securely saved.</p>
                <Link href={`/profile/${person.id}`} className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-medium text-white">Back to profile</Link>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-semibold">Tell them about your project</h2>
                <form onSubmit={submit} className="mt-7 space-y-5">
                  <label className="block text-sm font-medium">Project / requirement
                    <input value={form.project} onChange={(e) => setForm({...form, project: e.target.value})} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black" placeholder="What do you need?" />
                  </label>
                  <label className="block text-sm font-medium">Message
                    <textarea required rows={7} value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} className="mt-2 w-full resize-none rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black" placeholder="Describe the work, timeline and requirements." />
                  </label>
                  {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                  <button className="w-full rounded-full bg-black py-4 text-sm font-medium text-white hover:bg-[#222]">Send message</button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}