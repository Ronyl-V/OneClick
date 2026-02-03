"use client";

import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import avatar1 from "@/public/pub01.png";
import avatar2 from "@/public/metier-02.jpg";
import avatar3 from "@/public/plombier-2.jpg";
import Image from "next/image";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Julie N'Diaye",
      company: "Client fidèle",
      role: "Individu à Douala",
      content:
        "OneClick m'a permis de trouver un électricien en moins de 10 minutes ! Le service est rapide et très fiable.",
      rating: 5,
      avatar: avatar1,
    },
    {
      name: "Samuel Etoundi",
      company: "PDG, Etoundi Plumbing",
      role: "Prestataire de services à Yaoundé",
      content:
        "Grâce à OneClick, les clients me trouvent facilement et mon chiffre d'affaires a augmenté de 30 %. C'est une véritable opportunité !",
      rating: 5,
      avatar: avatar2,
    },
    {
      name: "Christelle Biloa",
      company: "Client vérifié",
      role: "Commerçant à Yaoundé",
      content:
        "J'ai réservé un service de nettoyage en quelques clics. Le prestataire était ponctuel et professionnel. Je recommande OneClick à 100 %.",
      rating: 5,
      avatar: avatar3,
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="text-red-400 text-sm font-semibold mb-4 tracking-wide">
            TÉMOIGNAGES
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            Ce Que Disent Nos Clients
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            OneClick met en relation les clients et des prestataires de services de confiance partout au Cameroun.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between min-h-[430px]"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-black" />
              </div>

              <p className="text-black mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 relative rounded-full overflow-hidden mr-4">
                  <Image
                    src={testimonial.avatar}
                    alt="client"
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <div className="font-semibold text-black">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-sm text-red-400">{testimonial.company}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
