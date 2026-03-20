"use client";

import Link from "next/link";
import type { Book } from "@/data/mock";
import { users } from "@/data/mock";

function ConditionBadge({ condition }: { condition: Book["condition"] }) {
  const colors: Record<string, string> = {
    "Like New": "bg-sage-100 text-sage-600",
    Good: "bg-warm-100 text-warm-600",
    Fair: "bg-warm-200 text-warm-700",
    "Well Loved": "bg-parchment text-warm-500",
  };
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${colors[condition]}`}>
      {condition}
    </span>
  );
}

function TypeBadge({ type, price }: { type: Book["type"]; price?: number }) {
  if (type === "swap") {
    return (
      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sage-100 text-sage-600 border border-sage-200">
        Swap
      </span>
    );
  }
  if (type === "sell") {
    return (
      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-terra/10 text-terra-dark border border-terra/20">
        ${price}
      </span>
    );
  }
  return (
    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-warm-100 text-warm-700 border border-warm-200">
      Swap / ${price}
    </span>
  );
}

export default function BookCard({ book }: { book: Book }) {
  const owner = users.find((u) => u.id === book.ownerId);

  return (
    <Link href={`/book/${book.id}`} className="block">
      <div className="book-card bg-white rounded-2xl overflow-hidden shadow-sm border border-warm-100">
        {/* Cover Image */}
        <div className="relative h-48 bg-gradient-to-br from-parchment to-warm-100 flex items-center justify-center p-4">
          <div className="absolute top-3 right-3 z-10">
            <TypeBadge type={book.type} price={book.price} />
          </div>
          <div className="relative h-full aspect-[2/3] rounded-md overflow-hidden shadow-lg">
            <img
              src={book.cover}
              alt={book.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Info */}
        <div className="p-3.5">
          <h3 className="font-serif font-bold text-warm-900 text-[15px] leading-tight line-clamp-1">
            {book.title}
          </h3>
          <p className="text-warm-500 text-xs mt-0.5">{book.author}</p>

          <div className="flex items-center justify-between mt-2.5">
            <ConditionBadge condition={book.condition} />
            <div className="flex items-center gap-1 text-warm-400">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-[11px]">{book.distance} km</span>
            </div>
          </div>

          {owner && (
            <div className="flex items-center gap-2 mt-2.5 pt-2.5 border-t border-warm-100">
              <img
                src={owner.avatar}
                alt={owner.name}
                className="w-5 h-5 rounded-full bg-warm-100"
              />
              <span className="text-[11px] text-warm-500">{owner.name}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
