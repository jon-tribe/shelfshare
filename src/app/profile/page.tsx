"use client";

import { useState } from "react";
import Link from "next/link";
import { users, books, conversations, wishlist } from "@/data/mock";
import BookCard from "@/components/BookCard";

const tabs = ["My Books", "Active Swaps", "Wishlist", "Settings"];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("My Books");
  const user = users[0]; // Current user
  const myBooks = books.filter((b) => b.ownerId === "user-1");
  const activeConvos = conversations.filter(
    (c) => c.participants.includes("user-1") && c.status !== "completed"
  );
  const completedConvos = conversations.filter(
    (c) => c.participants.includes("user-1") && c.status === "completed"
  );

  return (
    <div className="max-w-6xl mx-auto px-5 py-6 md:py-10">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-warm-100 p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-2xl bg-warm-100"
          />
          <div className="flex-1">
            <h1 className="font-serif text-2xl font-bold text-warm-800">{user.name}</h1>
            <p className="text-warm-500 text-sm flex items-center gap-1 mt-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {user.neighborhood}
            </p>
            <p className="text-warm-500 text-xs mt-2">{user.bio}</p>
          </div>
        </div>

        <div className="flex gap-6 mt-5 pt-5 border-t border-warm-100">
          <div className="text-center">
            <div className="font-serif text-xl font-bold text-warm-800">{user.booksShared}</div>
            <div className="text-xs text-warm-500">Books Shared</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-xl font-bold text-warm-800">{user.rating}</div>
            <div className="text-xs text-warm-500">Rating</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-xl font-bold text-warm-800">{completedConvos.length}</div>
            <div className="text-xs text-warm-500">Swaps Done</div>
          </div>
        </div>

        {/* Interests */}
        <div className="flex flex-wrap gap-2 mt-4">
          {user.interests.map((i) => (
            <span key={i} className="px-3 py-1 bg-warm-100 text-warm-600 text-xs font-medium rounded-full">
              {i}
            </span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mt-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab
                ? "bg-warm-800 text-white"
                : "text-warm-500 hover:bg-warm-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "My Books" && (
          <>
            {myBooks.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-warm-100">
                <div className="text-4xl mb-3">📖</div>
                <h3 className="font-serif text-lg text-warm-700">No books listed yet</h3>
                <p className="text-warm-500 text-sm mt-1">Share your first book with the neighborhood!</p>
                <Link
                  href="/list"
                  className="inline-block mt-4 px-5 py-2.5 bg-terra text-white text-sm font-semibold rounded-xl hover:bg-terra-dark transition-colors"
                >
                  List a Book
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {myBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            )}
            <Link
              href="/list"
              className="block mt-4 w-full py-3 border-2 border-dashed border-warm-200 rounded-xl text-warm-500 text-sm font-medium text-center hover:border-terra/40 hover:text-terra transition-colors"
            >
              + List Another Book
            </Link>
          </>
        )}

        {activeTab === "Active Swaps" && (
          <div className="space-y-3">
            {activeConvos.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-warm-100">
                <h3 className="font-serif text-lg text-warm-700">No active swaps</h3>
                <p className="text-warm-500 text-sm mt-1">Browse books to start a swap!</p>
              </div>
            ) : (
              activeConvos.map((conv) => {
                const book = books.find((b) => b.id === conv.bookId)!;
                const otherUser = users.find(
                  (u) => u.id === conv.participants.find((p) => p !== "user-1")
                )!;
                return (
                  <Link
                    key={conv.id}
                    href={`/messages?conv=${conv.id}`}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-warm-100 hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-16 rounded-md overflow-hidden bg-warm-100 shrink-0">
                      <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-warm-800 text-sm truncate">{book.title}</h4>
                      <p className="text-warm-500 text-xs">with {otherUser.name}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      conv.status === "pending" ? "bg-warm-100 text-warm-600" :
                      conv.status === "accepted" ? "bg-sage-100 text-sage-600" :
                      "bg-terra/10 text-terra"
                    }`}>
                      {conv.status}
                    </span>
                  </Link>
                );
              })
            )}
          </div>
        )}

        {activeTab === "Wishlist" && (
          <div>
            <div className="space-y-2">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 bg-white rounded-xl border border-warm-100"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      item.type === "author" ? "bg-terra/10 text-terra" :
                      item.type === "genre" ? "bg-sage-100 text-sage-600" :
                      "bg-warm-100 text-warm-700"
                    }`}>
                      {item.type === "author" ? "A" : item.type === "genre" ? "G" : "T"}
                    </span>
                    <div>
                      <h4 className="text-warm-800 text-sm font-semibold">{item.value}</h4>
                      <p className="text-warm-400 text-xs capitalize">{item.type}</p>
                    </div>
                  </div>
                  <div className={`w-8 h-5 rounded-full transition-colors cursor-pointer ${
                    item.notify ? "bg-sage-400" : "bg-warm-200"
                  }`}>
                    <div className={`w-4 h-4 rounded-full bg-white shadow-sm mt-0.5 transition-transform ${
                      item.notify ? "translate-x-3.5" : "translate-x-0.5"
                    }`} />
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/wishlist"
              className="block mt-4 text-center text-terra text-sm font-medium hover:underline"
            >
              Manage Full Wishlist →
            </Link>
          </div>
        )}

        {activeTab === "Settings" && (
          <div className="bg-white rounded-2xl border border-warm-100 p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-warm-700 mb-2">Neighborhood</label>
              <input
                type="text"
                defaultValue={user.neighborhood}
                className="w-full px-4 py-3 rounded-xl bg-cream border border-warm-200 text-warm-800 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-warm-700 mb-2">Search Radius</label>
              <select className="w-full px-4 py-3 rounded-xl bg-cream border border-warm-200 text-warm-800 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30">
                <option>1 km</option>
                <option>2 km</option>
                <option selected>5 km</option>
                <option>10 km</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-warm-700 mb-2">Notifications</label>
              <div className="space-y-3">
                {["New wishlist matches", "Swap requests", "Messages", "Weekly digest"].map((n) => (
                  <div key={n} className="flex items-center justify-between">
                    <span className="text-warm-600 text-sm">{n}</span>
                    <div className="w-10 h-5 rounded-full bg-sage-400 cursor-pointer">
                      <div className="w-4 h-4 rounded-full bg-white shadow-sm mt-0.5 translate-x-5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
