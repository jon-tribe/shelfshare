"use client";

import { use } from "react";
import Link from "next/link";
import { books, users } from "@/data/mock";
import BookCard from "@/components/BookCard";

export default function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-20 text-center">
        <h1 className="font-serif text-2xl text-warm-800">Book not found</h1>
        <Link href="/browse" className="text-terra mt-4 inline-block hover:underline">
          ← Back to Browse
        </Link>
      </div>
    );
  }

  const owner = users.find((u) => u.id === book.ownerId)!;
  const similarBooks = books
    .filter((b) => b.id !== book.id && b.genre.some((g) => book.genre.includes(g)))
    .slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-5 py-6 md:py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-warm-500 mb-6">
        <Link href="/browse" className="hover:text-terra transition-colors">Browse</Link>
        <span>/</span>
        <span className="text-warm-700">{book.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-8">
        {/* Cover Column */}
        <div>
          <div className="bg-gradient-to-br from-parchment to-warm-100 rounded-2xl p-8 flex items-center justify-center">
            <div className="w-48 aspect-[2/3] rounded-lg overflow-hidden shadow-xl">
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Owner Card */}
          <div className="bg-white rounded-2xl border border-warm-100 p-5 mt-4 shadow-sm">
            <div className="flex items-center gap-3">
              <img src={owner.avatar} alt={owner.name} className="w-12 h-12 rounded-full bg-warm-100" />
              <div>
                <h4 className="font-semibold text-warm-800 text-sm">{owner.name}</h4>
                <p className="text-warm-500 text-xs">{owner.neighborhood}</p>
              </div>
            </div>
            <div className="flex gap-4 mt-3 pt-3 border-t border-warm-100">
              <div className="text-center">
                <div className="font-serif font-bold text-warm-800">{owner.booksShared}</div>
                <div className="text-[10px] text-warm-500">Shared</div>
              </div>
              <div className="text-center">
                <div className="font-serif font-bold text-warm-800">{owner.rating}</div>
                <div className="text-[10px] text-warm-500">Rating</div>
              </div>
              <div className="text-center">
                <div className="font-serif font-bold text-warm-800">{book.distance} km</div>
                <div className="text-[10px] text-warm-500">Away</div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Column */}
        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            {book.genre.map((g) => (
              <span key={g} className="px-3 py-1 bg-warm-100 text-warm-600 text-xs font-medium rounded-full">
                {g}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-3xl md:text-4xl font-bold text-warm-900 leading-tight">
            {book.title}
          </h1>
          <p className="text-warm-500 text-lg mt-1">by {book.author}</p>

          {/* Meta row */}
          <div className="flex flex-wrap gap-4 mt-5">
            <div className="flex items-center gap-2 text-sm">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                book.condition === "Like New" ? "bg-sage-100 text-sage-600" :
                book.condition === "Good" ? "bg-warm-100 text-warm-600" :
                "bg-parchment text-warm-500"
              }`}>
                {book.condition}
              </span>
            </div>
            <div className="text-sm text-warm-500">{book.pages} pages</div>
            <div className="text-sm text-warm-500">Published {book.year}</div>
            <div className="text-sm text-warm-400">ISBN: {book.isbn}</div>
          </div>

          {/* Price / Swap Info */}
          <div className="mt-6 p-5 bg-white rounded-2xl border border-warm-100 shadow-sm">
            <div className="flex items-center gap-4">
              {(book.type === "swap" || book.type === "both") && (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5A7A4E" strokeWidth="2">
                      <path d="M17 1l4 4-4 4" />
                      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                      <path d="M7 23l-4-4 4-4" />
                      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-sage-600 text-sm">Available for Swap</div>
                    <div className="text-warm-500 text-xs">Offer a book in return</div>
                  </div>
                </div>
              )}
              {(book.type === "sell" || book.type === "both") && (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-terra/10 flex items-center justify-center">
                    <span className="font-serif font-bold text-terra text-lg">${book.price}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-terra-dark text-sm">Buy for ${book.price}</div>
                    <div className="text-warm-500 text-xs">Cash or Venmo</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-5">
            {(book.type === "swap" || book.type === "both") && (
              <Link
                href={`/messages?book=${book.id}&action=swap`}
                className="flex-1 py-3.5 bg-sage-500 hover:bg-sage-600 text-white text-sm font-semibold rounded-xl transition-colors text-center"
              >
                Request Swap
              </Link>
            )}
            {(book.type === "sell" || book.type === "both") && (
              <Link
                href={`/messages?book=${book.id}&action=buy`}
                className="flex-1 py-3.5 bg-terra hover:bg-terra-dark text-white text-sm font-semibold rounded-xl transition-colors text-center"
              >
                Buy for ${book.price}
              </Link>
            )}
          </div>

          {/* Description */}
          <div className="mt-8">
            <h3 className="font-serif text-lg font-bold text-warm-800 mb-2">About this book</h3>
            <p className="text-warm-600 text-sm leading-relaxed">{book.description}</p>
          </div>
        </div>
      </div>

      {/* Similar Books */}
      {similarBooks.length > 0 && (
        <section className="mt-12 pt-8 border-t border-warm-200">
          <h2 className="font-serif text-2xl font-bold text-warm-800 mb-6">Similar Books Nearby</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {similarBooks.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
