"use client";

import Link from "next/link";
import type { Person } from "@/lib/data";

export default function PersonCard({ person }: { person: Person }) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(0,0,0,0.10)]">
      <div className="p-7">
        <div className="flex items-start justify-between">
          <Link href={`/profile/${person.id}`} className="relative">
            <div className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-black text-[20px] font-semibold text-white">
              {person.initials}
            </div>
            {person.online && <span className="absolute bottom-0 right-0 h-[15px] w-[15px] rounded-full border-2 border-white bg-[#19c463]" />}
          </Link>

          {person.verified && (
            <span className="rounded-full bg-[#edfff4] px-3 py-1.5 text-[13px] font-medium text-[#169653]">
              ✓ Verified
            </span>
          )}
        </div>

        <Link href={`/profile/${person.id}`} className="mt-6 block text-[22px] font-semibold text-black underline decoration-1 underline-offset-2 hover:text-[#555]">
          {person.name}
        </Link>

        <p className="mt-1 text-[16px] text-[#5e7489]">{person.role}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-[#6f7780]">
          <span>📍 {person.location}</span>
          <span className="text-[#e0b52d]">★</span>
          <span className="text-[#666]">{person.rating}</span>
          <span>{person.reviews} reviews</span>
        </div>

        <p className="mt-7 min-h-[68px] text-[16px] leading-7 text-[#555]">{person.description}</p>

        <div className="mt-6 flex min-h-[40px] flex-wrap gap-2">
          {person.skills.map((item) => (
            <span key={item} className="rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] text-black">
              {item}
            </span>
          ))}
        </div>

        <div className="my-6 border-t border-black/10" />

        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="text-[13px] text-[#89909a]">Starting price</p>
            <p className="mt-1 text-[17px] font-semibold text-black">{person.price}</p>
          </div>
          <div>
            <p className="text-[13px] text-[#89909a]">Availability</p>
            <p className="mt-1 text-[16px] text-black">{person.availability}</p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <Link href={`/profile/${person.id}`} className="flex h-[50px] items-center justify-center rounded-full border border-black/15 bg-white text-[15px] font-medium text-black transition hover:bg-[#f4f4f4]">
            View profile
          </Link>
          <Link href={`/contact/${person.id}`} className="flex h-[50px] items-center justify-center rounded-full bg-black text-[15px] font-medium text-white transition hover:bg-[#222]">
            Contact
          </Link>
        </div>
      </div>

      <div className="border-t border-black/10 bg-[#fafafa] px-7 py-4">
        <p className="text-[13px] text-[#6c8195]">{person.response}</p>
      </div>
    </article>
  );
}