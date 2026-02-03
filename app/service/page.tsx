"use client"
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Star, Search, User, Clock } from 'lucide-react';
import NavBar from '@/components/NavBar';
import TopMenuOverlay from '@/components/TopMenuOverlay';

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [selectedCity, setSelectedCity] = useState('');
  const [sortOption, setSortOption] = useState('pertinence');


  const categories = [
    { id: 'tous', name: 'Tous les services'},
    { id: 'beaute', name: 'Beauté & Coiffure'},
    { id: 'informatique', name: 'Informatique'},
    { id: 'maison', name: 'Maison & Jardin'},
    { id: 'cours', name: 'Cours & Formation'},
    { id: 'transport', name: 'Transport'},
    { id: 'evenements', name: 'Événements'}
  ];

  const cities = ['Yaoundé', 'Douala', 'Bamenda', 'Bafoussam', 'Garoua'];

  const services = [
    {
      id: 1,
      title: "Coiffure à domicile - Femmes",
      provider: "Marie Salon",
      avatar: "MS",
      category: "Beauté & Coiffure",
      rating: 4.8,
      reviewCount: 24,
      location: "Yaoundé",
      description: "Coiffure professionnelle à domicile pour femmes. Tresses, défrisage, soins capillaires.",
      tags: ["Tresses", "Défrisage", "Soins"]
    },
    {
      id: 2,
      title: "Réparation ordinateurs et téléphones",
      provider: "Tech Solutions",
      avatar: "TS",
      category: "Informatique",
      rating: 4.9,
      reviewCount: 31,
      location: "Douala",
      description: "Réparation rapide d'ordinateurs, téléphones et tablettes. Diagnostic gratuit.",
      tags: ["PC", "Téléphones", "Tablettes"]
    },
    {
      id: 3,
      title: "Plomberie et électricité",
      provider: "Jean Réparation",
      avatar: "JR",
      category: "Maison & Jardin",
      rating: 4.7,
      reviewCount: 18,
      location: "Yaoundé",
      description: "Services de plomberie et électricité. Interventions rapides 24h/24.",
      tags: ["Urgence", "24h/24", "Garanti"]
    },
    {
      id: 4,
      title: "Cours de mathématiques",
      provider: "Prof. Ngono",
      avatar: "PN",
      category: "Cours & Formation",
      rating: 4.6,
      reviewCount: 12,
      location: "Bamenda",
      description: "Cours particuliers de mathématiques tous niveaux. Préparation examens.",
      tags: ["Tous niveaux", "Examens", "Expérimenté"]
    },
    {
      id: 5,
      title: "Photographie événements",
      provider: "Photo Pro",
      avatar: "PP",
      category: "Événements",
      rating: 5.0,
      reviewCount: 8,
      location: "Douala",
      description: "Photographie professionnelle pour mariages, baptêmes et événements.",
      tags: ["Mariage", "Baptême", "Pro"]
    },
    {
      id: 6,
      title: "Ménage et nettoyage",
      provider: "Clean Service",
      avatar: "CS",
      category: "Maison & Jardin",
      rating: 4.5,
      reviewCount: 22,
      location: "Yaoundé",
      description: "Service de ménage professionnel pour maisons et bureaux.",
      tags: ["Maisons", "Bureaux", "Régulier"]
    },
    {
    id: 7,
    title: "Manucure & pédicure",
    provider: "Nail Art Studio",
    avatar: "NA",
    category: "Beauté & Coiffure",
    rating: 4.7,
    reviewCount: 18,
    location: "Bamenda",
    description: "Manucure et pédicure à domicile ou en salon. Vernis et soins inclus.",
    tags: ["Manucure", "Pédicure", "Vernis"]
  },
  {
    id: 8,
    title: "Plomberie urgente",
    provider: "Jean Réparation",
    avatar: "JR",
    category: "Maison & Jardin",
    rating: 4.7,
    reviewCount: 18,
    location: "Yaoundé",
    description: "Services de plomberie et électricité. Interventions rapides 24h/24.",
    tags: ["Urgence", "24h/24", "Garanti"]
  },
  {
    id: 9,
    title: "Cours d’anglais",
    provider: "English Pro",
    avatar: "EP",
    category: "Cours & Formation",
    rating: 4.8,
    reviewCount: 20,
    location: "Yaoundé",
    description: "Cours d’anglais général et professionnel pour adolescents et adultes.",
    tags: ["Anglais", "Conversation", "Professionnel"]
  },
  {
    id: 10,
    title: "Taxi privé",
    provider: "Cam Taxi",
    avatar: "CT",
    category: "Transport",
    rating: 4.8,
    reviewCount: 25,
    location: "Yaoundé",
    description: "Service de taxi privé sûr et rapide dans toute la ville.",
    tags: ["Taxi", "Rapide", "Fiable"]
  },
  {
    id: 11,
    title: "Taxi privé",
    provider: "Cam Taxi",
    avatar: "CT",
    category: "Transport",
    rating: 4.8,
    reviewCount: 25,
    location: "Yaoundé",
    description: "Service de taxi privé sûr et rapide dans toute la ville.",
    tags: ["Taxi", "Rapide", "Fiable"]
  },
  {
    id: 12,
    title: "Ménage et nettoyage",
    provider: "Clean Service",
    avatar: "CS",
    category: "Maison & Jardin",
    rating: 4.5,
    reviewCount: 22,
    location: "Douala",
    description: "Service de ménage professionnel pour maisons et bureaux.",
    tags: ["Maisons", "Bureaux", "Régulier"]
  },
  {
    id: 13,
    title: "Réparation ordinateurs",
    provider: "Tech Solutions",
    avatar: "TS",
    category: "Informatique",
    rating: 4.9,
    reviewCount: 31,
    location: "Douala",
    description: "Réparation rapide d'ordinateurs de bureau et portables. Diagnostic gratuit.",
    tags: ["PC", "Portable", "Diagnostic"]
  },
  {
    id: 14,
    title: "Jardinage et entretien extérieur",
    provider: "Green Thumb",
    avatar: "GT",
    category: "Maison & Jardin",
    rating: 4.8,
    reviewCount: 15,
    location: "Bafoussam",
    description: "Entretien des jardins, tonte de pelouse, taille des haies et plantations.",
    tags: ["Jardinage", "Tonte", "Haies"]
  },
  {
    id: 15,
    title: "Coiffure mariage et événement",
    provider: "Elegant Hair",
    avatar: "EH",
    category: "Beauté & Coiffure",
    rating: 5.0,
    reviewCount: 32,
    location: "Douala",
    description: "Coiffure professionnelle pour mariages, baptêmes et grandes occasions.",
    tags: ["Mariage", "Événement", "Professionnel"]
  },
  {
    id: 16,
    title: "Cours de français",
    provider: "French Master",
    avatar: "FM",
    category: "Cours & Formation",
    rating: 4.7,
    reviewCount: 15,
    location: "Bafoussam",
    description: "Cours de français pour débutants et avancés. Grammaire et conversation.",
    tags: ["Français", "Grammaire", "Conversation"]
  },
  {
    id: 17,
    title: "Bus interurbain",
    provider: "CamBus",
    avatar: "CB",
    category: "Transport",
    rating: 4.7,
    reviewCount: 20,
    location: "Bamenda",
    description: "Transport confortable entre villes principales du Cameroun.",
    tags: ["Bus", "Confortable", "Interurbain"]
  },
  {
    id: 18,
    title: "Installation et maintenance réseau",
    provider: "Net Pro",
    avatar: "NP",
    category: "Informatique",
    rating: 4.7,
    reviewCount: 22,
    location: "Bafoussam",
    description: "Installation et maintenance de réseaux LAN et Wi-Fi pour entreprises et particuliers.",
    tags: ["Réseau", "LAN", "Wi-Fi"]
  },
  {
    id: 19,
    title: "Décoration d'événements",
    provider: "Deco Events",
    avatar: "DE",
    category: "Événements",
    rating: 4.9,
    reviewCount: 9,
    location: "Bafoussam",
    description: "Décoration complète pour mariages, anniversaires et conférences.",
    tags: ["Décoration", "Mariage", "Anniversaire"]
  },
  {
    id: 20,
    title: "Animation DJ et karaoké",
    provider: "Fun Events",
    avatar: "FE",
    category: "Événements",
    rating: 4.8,
    reviewCount: 14,
    location: "Yaoundé",
    description: "Animation complète avec DJ et karaoké pour tous types d'événements.",
    tags: ["DJ", "Karaoké", "Animation"]
  }
  ];

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'tous' || service.category === categories.find(c => c.id === selectedCategory)?.name;
    const matchesCity = !selectedCity || service.location === selectedCity;
    
    return matchesSearch && matchesCategory && matchesCity;
  });

  const sortedServices = [...filteredServices]; 

if (sortOption === 'topRated') {
  sortedServices.sort((a, b) => b.rating - a.rating);
} else if (sortOption === 'recent') {
  sortedServices.sort((a, b) => b.id - a.id); // ici, on utilise l'ID comme proxy pour "plus récent"
}

  const getCategoryCount = (categoryName: string) => {
  if (categoryName === 'Tous les services') return services.length;
  return services.filter(service => service.category === categoryName).length;
};


  return (
    <>
    <NavBar />
    <TopMenuOverlay />
    <div className="relative min-h-screen text-black bg-gray-50 flex">
      <div className="max-w-7xl mx-auto mt-25 px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Tous les services disponibles
          </h1>
          <p className="text-gray-600">
            Découvrez les meilleurs prestataires de services au Cameroun
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="text-lg">Filtres</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rechercher
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Mots-clés..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* City Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ville
                  </label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="">Toutes les villes</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                {/* Categories */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Catégories
                  </label>
                  <div className="space-y-2">
  {categories.map(category => (
    <button
      key={category.id}
      onClick={() => setSelectedCategory(category.id)}
      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex justify-between items-center ${
        selectedCategory === category.id
          ? 'bg-red-100 text-red-800 border border-red-200'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <span>{category.name}</span>
      <span className="text-xs text-gray-500 ml-2 min-w-[2rem] text-right">
        {getCategoryCount(category.name)}
      </span>
    </button>
  ))}
</div>

                </div>
              </CardContent>
            </Card>
          </div>

          {/* Services Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">
                {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} trouvé{filteredServices.length !== 1 ? 's' : ''}
              </p>
              <select value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm">
                <option value="pertinence">Trier par pertinence</option>
                <option value="topRated">Mieux notés</option>
                <option value="recent">Plus récents</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sortedServices.map(service => (
                <Card key={service.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-red-600 font-semibold">{service.avatar}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{service.provider}</h3>
                          <p className="text-sm text-gray-600">{service.location}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {service.category}
                      </Badge>
                    </div>

                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {service.title}
                    </h4>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {service.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs text-gray-500">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium text-gray-700 ml-1">
                            {service.rating}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500">
                          ({service.reviewCount} avis)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-end">
                      <Button className="text-white cursor-pointer bg-black hover:bg-red-600">
                        Contacter
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun service trouvé
                </h3>
                <p className="text-gray-600 mb-4">
                  Essayez de modifier vos critères de recherche
                </p>
                <Button 
                className='text-white'
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('tous');
                    setSelectedCity('');
                  }}
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Services;
