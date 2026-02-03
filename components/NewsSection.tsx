"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import news1 from "@/public/pub01.png";
import news2 from "@/public/metier-02.jpg";
import news3 from "@/public/plombier-2.jpg";

const NewsSection = () => {
  const newsArticles = [
    {
      image: news1,
      category: "Mise à jour OneClick",
      date: "Juin 20, 2025",
      title: "Lancement d'une nouvelle application mobile au Cameroun",
      excerpt:
        "L'application OneClick est officiellement disponible sur Android et iOS, offrant un accès plus facile aux prestataires de services locaux partout dans les villes et villages.",
      readTime: "3 min de lecture",
    },
    {
      image: news2,
      category: "Communauté",
      date: "Juin 10, 2025",
      title: "Comment OneClick a aidé plus de 200 artisans à trouver du travail à Douala",
      excerpt:
        "Découvrez comment OneClick crée un impact concret en mettant en relation les talents locaux et la demande des ménages dans les villes et les villages.",
      readTime: "4 min de lecture",
    },
    {
      image: news3,
      category: "Fonctionnalités et conseils",
      date: "Mai 29, 2025",
      title: "Les 5 services les plus réservés en 2025 (à ce jour)",
      excerpt:
        "Des électriciens aux femmes de ménage, voici les services les plus demandés par les clients de OneClick cette année.",
      readTime: "5 min de lecture",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-red-500 text-sm font-semibold mb-3 tracking-wide uppercase">
            Journal OneClick
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Restez informé
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Restez informé(e) de notre croissance, des fonctionnalités de notre application et des témoignages inspirants de la communauté OneClick.
          </p>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {newsArticles.map((article, index) => (
            <Card
              key={index}
              className="bg-white overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <div className="relative w-full h-48">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300 rounded-t-xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium z-10">
                  {article.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-gray-400 text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  {article.date}
                  <span className="mx-2">•</span>
                  {article.readTime}
                </div>

                <h3 className="font-semibold text-gray-800 text-lg mb-2 group-hover:text-red-500 transition-colors line-clamp-2">
                  {article.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <Button
                  variant="ghost"
                  className="text-red-500 hover:text-red-400 p-0 h-auto font-medium"
                >
                  En savoir plus <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

