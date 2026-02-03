import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, MapPin, Clock } from "lucide-react";
import Link from "next/link";

const FeaturedProviders = () => {
  const providers = [
    {
      id: 1,
      name: "Alex Johnson",
      profession: "Plombier",
      description: "Plombier expérimenté, spécialisé dans les réparations et installations résidentielles.",
      rating: 4.8,
      reviews: 120,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      location: "Centre-Ville",
      responseTime: "30 min",
      verified: true
    },
    {
      id: 2,
      name: "Sophia Lee",
      profession: "Électricien",
      description: "Électricien agréé avec plus de 10 ans d'expérience dans les secteurs résidentiel et commercial.",
      rating: 4.9,
      reviews: 98,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      location: "Ouest",
      responseTime: "45 min",
      verified: true
    },
    {
      id: 3,
      name: "Michael Chen",
      profession: "Bricoleur",
      description: "Homme à tout faire polyvalent pour tous vos besoins en matière de réparation et d'entretien.",
      rating: 4.7,
      reviews: 156,
      avatar: "https://randomuser.me/api/portraits/men/18.jpg",
      location: "Côté est",
      responseTime: "1 heure",
      verified: true
    },
    {
      id: 4,
      name: "Emma Davis",
      profession: "Femme de ménage",
      description: "Service de nettoyage professionnel avec des produits écologiques et des horaires flexibles.",
      rating: 4.9,
      reviews: 203,
      avatar: "https://randomuser.me/api/portraits/women/25.jpg",
      location: "Quartier central",
      responseTime: "2 heures",
      verified: true
    }
  ];

  return (
    <section className="py-20 bg-slate-50 text-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-red-400 mb-4 mt-10">
           Prestataires de services en vedette
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos professionnels les mieux notés, qui offrent un service exceptionnel, avec des qualifications vérifiées et une satisfaction client garantie.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {providers.map((provider, index) => (
            <Card key={provider.id} className="group text-black bg-white hover:shadow-hover transition-all duration-300 border-0 shadow-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="p-6">
                {/* Provider Header */}
                <div className="flex items-center mb-4">
                  <div className="relative">
                    <img
                      src={provider.avatar}
                      alt={`${provider.name} Avatar`}
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                    />
                    {provider.verified && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-success-foreground" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {provider.name}
                    </h3>
                    <p className="text-muted-foreground text-sm font-medium">{provider.profession}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">
                  {provider.description}
                </p>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(provider.rating) ? 'text-white fill-yellow-400' : 'text-white fill-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-card-foreground font-semibold text-sm">{provider.rating}</span>
                  <span className="ml-auto text-xs text-muted-foreground">({provider.reviews} avis)</span>
                </div>

                {/* Location & Response Time */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>{provider.location}</span>
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>Répond en {provider.responseTime}</span>
                  </div>
                </div>

                {/* Book Button */}
                <Link href={`/chat/${provider.id}`} className="block">
                  <Button className="w-full border border-gray-300 cursor-pointer group-hover:scale-105 transition-transform hover:bg-black hover:text-white">
                    Réserver Maintenant
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProviders;