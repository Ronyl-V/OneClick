"use client";

import { HardHat, Users } from "lucide-react";
import Link from "next/link";

const OptionPage = () => {
  return (
    <div className="bg-white min-h-screen w-full flex flex-col items-center justify-center px-4 py-20">
      {/* Main Title */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
          Bienvenue sur <span className="text-red-400">OneClick</span>
        </h1>
        <p className="text-lg text-gray-400 font-medium">
          Sélectionnez votre type de compte pour continuer
        </p>
      </div>

      {/* Options Grid */}
      <div className="grid md:grid-cols-2 gap-10 w-full max-w-5xl px-4">
        {/* Client Block */}
        <Link href="/register/client" className="group">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:border-red-400 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-6 bg-gradient-to-tr from-red-100 to-red-200 rounded-full w-24 h-24 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="h-10 w-10 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Client</h2>
              <p className="text-gray-600 text-sm">
                Trouvez et réservez des services professionnels près de chez vous en quelques clics seulement avec OneClick.
              </p>
            </div>
          </div>
        </Link>

        {/* Worker Block */}
        <Link href="/register/worker" className="group">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:border-red-400 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-6 bg-gradient-to-tr from-red-100 to-red-200 rounded-full w-24 h-24 flex items-center justify-center group-hover:scale-110 transition-transform">
                <HardHat className="h-10 w-10 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Artisan (Prestataire de services
              )</h2>
              <p className="text-gray-600 text-sm">
                Créez votre profil, proposez vos services et gagnez de l'argent avec OneClick.
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default OptionPage;
