"use client";

import React from "react";
import Image from "next/image";
import NavIcons from "@/components/NavIcons";
import { ArrowRight, CheckCircle} from "lucide-react";
import { Button } from "@/components/ui/button";
import PartnerSlider from "@/components/PartnerSlide";
import { useState } from 'react';
import Footer from "@/components/Footer";
import Link from "next/link";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import NavBar from "@/components/NavBar";
import TopMenuOverlay from "@/components/TopMenuOverlay";

const HomePage = () => {
  const questions = [
  {
    question: "Quels services propose OneClick ?",
    answer:
      "OneClick met en relation les utilisateurs avec des prestataires de services locaux de confiance dans divers domaines tels que la plomberie, l'électricité, le ménage, la couture et bien plus encore. Notre plateforme propose la réservation, le chat en temps réel, les paiements sécurisés et les avis clients, le tout au même endroit.",
  },
  {
    question: "Comment OneClick garantit-il la fiabilité de son service ?",
    answer:
      "Nous évaluons tous les prestataires de services par le biais de la vérification d'identité, de la formation et des avis clients. Notre système d'évaluation garantit des retours de qualité et un suivi constant des performances.",
  },
  {
    question: "Qu’est-ce qui différencie OneClick des autres plateformes ?",
    answer:
      "OneClick propose un modèle de service localisé, basé sur les commissions et sans abonnement pour les fournisseurs. Nous privilégions l'autonomisation des communautés, la transparence et une simplicité d'utilisation adaptée aux mobiles, idéale pour les utilisateurs au Cameroun et au-delà.",
  },
  {
    question: "OneClick est-il disponible dans les zones rurales ou isolées ?",
    answer:
      "Oui ! OneClick est conçu pour inclure les prestataires des zones urbaines, semi-urbaines et rurales, avec une interface facile à utiliser et des exigences minimales en matière de données afin de garantir l'accessibilité à tous.",
  },
];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const testimonials = [
    {
      image: "/girl.jpg",
      text: "Since I started using Longrich products, my skin has become more radiant and hydrated. The bamboo charcoal soap is simply magical!",
      rating: 4.9,
      name: "Leila Alex",
      role: "Fashion Enthusiast",
    },
    {
      image: "/Homme.jpg",
      text: "Longrich completely transformed my skincare routine. The SOD body cream leaves my skin soft and flawless.",
      rating: 5.0,
      name: "Jean Christophe",
      role: "Beauty Blogger",
    },
    {
      image: "/woman-smiling.jpg",
      text: "I used to have dry skin issues, but Longrich’s moisturizing lotion changed everything. I highly recommend it!",
      rating: 4.8,
      name: "Esther Mboua",
      role: "Makeup Artist",
    },
    {
      image: "/skincare-african-woman.jpg",
      text: "The bamboo charcoal soap and SOD cream helped me get clear skin again. No more pimples, no more dark spots.",
      rating: 5.0,
      name: "Sandra Tchana",
      role: "Skincare Coach",
    },
    {
      image: "/young-woman-clean-skin.jpg",
      text: "I’m impressed by Longrich shampoo – it improved my scalp and made my complexion healthier!",
      rating: 4.7,
      name: "Lucia K.",
      role: "Lifestyle Influencer",
    },
    {
      image: "/black-man.jpg",
      text: "After just one week with Longrich herbal soap, my skin is glowing and balanced. No more redness or irritation.",
      rating: 4.9,
      name: "Patrick Jackson",
      role: "Doctor",
    },
  ];

  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <>
    <NavBar />
    <TopMenuOverlay />
    <div className="relative w-screen min-h-screen bg-black flex">
      <div className="flex flex-col lg:flex-row flex-1 pl-6 lg:pl-20 pr-6 lg:pr-10 items-start lg:items-center gap-10 lg:gap-x-20 relative
                lg:min-h-screen
                pt-32 sm:pt-36 lg:pt-0   /* plus d'espace en haut pour mobile et tablette */
                pb-16 sm:pb-20 lg:pb-0"> 
        {/* Texte à gauche */}
        <div className="w-1/2 flex flex-col text-white">
          <p className="text-[40px] leading-tight font-extrabold">
            Bienvenue sur <span className="text-red-400">OneClick</span> —<br />
            Des connexions dynamiques, <br />
            des opportunités à saisir{" "}
            <span className="text-gray-400 block mt-2 text-2xl font-semibold">
              Le tout grâce à des services locaux de confiance, adaptés à vos besoins.
            </span>
          </p>

          <Link href="/option" className="w-10"><Button className="animate-pulseGrow mt-10 bg-white text-black px-8 py-3 text-lg font-semibold flex items-center gap-3 shadow-lg cursor-pointer hover:bg-red-400 hover:text-white transition-colors duration-300">
            Commencer <ArrowRight size={20} />
          </Button></Link>
        </div>

        {/* Image à droite */}
        <div id="hero-image" className="hidden lg:block w-full lg:w-1/2 relative h-[60vh] lg:h-screen z-[200]">
          <Image
            id="hero-image"
            src="/metier-01.jpg"
            alt="Image01"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>

    <NavIcons />

        {/*About */}
        <section className="py-20 bg-slate-50 py-40">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side - Images */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img 
                src="/hair-stylist.jpg" 
                alt="Hair stylist with client" 
                className="rounded-lg w-full h-48 object-cover"
              />
              <img 
                src="/tailor-sewing.jpg" 
                alt="Tailor sewing" 
                className="rounded-lg w-full h-60 object-cover"
              />
            </div>
            <div className="mt-8">
              <img 
                src="/electricien-3.jpg" 
                alt="Electrician at Work" 
                className="rounded-lg w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-red-500 font-medium italic">À propos de OneClick</p>
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              OneClick – Votre passerelle vers des services locaux de confiance au Cameroun
            </h3>
          </div>

          <p className="text-gray-600 leading-relaxed">
            OneClick vous met instantanément en relation avec des prestataires de services qualifiés et vérifiés dans tout le Cameroun : électriciens, plombiers, couturiers, maquilleurs et bien plus encore. Notre mission est simple : vous simplifier la vie en vous donnant accès à des professionnels locaux et fiables en un seul clic. Que vous soyez chez vous, au travail ou en déplacement, 
            OneClick vous permet de réserver facilement l’aide dont vous avez besoin, quand vous en avez besoin.
          </p>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <CheckCircle className="text-gray-700 w-5 h-5" />
              <span className="text-gray-700">Un large choix de prestataires de services certifiés près de chez vous</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="text-gray-700 w-5 h-5" />
              <span className="text-gray-700">Paiements Sécurisés</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="text-gray-700 w-5 h-5" />
              <span className="text-gray-700">Réservation en temps réel et confirmations instantanées</span>
            </div>
          </div>
        </div>
      </div>
    </div>
        </section>

        {/* Featured Questions */}
    <div className="bg-white py-20 w-screen flex flex-col lg:flex-row items-center justify-center px-4 py-12 gap-10">
      {/* LEFT - Questions */}
      <div className="flex-1 max-w-2xl w-full ml-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Foire Aux Questions
        </h2>

        <div className="space-y-4">
          {questions.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                className="w-full text-left px-5 py-4 flex justify-between items-center bg-gray-100 hover:bg-gray-200 transition"
                onClick={() => toggleQuestion(index)}
              >
                <span className="text-red-600 font-semibold text-lg">
                  {item.question}
                </span>
                <span className="text-gray-600 text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              <div
                className={`px-5 transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === index ? "max-h-[500px] py-4" : "max-h-0"
                }`}
              >
                <p className="text-gray-700">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT - Image */}
      <div className="flex-1 flex items-center justify-center">
        <Image
          src="/pub.jpg"
          alt="FAQ illustration"
          width={500}
          height={500}
          className="object-contain"
        />
      </div>
    </div>

        <NavIcons />

        {/* Testimonial Section */}
        <Testimonials />

    <PartnerSlider />

    {/* Subscribe */}
<div className="bg-[#0f0f0f] w-screen py-16 px-4 flex flex-col md:flex-row items-center justify-center gap-10">
  {/* Text & Button */}
  <div className="text-white max-w-md text-center md:text-left py-2">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">Restez informé avec OneClick</h2>
    <p className="text-gray-300 mb-6">
      Abonnez-vous à notre newsletter et ne manquez aucune information sur nos services, nos offres et celles de nos partenaires.
    </p>
    <form className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        placeholder="Entrer votre email"
        className="px-4 py-3 rounded-md bg-white text-black w-full sm:w-auto flex-grow focus:outline-none"
      />
      <button
        type="submit"
        className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-semibold cursor-pointer"
      >
        S'abonner
      </button>
    </form>
  </div>

  {/* Image */}
  <Image
    src="/bon.png"
    alt="subscribe"
    width={300}
    height={300}
    className="rounded-lg shadow-lg ml-30"
  />
</div>

   <HowItWorks />

    <Footer />
   </>
  );
};

export default HomePage;
