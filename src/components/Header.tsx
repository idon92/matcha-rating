"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Header({ userEmail }: { userEmail: string }) {
  const supabase = createClient();
  const router = useRouter();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <header className="border-b border-stone-200 bg-white px-4 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-xl font-bold text-green-800">Matcha Map</h1>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-stone-500">{userEmail}</span>
          <button
            onClick={handleSignOut}
            className="rounded-md border border-stone-300 px-3 py-1.5 text-stone-600 hover:bg-stone-100 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
