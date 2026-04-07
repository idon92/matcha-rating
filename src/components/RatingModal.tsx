"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { StarInput } from "./Stars";
import type { Shop } from "@/lib/types";

interface Props {
  shop: Shop;
  userId: string;
  existingScore?: number;
  existingReview?: string;
  onClose: () => void;
  onSaved: () => void;
}

export default function RatingModal({
  shop,
  userId,
  existingScore,
  existingReview,
  onClose,
  onSaved,
}: Props) {
  const [score, setScore] = useState(existingScore ?? 0);
  const [review, setReview] = useState(existingReview ?? "");
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (score === 0) return;
    setSaving(true);

    // Upsert: if user already rated this shop, update it
    const { error } = await supabase.from("ratings").upsert(
      {
        user_id: userId,
        shop_id: shop.id,
        score,
        review: review || null,
      },
      { onConflict: "user_id,shop_id" }
    );

    setSaving(false);
    if (!error) {
      onSaved();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">{shop.name}</h2>
            <p className="text-sm text-stone-500">{shop.neighborhood}</p>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Your rating</label>
            <StarInput value={score} onChange={setScore} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Notes <span className="text-stone-400">(optional)</span>
            </label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={3}
              placeholder="How was the matcha?"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={score === 0 || saving}
              className="rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800 disabled:opacity-50 transition-colors"
            >
              {saving ? "Saving..." : "Save Rating"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
