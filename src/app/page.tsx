"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Header from "@/components/Header";
import ShopCard from "@/components/ShopCard";
import MapView from "@/components/MapView";
import RatingModal from "@/components/RatingModal";
import type { ShopWithRating } from "@/lib/types";

type ViewMode = "list" | "map";
type TypeFilter = "all" | "matcha" | "coffee" | "both";
type SortBy = "name" | "rating";

export default function HomePage() {
  const supabase = createClient();
  const router = useRouter();

  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [shops, setShops] = useState<ShopWithRating[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewMode>("list");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [ratingShop, setRatingShop] = useState<ShopWithRating | null>(null);

  // Check auth
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push("/login");
      } else {
        setUser({ id: user.id, email: user.email ?? "" });
      }
    });
  }, [router, supabase.auth]);

  // Fetch shops with ratings
  const fetchShops = useCallback(async () => {
    const { data: shopRows } = await supabase.from("shops").select("*");
    if (!shopRows) return;

    const { data: ratingRows } = await supabase.from("ratings").select("*");

    const shopsWithRatings: ShopWithRating[] = shopRows.map((shop) => {
      const shopRatings = (ratingRows ?? []).filter((r) => r.shop_id === shop.id);
      const avg =
        shopRatings.length > 0
          ? shopRatings.reduce((sum, r) => sum + r.score, 0) / shopRatings.length
          : null;
      return {
        ...shop,
        avg_rating: avg,
        rating_count: shopRatings.length,
      };
    });

    setShops(shopsWithRatings);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (user) fetchShops();
  }, [user, fetchShops]);

  // Filter and sort
  const filtered = shops
    .filter((s) => typeFilter === "all" || s.type === typeFilter)
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return (b.avg_rating ?? 0) - (a.avg_rating ?? 0);
    });

  if (!user || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-stone-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header userEmail={user.email} />

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Controls */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {/* View toggle */}
          <div className="flex rounded-lg border border-stone-300 overflow-hidden">
            <button
              onClick={() => setView("list")}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                view === "list"
                  ? "bg-green-700 text-white"
                  : "bg-white text-stone-600 hover:bg-stone-100"
              }`}
            >
              List
            </button>
            <button
              onClick={() => setView("map")}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                view === "map"
                  ? "bg-green-700 text-white"
                  : "bg-white text-stone-600 hover:bg-stone-100"
              }`}
            >
              Map
            </button>
          </div>

          {/* Type filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm focus:border-green-500 focus:outline-none"
          >
            <option value="all">All types</option>
            <option value="matcha">Matcha</option>
            <option value="coffee">Coffee</option>
            <option value="both">Both</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm focus:border-green-500 focus:outline-none"
          >
            <option value="name">Sort by name</option>
            <option value="rating">Sort by rating</option>
          </select>

          <span className="ml-auto text-sm text-stone-400">
            {filtered.length} shop{filtered.length !== 1 && "s"}
          </span>
        </div>

        {/* Content */}
        {view === "list" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((shop) => (
              <ShopCard
                key={shop.id}
                shop={shop}
                onRate={() => setRatingShop(shop)}
              />
            ))}
          </div>
        ) : (
          <MapView shops={filtered} onRate={(shop) => setRatingShop(shop)} />
        )}
      </main>

      {/* Rating modal */}
      {ratingShop && (
        <RatingModal
          shop={ratingShop}
          userId={user.id}
          onClose={() => setRatingShop(null)}
          onSaved={() => {
            setRatingShop(null);
            fetchShops();
          }}
        />
      )}
    </div>
  );
}
