 "use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/client";

type Profile = {
  id: string;
  full_name: string;
  role: string | null;
  avatar_url: string | null;
  bio: string | null;
  location: string | null;
  skills: string | null;
};

export default function MyProfilePage() {
  const router = useRouter();
  const supabase = createClient();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState("");
  const [form, setForm] = useState({
    full_name: "",
    role: "",
    bio: "",
    location: "",
    skills: "",
    avatar_url: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const { data: auth } = await supabase.auth.getUser();

      if (!auth.user) {
        router.replace("/login?next=/profile");
        return;
      }

      setEmail(auth.user.email ?? "");

      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, role, avatar_url, bio, location, skills")
        .eq("id", auth.user.id)
        .maybeSingle();

      if (error) {
        setError(error.message);
      } else if (data) {
        const p = data as Profile;
        setProfile(p);
        setForm({
          full_name: p.full_name ?? "",
          role: p.role ?? "",
          bio: p.bio ?? "",
          location: p.location ?? "",
          skills: p.skills ?? "",
          avatar_url: p.avatar_url ?? "",
        });
      }

      setLoading(false);
    }

    load();
  }, [router, supabase]);

  async function save(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!form.full_name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setSaving(true);

    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      router.replace("/login?next=/profile");
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .update({
        full_name: form.full_name.trim(),
        role: form.role.trim() || null,
        bio: form.bio.trim() || null,
        location: form.location.trim() || null,
        skills: form.skills.trim() || null,
        avatar_url: form.avatar_url.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", auth.user.id)
      .select("id, full_name, role, avatar_url, bio, location, skills")
      .single();

    setSaving(false);

    if (error) {
      setError(error.message);
      return;
    }

    setProfile(data as Profile);
    setMessage("Profile saved successfully.");
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#171717]">
      <Header />

      <div className="mx-auto max-w-[900px] px-6 py-14 md:px-8 md:py-20">
        <p className="text-[14px] font-medium uppercase tracking-[3px] text-[#52708d]">Your account</p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-1.5px] md:text-5xl">My Profile</h1>
        <p className="mt-3 text-[#666]">Keep your HumanSearch profile up to date.</p>

        {loading ? (
          <div className="mt-10 rounded-[28px] border border-black/10 bg-white p-10 text-[#666]">
            Loading your profile...
          </div>
        ) : (
          <form onSubmit={save} className="mt-10 rounded-[28px] border border-black/10 bg-white p-7 shadow-sm md:p-10">
            <div className="mb-8 rounded-2xl bg-[#f7f7f5] p-5">
              <p className="text-xs font-medium uppercase tracking-[2px] text-[#777]">Account email</p>
              <p className="mt-2 font-medium">{email}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block text-sm font-medium">
                Full name
                <input
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
                />
              </label>

              <label className="block text-sm font-medium">
                Role / profession
                <input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="e.g. Full Stack Developer"
                  className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
                />
              </label>

              <label className="block text-sm font-medium">
                Location
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. Bengaluru, Karnataka"
                  className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
                />
              </label>

              <label className="block text-sm font-medium">
                Skills
                <input
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
                  placeholder="Python, React, Figma"
                  className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
                />
              </label>
            </div>

            <label className="mt-5 block text-sm font-medium">
              About you
              <textarea
                rows={6}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Tell people what you do and what kind of work you take on."
                className="mt-2 w-full resize-none rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
              />
            </label>

            <label className="mt-5 block text-sm font-medium">
              Profile photo URL
              <input
                type="url"
                value={form.avatar_url}
                onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                placeholder="https://..."
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
              />
              <span className="mt-2 block text-xs font-normal text-[#777]">
                Image uploads can be connected later through Supabase Storage.
              </span>
            </label>

            {error && <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {message && <p className="mt-5 rounded-xl bg-[#edfff4] px-4 py-3 text-sm text-[#169653]">{message}</p>}

            <button
              type="submit"
              disabled={saving}
              className="mt-7 rounded-full bg-black px-7 py-4 text-sm font-medium text-white hover:bg-[#222] disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save profile"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
