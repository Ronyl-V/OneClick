"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginWorkerPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();

      const res = await fetch("/api/login/worker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        alert("Email ou mot de passe incorrect");
        return;
      }

      router.push("/worker"); 
    };

  return (
    <div className="min-h-screen w-full bg-slate-50 py-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
         Se connecter en tant qu'artisan
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Entrer votre email"
              className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrer votre mot de passe"
              className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition"
            >
              Se connecter
            </button>
          </div>
        </form>

        <div className="text-center mt-6">
          <p className="text-gray-600">
            Vous n'avez pas de compte ?{" "}
            <a
              href="/register/worker"
              className="text-red-600 font-medium hover:underline"
            >
              Inscrivez-vous ici
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
