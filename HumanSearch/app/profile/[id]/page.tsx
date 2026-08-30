import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { getPerson, people } from "@/lib/data";

export function generateStaticParams() {
  return people.map((person) => ({ id: String(person.id) }));
}

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const person = getPerson(id);

  if (!person) notFound();

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#171717]">
      <Header />

      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-[1180px] px-6 py-14 md:px-8 md:py-20">
          <Link href="/" className="text-sm text-[#52708d] hover:underline">← Back to people</Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
            <div>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-black text-3xl font-semibold text-white">
                  {person.initials}
                  {person.online && <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-white bg-[#19c463]" />}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-4xl font-bold tracking-[-1.5px] md:text-5xl">{person.name}</h1>
                    {person.verified && <span className="rounded-full bg-[#edfff4] px-3 py-1.5 text-xs font-medium text-[#169653]">✓ Verified</span>}
                  </div>
                  <p className="mt-2 text-xl text-[#5e7489]">{person.role}</p>
                  <p className="mt-4 text-sm text-[#6f7780]">📍 {person.location} &nbsp; ★ {person.rating} &nbsp; {person.reviews} reviews</p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-2">
                {person.skills.map((skill) => <span key={skill} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm">{skill}</span>)}
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-semibold">About</h2>
                <p className="mt-4 max-w-3xl text-[17px] leading-8 text-[#555]">{person.about}</p>
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-semibold">Experience</h2>
                <div className="mt-6 space-y-6">
                  {person.experience.map((item) => (
                    <div key={item.title} className="border-b border-black/10 pb-6">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#666]">{item.company} · {item.years}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-[24px] bg-black p-7 text-white">
                <p className="text-sm text-white/60">Starting price</p>
                <p className="mt-2 text-3xl font-semibold">{person.price}</p>
                <div className="mt-7 border-t border-white/15 pt-5">
                  <p className="text-sm text-white/60">Availability</p>
                  <p className="mt-1">{person.availability}</p>
                </div>
                <Link href={`/contact/${person.id}`} className="mt-7 flex h-12 items-center justify-center rounded-full bg-white font-medium text-black hover:bg-[#e8e8e8]">
                  Contact {person.name.split(" ")[0]}
                </Link>
              </div>

              <div className="rounded-[24px] border border-black/10 bg-white p-7">
                <p className="text-sm text-[#777]">Projects completed</p>
                <p className="mt-1 text-2xl font-semibold">{person.projects}</p>
                <div className="mt-5 border-t border-black/10 pt-5">
                  <p className="text-sm text-[#777]">Response time</p>
                  <p className="mt-1 font-medium">{person.response}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-white py-8 text-center text-sm text-[#777]">© 2026 HumanSearch · Find the right person. Get it done.</footer>
    </main>
  );
}