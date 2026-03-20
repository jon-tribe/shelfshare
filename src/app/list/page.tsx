"use client";

import { useState } from "react";
import { genres } from "@/data/mock";

export default function ListBookPage() {
  const [listingType, setListingType] = useState<"swap" | "sell" | "both">("swap");
  const [condition, setCondition] = useState("Good");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-sage-100 flex items-center justify-center mx-auto mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#5A7A4E" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="font-serif text-3xl font-bold text-warm-800">Book Listed!</h1>
        <p className="text-warm-500 mt-2">
          Your book is now visible to neighbors in your area. You&apos;ll be notified when someone is interested.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 px-6 py-3 bg-terra hover:bg-terra-dark text-white text-sm font-semibold rounded-xl transition-colors"
        >
          List Another Book
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-6 md:py-10">
      <h1 className="font-serif text-3xl font-bold text-warm-800">List a Book</h1>
      <p className="text-warm-500 text-sm mt-1">Share a book with your neighborhood.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="mt-8 space-y-6"
      >
        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">Book Photo</label>
          <div className="border-2 border-dashed border-warm-200 rounded-2xl p-8 text-center hover:border-terra/40 transition-colors cursor-pointer bg-white">
            <div className="w-14 h-14 rounded-2xl bg-warm-100 flex items-center justify-center mx-auto mb-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9C7A52" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <p className="text-warm-600 text-sm font-medium">Tap to upload a photo</p>
            <p className="text-warm-400 text-xs mt-1">or drag and drop here</p>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">Title *</label>
          <input
            type="text"
            required
            placeholder="e.g. The Great Gatsby"
            className="w-full px-4 py-3 rounded-xl bg-white border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra/50"
          />
        </div>

        {/* Author */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">Author *</label>
          <input
            type="text"
            required
            placeholder="e.g. F. Scott Fitzgerald"
            className="w-full px-4 py-3 rounded-xl bg-white border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra/50"
          />
        </div>

        {/* ISBN */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">ISBN</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="978-0-000-00000-0"
              className="flex-1 px-4 py-3 rounded-xl bg-white border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra/50"
            />
            <button
              type="button"
              className="px-4 py-3 bg-warm-100 hover:bg-warm-200 text-warm-700 text-sm font-medium rounded-xl transition-colors flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <line x1="2" y1="8" x2="22" y2="8" />
              </svg>
              Scan
            </button>
          </div>
          <p className="text-warm-400 text-xs mt-1">Optional — helps others find your book</p>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">Condition *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["Like New", "Good", "Fair", "Well Loved"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCondition(c)}
                className={`py-2.5 rounded-xl text-xs font-semibold transition-colors border ${
                  condition === c
                    ? "bg-warm-800 text-white border-warm-800"
                    : "bg-white text-warm-600 border-warm-200 hover:border-warm-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Listing Type */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">I want to... *</label>
          <div className="grid grid-cols-3 gap-2">
            {([
              { value: "swap", label: "Swap", desc: "Trade for another book" },
              { value: "sell", label: "Sell", desc: "Set a price" },
              { value: "both", label: "Either", desc: "Swap or sell" },
            ] as const).map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setListingType(t.value)}
                className={`p-3 rounded-xl text-center transition-colors border ${
                  listingType === t.value
                    ? "bg-terra text-white border-terra"
                    : "bg-white text-warm-600 border-warm-200 hover:border-terra/40"
                }`}
              >
                <div className="text-sm font-semibold">{t.label}</div>
                <div className={`text-[10px] mt-0.5 ${listingType === t.value ? "text-white/80" : "text-warm-400"}`}>
                  {t.desc}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Price (conditional) */}
        {(listingType === "sell" || listingType === "both") && (
          <div>
            <label className="block text-sm font-semibold text-warm-700 mb-2">Price ($) *</label>
            <input
              type="number"
              required
              min="1"
              max="100"
              placeholder="e.g. 8"
              className="w-full px-4 py-3 rounded-xl bg-white border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra/50"
            />
          </div>
        )}

        {/* Genre */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">Genre(s)</label>
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => toggleGenre(g)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  selectedGenres.includes(g)
                    ? "bg-warm-800 text-white border-warm-800"
                    : "bg-white text-warm-600 border-warm-200 hover:border-warm-400"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-warm-700 mb-2">Notes</label>
          <textarea
            rows={3}
            placeholder="Any details about the book's condition, edition, or what you'd like in a swap..."
            className="w-full px-4 py-3 rounded-xl bg-white border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra/50 resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-4 bg-terra hover:bg-terra-dark text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-terra/20"
        >
          List This Book
        </button>
      </form>
    </div>
  );
}
