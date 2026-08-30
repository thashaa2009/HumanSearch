 "use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Header() {
  const supabase = useMemo(() => createClient(), []);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getUser().then(({ data }) => {
      if (mounted) setUserEmail(data.user?.email ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setUserEmail(session?.user?.email ?? null);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase]);

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <header className="border-b border-black/10 bg-white">
      <div className="mx-auto flex h-[92px] max-w-[1360px] items-center justify-between px-6 md:px-8">
        <Link href="/" className="text-[28px] font-bold tracking-[-1.5px] text-black">
          HumanSearch
        </Link>

        <nav className="hidden items-center gap-11 md:flex">
          <Link href="/#discover" className="text-[16px] text-black transition hover:text-[#555]">Discover</Link>
          <Link href="/#how-it-works" className="text-[16px] text-black transition hover:text-[#555]">How it works</Link>
          <Link href="/#about" className="text-[16px] text-black transition hover:text-[#555]">About</Link>
        </nav>

        <div className="flex items-center gap-4 md:gap-7">
          {userEmail ? (
            <>
              <Link
                href="/profile"
                className="max-w-[180px] truncate text-sm text-[#222] underline-offset-4 hover:underline"
                title="Open your profile"
              >
                {userEmail}
              </Link>
              <Link href="/profile" className="hidden text-[16px] text-black hover:text-[#555] sm:block">
                My Profile
              </Link>
              <button onClick={logout} className="text-[16px] text-black hover:text-[#555]">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-[16px] text-black transition hover:text-[#555]">Log in</Link>
              <Link href="/signup" className="rounded-full bg-black px-7 py-3 text-[15px] font-medium text-white transition hover:bg-[#222]">
                Join
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
