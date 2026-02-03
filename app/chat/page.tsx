"use client";

import Link from "next/link";
import { Phone, Trash2, MessageCircle } from "lucide-react";
import { useState } from "react";

const providers = [
  {
    id: 1,
    name: "Alex Johnson",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    lastMessage: "Thanks! I’ll come by tomorrow morning.",
    time: "10:45 AM",
  },
  {
    id: 2,
    name: "Sophia Lee",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    lastMessage: "Wiring is done. Let me know if it works now.",
    time: "Yesterday",
  },
  {
    id: 3,
    name: "Michael Chen",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    lastMessage: "Can I reschedule to 3pm instead?",
    time: "Monday",
  },
  {
    id: 4,
    name: "Emma Davis",
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
    lastMessage: "Your house looks amazing after cleaning!",
    time: "Sunday",
  },
];

export default function ChatListPage() {
  const [chats, setChats] = useState(providers);

  const deleteChat = (id: number) => {
    setChats(chats.filter((chat) => chat.id !== id));
  };

  return (
    <div className="min-h-screen text-black bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="p-4 text-xl font-bold text-gray-800 bg-white shadow">
        Mes Prestataires reservés
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className="flex items-center gap-4 p-4 hover:bg-gray-100 transition"
          >
            <Link
              href={`/chat/${chat.id}`}
              className="flex items-center gap-4 flex-1"
            >
              <img
                src={chat.avatar}
                alt={chat.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {chat.name}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {chat.time}
                  </span>
                </div>
                <p className="text-sm text-gray-600 truncate max-w-xs">
                  {chat.lastMessage}
                </p>
              </div>
            </Link>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                className="text-blue-500 hover:text-blue-700"
                title="Call"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                onClick={() => deleteChat(chat.id)}
                className="text-red-500 hover:text-red-700"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {chats.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            Pas de conversation.
          </div>
        )}
      </div>

      {/* Bottom Menu */}
      <div className="flex justify-around items-center border-t bg-white py-3">
        <Link href="/chat" className="flex flex-col items-center text-blue-600">
          <MessageCircle className="w-5 h-5" />
          <span className="text-xs mt-1">Discussions</span>
        </Link>
        <button className="flex flex-col items-center text-gray-400">
          <Phone className="w-5 h-5" />
          <span className="text-xs mt-1">Appels</span>
        </button>
        <button className="flex flex-col items-center text-gray-400">
          <Trash2 className="w-5 h-5" />
          <span className="text-xs mt-1">Supprimer tout</span>
        </button>
      </div>
    </div>
  );
}
