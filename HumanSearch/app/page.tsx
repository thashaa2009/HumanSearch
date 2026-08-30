"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import PersonCard from "@/components/PersonCard";
import { locations, people, skills } from "@/lib/data";

export default function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All locations");
  const [skill, setSkill] = useState("All skills");
  const [availableOnly, setAvailableOnly] = useState(false);

  const filteredPeople = useMemo(() => {
    const query = search.toLowerCase().trim();

    return people.filter((person) => {
      const matchesSearch =
        !query ||
        person.name.toLowerCase().includes(query) ||
        person.role.toLowerCase().includes(query) ||
        person.location.toLowerCase().includes(query) ||
        person.description.toLowerCase().includes(query) ||
        person.skills.some((item) => item.toLowerCase().includes(query));

      const matchesLocation =
        location === "All locations" || person.location === location;

      const selected = skill.toLowerCase();
      const matchesSkill =
        skill === "All skills" ||
        person.skills.some((item) => {
          const value = item.toLowerCase();
          return (
            value.includes(selected) ||
            selected.includes(value) ||
            (selected === "design" && ["brand identity", "logo design", "figma", "ux design"].some((s) => value.includes(s))) ||
            (selected === "development" && ["python", "react", "next.js", "node.js"].some((s) => value.includes(s))) ||
            (selected === "content" && ["copywriting", "content", "strategy"].some((s) => value.includes(s))) ||
            (selected === "data" && ["python", "power bi", "analytics"].some((s) => value.includes(s))) ||
            (selected === "animation" && ["motion graphics", "after effects", "animation"].some((s) => value.includes(s)))
          );
        });

      const matchesAvailability =
        !availableOnly || person.availability.toLowerCase().includes("available");

      return matchesSearch && matchesLocation && matchesSkill && matchesAvailability;
    });
  }, [search, location, skill, availableOnly]);

  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section id="discover" className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 pb-[88px] pt-[82px] md:px-8">
          <div className="max-w-[900px]">
            <p className="mb-7 text-[15px] font-medium uppercase tracking-[3px] text-[#52708d]">
              Human capability search
            </p>

            <h1 className="max-w-[780px] text-[56px] font-bold leading-[0.98] tracking-[-3px] text-black md:text-[76px]">
              Find the right
              <br />
              <span className="text-[#7b7b7b]">person for the job.</span>
            </h1>

            <p className="mt-8 max-w-[850px] text-[18px] leading-8 text-[#425a70] md:text-[20px]">
              Discover verified people with the skills, experience and availability you need.
              Search less. Connect better. Get it done.
            </p>
          </div>

          <div className="mt-[58px] rounded-[28px] border border-black/10 bg-[#fafafa] p-3 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-[2fr_1fr_1fr_auto]">
              <div className="flex h-[64px] items-center rounded-[18px] border border-black/10 bg-white px-5">
                <span className="mr-4 text-[20px] text-[#52708d]">⌕</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search people, skills or roles..."
                  className="w-full bg-transparent text-[16px] text-black outline-none placeholder:text-[#8a8a8a]"
                />
              </div>

              <select value={location} onChange={(e) => setLocation(e.target.value)} className="h-[64px] w-full rounded-[18px] border border-black/10 bg-white px-5 text-[16px] text-black outline-none">
                {locations.map((item) => <option key={item}>{item}</option>)}
              </select>

              <select value={skill} onChange={(e) => setSkill(e.target.value)} className="h-[64px] w-full rounded-[18px] border border-black/10 bg-white px-5 text-[16px] text-black outline-none">
                {skills.map((item) => <option key={item}>{item}</option>)}
              </select>

              <button
                onClick={() => setAvailableOnly((value) => !value)}
                className={`h-[64px] rounded-[18px] border px-7 text-[16px] font-medium transition ${
                  availableOnly
                    ? "border-black bg-black text-white"
                    : "border-black/10 bg-white text-black hover:bg-[#f4f4f4]"
                }`}
              >
                Available
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fafafa]">
        <div className="mx-auto max-w-[1360px] px-6 pb-5 pt-8 md:px-8">
          <p className="text-[15px] text-[#52708d]">
            {filteredPeople.length} {filteredPeople.length === 1 ? "person" : "people"} found
          </p>
        </div>

        <div className="mx-auto max-w-[1360px] px-6 pb-20 md:px-8">
          {filteredPeople.length === 0 ? (
            <div className="rounded-[24px] border border-black/10 bg-white px-8 py-20 text-center">
              <h2 className="text-2xl font-semibold">No people found</h2>
              <p className="mt-3 text-[#666]">Try changing your search or filters.</p>
              <button
                onClick={() => { setSearch(""); setLocation("All locations"); setSkill("All skills"); setAvailableOnly(false); }}
                className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-medium text-white"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredPeople.map((person) => <PersonCard key={person.id} person={person} />)}
            </div>
          )}
        </div>
      </section>

      <section id="how-it-works" className="border-t border-black/10 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-24 md:px-8">
          <p className="text-[14px] font-medium uppercase tracking-[3px] text-[#52708d]">Simple by design</p>
          <h2 className="mt-5 max-w-[700px] text-[44px] font-bold leading-[1] tracking-[-2px] md:text-[52px]">
            Find people.
            <br />Get work done.
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              ["01", "Search", "Tell us what kind of person, skill or experience you need."],
              ["02", "Compare", "Review verified profiles, skills, availability, experience and reviews."],
              ["03", "Connect", "Choose the right person and start working together."]
            ].map(([number, title, text]) => (
              <div key={number} className="rounded-[24px] border border-black/10 bg-white p-8">
                <span className="text-[14px] font-medium tracking-[2px] text-[#52708d]">{number}</span>
                <h3 className="mt-10 text-[26px] font-semibold">{title}</h3>
                <p className="mt-4 text-[16px] leading-7 text-[#666]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-black/10 bg-[#fafafa]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-16 px-6 py-24 md:px-8 lg:grid-cols-2">
          <div>
            <p className="text-[14px] font-medium uppercase tracking-[3px] text-[#52708d]">About HumanSearch</p>
            <h2 className="mt-5 max-w-[600px] text-[44px] font-bold leading-[1] tracking-[-2px] md:text-[52px]">
              Human capability,
              <br />made searchable.
            </h2>
          </div>
          <div className="max-w-[650px] text-[18px] leading-8 text-[#555]">
            <p>HumanSearch helps people find the right human capability for projects, businesses and creative work.</p>
            <p className="mt-6">Discover people based on real skills, experience, availability and verified work — then start a direct conversation.</p>
          </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-10 px-6 py-24 md:flex-row md:items-end md:px-8">
          <div>
            <p className="text-[14px] uppercase tracking-[3px] text-white/60">Ready when you are</p>
            <h2 className="mt-5 max-w-[750px] text-[46px] font-bold leading-[1] tracking-[-2px] md:text-[54px]">
              Find the right person.
              <br />Get it done.
            </h2>
          </div>
          <Link href="/signup" className="rounded-full bg-white px-8 py-4 text-[16px] font-medium text-black transition hover:bg-[#e8e8e8]">
            Join HumanSearch
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-5 px-6 py-8 text-[14px] text-white/60 md:flex-row md:px-8">
          <p>© 2026 HumanSearch</p>
          <div className="flex gap-6">
            <Link href="/login" className="hover:text-white">Login</Link>
            <Link href="/signup" className="hover:text-white">Signup</Link>
            <Link href="/forgot-password" className="hover:text-white">Forgot password</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}