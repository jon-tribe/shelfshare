export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  condition: "Like New" | "Good" | "Fair" | "Well Loved";
  type: "swap" | "sell" | "both";
  price?: number;
  genre: string[];
  description: string;
  isbn: string;
  ownerId: string;
  distance: number; // km
  listedAt: string;
  pages: number;
  year: number;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  neighborhood: string;
  booksShared: number;
  rating: number;
  joinedAt: string;
  bio: string;
  interests: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participants: string[];
  bookId: string;
  messages: Message[];
  status: "pending" | "accepted" | "completed" | "declined";
}

export interface WishlistItem {
  id: string;
  type: "title" | "author" | "genre";
  value: string;
  notify: boolean;
  addedAt: string;
}

export const users: User[] = [
  {
    id: "user-1",
    name: "You",
    avatar: "https://api.dicebear.com/9.x/warm-breeze/svg?seed=Luna&backgroundColor=f5ede3",
    neighborhood: "Williamsburg, Brooklyn",
    booksShared: 23,
    rating: 4.8,
    joinedAt: "2025-06-15",
    bio: "Avid reader, coffee enthusiast. Love exchanging stories with neighbors.",
    interests: ["Literary Fiction", "Poetry", "History", "Cooking"],
  },
  {
    id: "user-2",
    name: "Maya Chen",
    avatar: "https://api.dicebear.com/9.x/warm-breeze/svg?seed=Maya&backgroundColor=e8ede6",
    neighborhood: "Greenpoint, Brooklyn",
    booksShared: 47,
    rating: 4.9,
    joinedAt: "2025-03-22",
    bio: "Neighborhood librarian at heart. Sci-fi and fantasy are my jam.",
    interests: ["Science Fiction", "Fantasy", "Graphic Novels"],
  },
  {
    id: "user-3",
    name: "James Okafor",
    avatar: "https://api.dicebear.com/9.x/warm-breeze/svg?seed=James&backgroundColor=f0e8dc",
    neighborhood: "Bushwick, Brooklyn",
    booksShared: 31,
    rating: 4.7,
    joinedAt: "2025-05-10",
    bio: "History professor who reads way too many thrillers on the side.",
    interests: ["History", "Thriller", "Biography"],
  },
  {
    id: "user-4",
    name: "Sofia Reyes",
    avatar: "https://api.dicebear.com/9.x/warm-breeze/svg?seed=Sofia&backgroundColor=e8d9c8",
    neighborhood: "Park Slope, Brooklyn",
    booksShared: 15,
    rating: 5.0,
    joinedAt: "2025-09-01",
    bio: "Mom of two. Children's books and cozy mysteries are my escape.",
    interests: ["Mystery", "Children's", "Romance"],
  },
  {
    id: "user-5",
    name: "Alex Kim",
    avatar: "https://api.dicebear.com/9.x/warm-breeze/svg?seed=Alex&backgroundColor=cdd8c8",
    neighborhood: "DUMBO, Brooklyn",
    booksShared: 52,
    rating: 4.6,
    joinedAt: "2025-01-14",
    bio: "Tech by day, bookworm by night. Always hunting for hidden gems.",
    interests: ["Technology", "Philosophy", "Literary Fiction"],
  },
];

export const books: Book[] = [
  {
    id: "book-1",
    title: "The Midnight Library",
    author: "Matt Haig",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/81tCtHFtOgL._AC_UY218_.jpg",
    condition: "Like New",
    type: "swap",
    genre: ["Literary Fiction", "Fantasy"],
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    isbn: "978-0525559474",
    ownerId: "user-2",
    distance: 0.8,
    listedAt: "2026-03-18",
    pages: 288,
    year: 2020,
  },
  {
    id: "book-2",
    title: "Project Hail Mary",
    author: "Andy Weir",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/91dSMhdIzTL._AC_UY218_.jpg",
    condition: "Good",
    type: "sell",
    price: 8,
    genre: ["Science Fiction", "Adventure"],
    description: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself are finished.",
    isbn: "978-0593135204",
    ownerId: "user-5",
    distance: 1.2,
    listedAt: "2026-03-17",
    pages: 496,
    year: 2021,
  },
  {
    id: "book-3",
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/71cS8xRA8DL._AC_UY218_.jpg",
    condition: "Like New",
    type: "both",
    price: 6,
    genre: ["Literary Fiction", "Science Fiction"],
    description: "A magnificent new novel from the Nobel laureate — a moving story of an Artificial Friend who observes the human world with wonder.",
    isbn: "978-0571364879",
    ownerId: "user-3",
    distance: 2.1,
    listedAt: "2026-03-15",
    pages: 320,
    year: 2021,
  },
  {
    id: "book-4",
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/716UqN9yKaL._AC_UY218_.jpg",
    condition: "Good",
    type: "swap",
    genre: ["Historical Fiction", "Romance"],
    description: "Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life.",
    isbn: "978-1501161933",
    ownerId: "user-4",
    distance: 3.4,
    listedAt: "2026-03-14",
    pages: 400,
    year: 2017,
  },
  {
    id: "book-5",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/71N3-2sYDRL._AC_UY218_.jpg",
    condition: "Fair",
    type: "sell",
    price: 5,
    genre: ["History", "Science", "Philosophy"],
    description: "How did our species succeed in the battle for dominance? Why did our foraging ancestors come together to create cities and kingdoms?",
    isbn: "978-0062316110",
    ownerId: "user-3",
    distance: 2.1,
    listedAt: "2026-03-13",
    pages: 464,
    year: 2015,
  },
  {
    id: "book-6",
    title: "The House in the Cerulean Sea",
    author: "TJ Klune",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/91PAXQWH-KL._AC_UY218_.jpg",
    condition: "Like New",
    type: "swap",
    genre: ["Fantasy", "Romance", "LGBTQ+"],
    description: "A magical story about a social worker who is sent to evaluate an orphanage for magical children on a remote island.",
    isbn: "978-1250217318",
    ownerId: "user-2",
    distance: 0.8,
    listedAt: "2026-03-12",
    pages: 396,
    year: 2020,
  },
  {
    id: "book-7",
    title: "Educated",
    author: "Tara Westover",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/81WojUxbbFL._AC_UY218_.jpg",
    condition: "Well Loved",
    type: "both",
    price: 4,
    genre: ["Memoir", "Biography"],
    description: "An unforgettable memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge.",
    isbn: "978-0399590504",
    ownerId: "user-5",
    distance: 1.2,
    listedAt: "2026-03-11",
    pages: 352,
    year: 2018,
  },
  {
    id: "book-8",
    title: "The Thursday Murder Club",
    author: "Richard Osman",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/91sA1DVNIFL._AC_UY218_.jpg",
    condition: "Good",
    type: "sell",
    price: 7,
    genre: ["Mystery", "Humor"],
    description: "Four unlikely friends — a former spy, a nurse, a crossword fanatic and a TV host — meet weekly to investigate unsolved murders.",
    isbn: "978-0241425442",
    ownerId: "user-4",
    distance: 3.4,
    listedAt: "2026-03-10",
    pages: 400,
    year: 2020,
  },
  {
    id: "book-9",
    title: "Piranesi",
    author: "Susanna Clarke",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/81zqoaLgIcL._AC_UY218_.jpg",
    condition: "Like New",
    type: "swap",
    genre: ["Fantasy", "Literary Fiction"],
    description: "Piranesi lives in the House. Perhaps he always has. The Beauty of the House is immeasurable; its Kindness infinite.",
    isbn: "978-1635575941",
    ownerId: "user-2",
    distance: 0.8,
    listedAt: "2026-03-09",
    pages: 272,
    year: 2020,
  },
  {
    id: "book-10",
    title: "Salt Fat Acid Heat",
    author: "Samin Nosrat",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/91MJxZIMi7L._AC_UY218_.jpg",
    condition: "Good",
    type: "both",
    price: 10,
    genre: ["Cooking", "Non-Fiction"],
    description: "Master the use of just four elements — Salt, Fat, Acid, and Heat — and anything you cook will be delicious.",
    isbn: "978-1476753836",
    ownerId: "user-3",
    distance: 2.1,
    listedAt: "2026-03-08",
    pages: 480,
    year: 2017,
  },
  {
    id: "book-11",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/71GF0d6IJaL._AC_UY218_.jpg",
    condition: "Like New",
    type: "swap",
    genre: ["Literary Fiction", "Technology"],
    description: "Two friends—often in love, but never lovers—come together as creative partners in the world of video game design.",
    isbn: "978-0593321201",
    ownerId: "user-5",
    distance: 1.2,
    listedAt: "2026-03-07",
    pages: 416,
    year: 2022,
  },
  {
    id: "book-12",
    title: "Crying in H Mart",
    author: "Michelle Zauner",
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.amazon.com/images/I/71FEJyTGNvL._AC_UY218_.jpg",
    condition: "Good",
    type: "sell",
    price: 9,
    genre: ["Memoir", "Food", "Culture"],
    description: "A deeply personal memoir about growing up Korean American, losing her mother, and forging her own identity.",
    isbn: "978-0525657743",
    ownerId: "user-4",
    distance: 3.4,
    listedAt: "2026-03-06",
    pages: 256,
    year: 2021,
  },
];

export const conversations: Conversation[] = [
  {
    id: "conv-1",
    participants: ["user-1", "user-2"],
    bookId: "book-1",
    status: "pending",
    messages: [
      {
        id: "msg-1",
        senderId: "user-1",
        text: "Hi Maya! I'd love to swap for The Midnight Library. I have a copy of Circe by Madeline Miller — would that interest you?",
        timestamp: "2026-03-18T10:30:00",
      },
      {
        id: "msg-2",
        senderId: "user-2",
        text: "Oh I've been wanting to read Circe! That sounds like a perfect swap. Where would you like to meet?",
        timestamp: "2026-03-18T11:15:00",
      },
      {
        id: "msg-3",
        senderId: "user-1",
        text: "How about the café on Bedford Ave? Saturday afternoon?",
        timestamp: "2026-03-18T11:45:00",
      },
    ],
  },
  {
    id: "conv-2",
    participants: ["user-1", "user-5"],
    bookId: "book-2",
    status: "accepted",
    messages: [
      {
        id: "msg-4",
        senderId: "user-1",
        text: "Hey Alex, I'd like to buy Project Hail Mary. Is $8 your final price?",
        timestamp: "2026-03-17T14:00:00",
      },
      {
        id: "msg-5",
        senderId: "user-5",
        text: "Yep, $8 is fair — it's in great condition. I can meet you at the park on Front St tomorrow if that works?",
        timestamp: "2026-03-17T14:30:00",
      },
      {
        id: "msg-6",
        senderId: "user-1",
        text: "Perfect, see you there at 3pm!",
        timestamp: "2026-03-17T15:00:00",
      },
      {
        id: "msg-7",
        senderId: "user-5",
        text: "Sounds good! 📚",
        timestamp: "2026-03-17T15:05:00",
      },
    ],
  },
  {
    id: "conv-3",
    participants: ["user-1", "user-4"],
    bookId: "book-4",
    status: "completed",
    messages: [
      {
        id: "msg-8",
        senderId: "user-4",
        text: "Hi! I saw you have some great books. Would you be open to swapping The Seven Husbands of Evelyn Hugo for something from your shelf?",
        timestamp: "2026-03-10T09:00:00",
      },
      {
        id: "msg-9",
        senderId: "user-1",
        text: "Absolutely! I've been wanting to read that. How about my copy of Normal People?",
        timestamp: "2026-03-10T10:30:00",
      },
      {
        id: "msg-10",
        senderId: "user-4",
        text: "Deal! Swap completed — enjoy the book! 🎉",
        timestamp: "2026-03-12T16:00:00",
      },
    ],
  },
];

export const wishlist: WishlistItem[] = [
  { id: "wish-1", type: "author", value: "Donna Tartt", notify: true, addedAt: "2026-02-15" },
  { id: "wish-2", type: "genre", value: "Poetry", notify: true, addedAt: "2026-02-20" },
  { id: "wish-3", type: "title", value: "Lessons in Chemistry", notify: true, addedAt: "2026-03-01" },
  { id: "wish-4", type: "author", value: "Ocean Vuong", notify: false, addedAt: "2026-03-05" },
  { id: "wish-5", type: "genre", value: "Cooking", notify: true, addedAt: "2026-03-10" },
];

export const genres = [
  "Literary Fiction",
  "Science Fiction",
  "Fantasy",
  "Mystery",
  "Thriller",
  "Romance",
  "Historical Fiction",
  "Horror",
  "Biography",
  "Memoir",
  "History",
  "Science",
  "Philosophy",
  "Poetry",
  "Cooking",
  "Technology",
  "Self-Help",
  "Children's",
  "Graphic Novels",
  "LGBTQ+",
  "Humor",
  "Non-Fiction",
];
