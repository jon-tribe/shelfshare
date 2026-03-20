"use client";

import { useState, useMemo } from "react";
import BookCard from "@/components/BookCard";
import { books, genres } from "@/data/mock";

const sortOptions = [
  { value: "nearest", label: "Nearest" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low" },
  { value: "price-high", label: "Price: High" },
];

const typeFilters = [
  { value: "all", label: "All" },
  { value: "swap", label: "Swap" },
  { value: "sell", label: "Buy" },
  { value: "both", label: "Both" },
];

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("nearest");

  const filtered = useMemo(() => {
    let result = [...books];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.isbn.includes(q)
      );
    }

    if (selectedGenre !== "All") {
      result = result.filter((b) => b.genre.includes(selectedGenre));
    }

    if (selectedType !== "all") {
      result = result.filter((b) => b.type === selectedType);
    }

    switch (sortBy) {
      case "nearest":
        result.sort((a, b) => a.distance - b.distance);
        break;
      case "newest":
        result.sort((a, b) => new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime());
        break;
      case "price-low":
        result.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        break;
      case "price-high":
        result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
    }

    return result;
  }, [search, selectedGenre, selectedType, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-6 md:py-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-warm-800">Browse Books</h1>
        <p className="text-warm-500 text-sm mt-1">
          {filtered.length} books available near Williamsburg, Brooklyn
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, author, or ISBN..."
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30 focus:border-terra/50"
        />
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Type Filter */}
        <div className="flex gap-2">
          {typeFilters.map((t) => (
            <button
              key={t.value}
              onClick={() => setSelectedType(t.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedType === t.value
                  ? "bg-terra text-white"
                  : "bg-white border border-warm-200 text-warm-600 hover:border-terra/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="ml-auto px-3 py-1.5 rounded-lg bg-white border border-warm-200 text-warm-600 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-terra/30"
        >
          {sortOptions.map((s) => (
            <option key={s.value} value={s.value}>
              Sort: {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Genre Pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 -mx-5 px-5 scrollbar-hide">
        <button
          onClick={() => setSelectedGenre("All")}
          className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            selectedGenre === "All"
              ? "bg-warm-800 text-white"
              : "bg-white border border-warm-200 text-warm-600 hover:border-warm-400"
          }`}
        >
          All Genres
        </button>
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setSelectedGenre(g)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              selectedGenre === g
                ? "bg-warm-800 text-white"
                : "bg-white border border-warm-200 text-warm-600 hover:border-warm-400"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">📚</div>
          <h3 className="font-serif text-xl text-warm-700">No books found</h3>
          <p className="text-warm-500 text-sm mt-1">Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
