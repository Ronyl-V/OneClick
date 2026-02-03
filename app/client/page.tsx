"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight,BoxSelectIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Footer from "@/components/Footer";
import NewsSection from "@/components/NewsSection";
import Testimonials from "@/components/Testimonials";
import FeaturedProviders from '@/app/client/components/FeaturedProviders'
import TopMenuOverlay from "@/components/TopMenuOverlay";
import NavBar from "@/components/NavBar";
import NavIcons from "@/components/NavIcons";

const ClientLandingPage = () => {
  const [clientName, setClientName] = useState("Guest");

  useEffect(() => {
    async function fetchClientName() {
      try {
        // Récupère email depuis la base de données
        const email = localStorage.getItem("clientEmail");
        const url = email ? `/api/client/me?email=${email}` : "/api/client/me";
        
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setClientName(data.name || "Guest");
      } catch {
        setClientName("Guest");
      }
    }
    fetchClientName();
  }, []);
  return (
    <>
    <NavBar />
    <TopMenuOverlay />
      <div className="relative w-screen min-h-screen bg-black flex">

      <div className="flex flex-1 pl-20 pr-10 items-center gap-x-20 relative">
        {/* Texte à gauche */}
        <div className="w-1/2 flex flex-col">
            <p className="text-[40px] leading-tight font-extrabold text-white">
              Bienvenue {clientName},<br />
              Trouvez l’<span className="text-red-400">artisan</span> idéal près de chez vous<br />
              À tout moment. Où que vous soyez.
              <span className="text-gray-600 block mt-2 text-2xl font-medium">
                OneClick rend tout simple et rapide.
              </span>
            </p>
        </div>

        {/* Image à droite */}
        <div id="hero-image" className="hidden lg:block w-full lg:w-1/2 relative h-[60vh] lg:h-screen z-[200]">
          <Image
            id="hero-image"
            src="/client1.jpg"
            alt="Image01"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>

    <NavIcons />

      <FeaturedProviders />

      <div className="w-screen min-h-screen flex items-center justify-center gap-10 bg-white">
        <div className="w-1/2 flex items-center justify-center">
          <div className="h-screen w-100 p-30 mt-5 mb-5 ml-2
                    bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/job4.jpg')" }}></div>
          
        </div>

       {/* Services disponibles */} 
        <div className="w-1/2 flex flex-col">
          <p className="text-[40px] leading-tight font-extrabold text-black">
            Des services simplifiés.<br /> 
            Trouvez un <span className="text-red-500">artisan</span> qualifié près de chez vous<br />
            en quelques minutes.
            <span className="text-gray-600 block mt-2 text-2xl font-medium">
              OneClick — la solution intelligente pour tout accomplir.
            </span>
          </p>

          <Link href="/option">
            <Button className="animate-pulseGrow mt-10 border border-gray-300 bg-white text-black px-8 py-3 text-lg font-semibold flex items-center gap-3 shadow-lg cursor-pointer hover:bg-red-500 hover:text-white transition-colors duration-300">
              Voir plus <ArrowRight size={20} />
            </Button>
          </Link>
        </div>

      </div>

      <div className="w-screen h-[2px] bg-gray-100"></div>

       <Testimonials />   
       <NewsSection/>
      <Footer />
    </>
  );
};

export default ClientLandingPage;
