import Link from "next/link";
import BookCard from "@/components/BookCard";
import { books, genres } from "@/data/mock";

export default function HomePage() {
  const featuredBooks = books.slice(0, 6);
  const nearbyBooks = [...books].sort((a, b) => a.distance - b.distance).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-warm-800 via-warm-700 to-warm-900 animate-gradient" />
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="bookpattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <rect x="5" y="8" width="8" height="44" rx="1" fill="white" opacity="0.3" />
                <rect x="16" y="4" width="10" height="48" rx="1" fill="white" opacity="0.2" />
                <rect x="29" y="10" width="7" height="42" rx="1" fill="white" opacity="0.25" />
                <rect x="39" y="6" width="9" height="46" rx="1" fill="white" opacity="0.15" />
                <rect x="51" y="12" width="6" height="40" rx="1" fill="white" opacity="0.2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#bookpattern)" />
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto px-5 pt-12 pb-16 md:pt-24 md:pb-28">
          {/* Mobile Logo */}
          <div className="flex items-center gap-2 mb-8 md:hidden">
            <div className="w-9 h-9 bg-white/15 backdrop-blur rounded-lg flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <span className="font-serif text-xl font-bold text-white tracking-tight">ShelfSwap</span>
          </div>

          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-[1.1] animate-fade-up">
              Your neighborhood
              <br />
              <span className="text-terra" style={{ color: "#E8A87C" }}>bookshelf</span>, digitized.
            </h1>
            <p className="text-warm-200 text-lg md:text-xl mt-4 leading-relaxed animate-fade-up animate-delay-1 max-w-lg">
              Swap and discover books with neighbors. Build community one page at a time.
            </p>

            {/* Search Bar */}
            <div className="mt-8 animate-fade-up animate-delay-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search by title, author, or ISBN..."
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/95 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/50 shadow-lg"
                  />
                </div>
                <Link
                  href="/browse"
                  className="px-6 py-3.5 bg-terra hover:bg-terra-dark text-white text-sm font-semibold rounded-xl transition-colors shadow-lg text-center"
                >
                  Explore Nearby
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10 animate-fade-up animate-delay-3">
              {[
                { n: "168", label: "Books available" },
                { n: "42", label: "Neighbors active" },
                { n: "89", label: "Swaps this month" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl font-bold text-white">{stat.n}</div>
                  <div className="text-warm-300 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-warm-800 text-center">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            {
              icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C47A5A" strokeWidth="1.5">
                  <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              ),
              title: "List Your Books",
              desc: "Add books you'd like to swap or sell. Snap a photo, set your terms, and you're live.",
            },
            {
              icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C47A5A" strokeWidth="1.5">
                  <path d="M17 1l4 4-4 4" />
                  <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  <path d="M7 23l-4-4 4-4" />
                  <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
              ),
              title: "Match & Connect",
              desc: "Browse nearby shelves, find what you want, and message the owner to arrange a swap.",
            },
            {
              icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C47A5A" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              ),
              title: "Build Community",
              desc: "Get personalized recommendations. Get notified when books you want appear nearby.",
            },
          ].map((step, i) => (
            <div
              key={step.title}
              className="bg-white rounded-2xl p-6 border border-warm-100 shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-warm-100 flex items-center justify-center mx-auto">
                {step.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-warm-800 mt-4">{step.title}</h3>
              <p className="text-warm-500 text-sm mt-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closest to You */}
      <section className="max-w-6xl mx-auto px-5 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl font-bold text-warm-800">Closest to You</h2>
          <Link href="/browse" className="text-terra text-sm font-medium hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {nearbyBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Browse by Genre */}
      <section className="max-w-6xl mx-auto px-5 py-8">
        <h2 className="font-serif text-2xl font-bold text-warm-800 mb-6">Browse by Genre</h2>
        <div className="flex flex-wrap gap-2">
          {genres.slice(0, 12).map((genre) => (
            <Link
              key={genre}
              href={`/browse?genre=${encodeURIComponent(genre)}`}
              className="px-4 py-2 bg-white border border-warm-200 rounded-full text-sm text-warm-600 hover:border-terra hover:text-terra hover:bg-terra/5 transition-colors"
            >
              {genre}
            </Link>
          ))}
        </div>
      </section>

      {/* Recently Listed */}
      <section className="max-w-6xl mx-auto px-5 py-8 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl font-bold text-warm-800">Recently Listed</h2>
          <Link href="/browse" className="text-terra text-sm font-medium hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}
