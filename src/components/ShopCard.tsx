"use client";

import { StarDisplay } from "./Stars";
import type { ShopWithRating } from "@/lib/types";

const TYPE_BADGE: Record<string, string> = {
  matcha: "bg-green-100 text-green-800",
  coffee: "bg-amber-100 text-amber-800",
  both: "bg-teal-100 text-teal-800",
};

export default function ShopCard({
  shop,
  onRate,
}: {
  shop: ShopWithRating;
  onRate: () => void;
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold truncate">{shop.name}</h3>
          <p className="text-sm text-stone-500">{shop.neighborhood}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${TYPE_BADGE[shop.type]}`}
        >
          {shop.type}
        </span>
      </div>

      <p className="mt-2 text-sm text-stone-600">{shop.address}</p>
      <p className="mt-1 text-xs text-stone-400">{shop.hours}</p>
      {shop.note && (
        <p className="mt-2 text-sm italic text-stone-500">{shop.note}</p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <StarDisplay rating={shop.avg_rating} count={shop.rating_count} />
        <button
          onClick={onRate}
          className="rounded-lg bg-green-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-800 transition-colors"
        >
          Rate
        </button>
      </div>
    </div>
  );
}
