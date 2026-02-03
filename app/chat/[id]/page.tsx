"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import Link from "next/link";

const providers = [
  {
    id: 1,
    name: "Alex Johnson",
    profession: "Plombier",
    description:
      "Plombier expérimenté spécialisé dans les réparations et installations résidentielles. Disponible 24h/24 et 7j/7 pour les urgences.",
    rating: 4.8,
    reviews: 120,
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    location: "Centre-ville",
    responseTime: "30 min",
    verified: true,
  },
  {
    id: 2,
    name: "Sophia Lee",
    profession: "Électricienne",
    description:
      "Électricienne agréée avec plus de 10 ans d'expérience dans le domaine commercial et résidentiel.",
    rating: 4.9,
    reviews: 98,
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    location: "Quartier Ouest",
    responseTime: "45 min",
    verified: true,
  },
  {
    id: 3,
    name: "Michael Chen",
    profession: "Bricoleur",
    description:
      "Bricoleur polyvalent pour tous vos besoins de réparation et d'entretien à domicile.",
    rating: 4.7,
    reviews: 156,
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    location: "Quartier Est",
    responseTime: "1 heure",
    verified: true,
  },
  {
    id: 4,
    name: "Emma Davis",
    profession: "Femme de ménage",
    description:
      "Service de nettoyage professionnel utilisant des produits écologiques et proposant des horaires flexibles.",
    rating: 4.9,
    reviews: 203,
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
    location: "District Central",
    responseTime: "2 heures",
    verified: true,
  },
];

const ChatPage = () => {
  const { id } = useParams();
  const provider = providers.find((p) => p.id === Number(id));

  const [messages, setMessages] = useState([
    {
      from: "provider",
      text: "Hello! How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "you", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "provider",
          text: "Thanks for reaching out! I’ll respond shortly.",
        },
      ]);
    }, 1200);
  };

  if (!provider) {
    return (
      <div className="w-screen text-black h-screen flex items-center justify-center bg-slate-100 text-gray-600 text-lg">
        Prestataire non trouvé.
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen bg-slate-100 flex flex-col">
      {/* Header */}
      <div className="bg-white text-black shadow p-4 flex items-center">
        <Link href="/chat" className="text-gray-500 hover:text-black mr-4">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-4">
          <img
            src={provider.avatar}
            alt={provider.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-lg text-gray-900">
              {provider.name}
            </h2>
            <p className="text-xs text-muted-foreground">
              {provider.profession} • {provider.responseTime} avg. response
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-xs px-4 py-2 rounded-lg ${
              msg.from === "you"
                ? "ml-auto bg-blue-600 text-white"
                : "mr-auto bg-gray-200 text-gray-800"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white text-black p-4 border-t flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSend}
          className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
