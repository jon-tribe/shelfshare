"use client";

import { useState } from "react";
import { wishlist as initialWishlist, genres, books, type WishlistItem } from "@/data/mock";
import BookCard from "@/components/BookCard";

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>(initialWishlist);
  const [addType, setAddType] = useState<"title" | "author" | "genre">("title");
  const [addValue, setAddValue] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const toggleNotify = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, notify: !item.notify } : item))
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const addItem = () => {
    if (!addValue.trim()) return;
    const newItem: WishlistItem = {
      id: `wish-${Date.now()}`,
      type: addType,
      value: addValue.trim(),
      notify: true,
      addedAt: new Date().toISOString().split("T")[0],
    };
    setItems((prev) => [...prev, newItem]);
    setAddValue("");
    setShowAddForm(false);
  };

  // Find matches from current books
  const matches = books.filter((book) =>
    items.some((item) => {
      if (!item.notify) return false;
      if (item.type === "genre") return book.genre.includes(item.value);
      if (item.type === "author") return book.author.toLowerCase().includes(item.value.toLowerCase());
      if (item.type === "title") return book.title.toLowerCase().includes(item.value.toLowerCase());
      return false;
    })
  );

  return (
    <div className="max-w-4xl mx-auto px-5 py-6 md:py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-warm-800">Wishlist & Alerts</h1>
          <p className="text-warm-500 text-sm mt-1">
            Get notified when books you want appear in your neighborhood.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2.5 bg-terra hover:bg-terra-dark text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-1.5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="bg-white rounded-2xl border border-warm-100 p-5 mb-6 shadow-sm animate-fade-up">
          <h3 className="font-serif text-lg font-bold text-warm-800 mb-4">Add to Wishlist</h3>
          <div className="flex gap-2 mb-4">
            {(["title", "author", "genre"] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setAddType(t);
                  setAddValue("");
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  addType === t
                    ? "bg-warm-800 text-white"
                    : "bg-warm-100 text-warm-600 hover:bg-warm-200"
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {addType === "genre" ? (
            <div className="flex flex-wrap gap-2 mb-4">
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => setAddValue(g)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    addValue === g
                      ? "bg-warm-800 text-white border-warm-800"
                      : "bg-white text-warm-600 border-warm-200 hover:border-warm-400"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          ) : (
            <input
              type="text"
              value={addValue}
              onChange={(e) => setAddValue(e.target.value)}
              placeholder={addType === "title" ? "Book title..." : "Author name..."}
              className="w-full px-4 py-3 rounded-xl bg-cream border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30 mb-4"
              onKeyDown={(e) => e.key === "Enter" && addItem()}
            />
          )}

          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-warm-500 text-sm font-medium hover:text-warm-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={addItem}
              disabled={!addValue.trim()}
              className="px-5 py-2 bg-terra hover:bg-terra-dark disabled:bg-warm-200 disabled:text-warm-400 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      )}

      {/* Wishlist Items */}
      <div className="space-y-2 mb-10">
        {items.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-warm-100">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="font-serif text-lg text-warm-700">Your wishlist is empty</h3>
            <p className="text-warm-500 text-sm mt-1">
              Add titles, authors, or genres to get notified when they appear nearby.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 bg-white rounded-xl border border-warm-100 group"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                    item.type === "author"
                      ? "bg-terra/10 text-terra"
                      : item.type === "genre"
                      ? "bg-sage-100 text-sage-600"
                      : "bg-warm-100 text-warm-700"
                  }`}
                >
                  {item.type === "author" ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  ) : item.type === "genre" ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  )}
                </span>
                <div>
                  <h4 className="text-warm-800 text-sm font-semibold">{item.value}</h4>
                  <p className="text-warm-400 text-xs capitalize">{item.type}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => removeItem(item.id)}
                  className="opacity-0 group-hover:opacity-100 text-warm-400 hover:text-red-500 transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
                <button
                  onClick={() => toggleNotify(item.id)}
                  className={`w-10 h-5 rounded-full transition-colors ${
                    item.notify ? "bg-sage-400" : "bg-warm-200"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white shadow-sm mt-0.5 transition-transform ${
                      item.notify ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Matches Section */}
      {matches.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-sage-400 animate-pulse" />
            <h2 className="font-serif text-xl font-bold text-warm-800">
              Matches Found ({matches.length})
            </h2>
          </div>
          <p className="text-warm-500 text-sm mb-4">
            These books in your area match your wishlist interests.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {matches.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
