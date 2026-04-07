"use client";

export function StarDisplay({ rating, count }: { rating: number | null; count: number }) {
  if (rating === null || count === 0) {
    return <span className="text-sm text-stone-400">No ratings yet</span>;
  }

  return (
    <span className="flex items-center gap-1 text-sm">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= Math.round(rating) ? "text-yellow-500" : "text-stone-300"}
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-stone-500">
        {rating.toFixed(1)} ({count})
      </span>
    </span>
  );
}

export function StarInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className={`text-3xl transition-colors ${
            star <= value ? "text-yellow-500" : "text-stone-300"
          } hover:text-yellow-400`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
