"use client";

import { useState } from "react";
import { conversations, books, users } from "@/data/mock";

export default function MessagesPage() {
  const [selectedConv, setSelectedConv] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");

  const currentConv = conversations.find((c) => c.id === selectedConv);

  const ConversationList = () => (
    <div className={`${selectedConv ? "hidden md:block" : ""} md:w-96 md:border-r md:border-warm-100`}>
      <div className="px-5 py-4 border-b border-warm-100">
        <h1 className="font-serif text-2xl font-bold text-warm-800">Messages</h1>
        <p className="text-warm-500 text-xs mt-0.5">{conversations.length} conversations</p>
      </div>
      <div className="divide-y divide-warm-100">
        {conversations.map((conv) => {
          const book = books.find((b) => b.id === conv.bookId)!;
          const otherUser = users.find(
            (u) => u.id === conv.participants.find((p) => p !== "user-1")
          )!;
          const lastMsg = conv.messages[conv.messages.length - 1];
          const isActive = selectedConv === conv.id;

          return (
            <button
              key={conv.id}
              onClick={() => setSelectedConv(conv.id)}
              className={`w-full flex items-start gap-3 p-4 text-left transition-colors ${
                isActive ? "bg-warm-100" : "hover:bg-warm-100/50"
              }`}
            >
              <img
                src={otherUser.avatar}
                alt={otherUser.name}
                className="w-11 h-11 rounded-full bg-warm-100 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-warm-800 text-sm">{otherUser.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    conv.status === "pending" ? "bg-warm-200 text-warm-600" :
                    conv.status === "accepted" ? "bg-sage-100 text-sage-600" :
                    conv.status === "completed" ? "bg-warm-100 text-warm-500" :
                    "bg-red-50 text-red-500"
                  }`}>
                    {conv.status}
                  </span>
                </div>
                <p className="text-warm-500 text-xs mt-0.5 truncate">
                  Re: {book.title}
                </p>
                <p className="text-warm-400 text-xs mt-1 truncate">{lastMsg.text}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const ChatView = () => {
    if (!currentConv) {
      return (
        <div className="hidden md:flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="font-serif text-xl text-warm-700">Select a conversation</h3>
            <p className="text-warm-500 text-sm mt-1">Choose a chat from the sidebar to get started.</p>
          </div>
        </div>
      );
    }

    const book = books.find((b) => b.id === currentConv.bookId)!;
    const otherUser = users.find(
      (u) => u.id === currentConv.participants.find((p) => p !== "user-1")
    )!;

    return (
      <div className={`flex-1 flex flex-col ${!selectedConv ? "hidden md:flex" : ""}`}>
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-5 py-3 border-b border-warm-100 bg-white/80 backdrop-blur">
          <button
            onClick={() => setSelectedConv(null)}
            className="md:hidden text-warm-500 hover:text-warm-800"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <img src={otherUser.avatar} alt={otherUser.name} className="w-9 h-9 rounded-full bg-warm-100" />
          <div className="flex-1">
            <h3 className="font-semibold text-warm-800 text-sm">{otherUser.name}</h3>
            <p className="text-warm-400 text-xs">{otherUser.neighborhood}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-warm-100 rounded-lg">
            <div className="w-6 h-8 rounded-sm overflow-hidden bg-warm-200">
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <span className="text-warm-600 text-xs font-medium max-w-[120px] truncate">{book.title}</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {currentConv.messages.map((msg) => {
            const isMe = msg.senderId === "user-1";
            return (
              <div
                key={msg.id}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                    isMe
                      ? "bg-terra text-white rounded-br-md"
                      : "bg-white border border-warm-100 text-warm-800 rounded-bl-md"
                  }`}
                >
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${isMe ? "text-white/60" : "text-warm-400"}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-warm-100 bg-white">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-3 rounded-xl bg-cream border border-warm-200 text-warm-800 placeholder-warm-400 text-sm focus:outline-none focus:ring-2 focus:ring-terra/30"
              onKeyDown={(e) => {
                if (e.key === "Enter" && newMessage.trim()) {
                  setNewMessage("");
                }
              }}
            />
            <button
              onClick={() => {
                if (newMessage.trim()) setNewMessage("");
              }}
              className="px-4 py-3 bg-terra hover:bg-terra-dark text-white rounded-xl transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="md:flex md:h-[calc(100vh-64px)] md:max-w-6xl md:mx-auto md:border-x md:border-warm-100">
      <ConversationList />
      <ChatView />
    </div>
  );
}
