"use client";
import { Search, CheckCircle, ThumbsUp } from 'lucide-react';

const steps = [
  {
    step: "1",
    title: "Parcourir les services",
    desc: "Explorez un large éventail de professionnels dans votre région.",
    icon: <Search size={40} className="text-red-500 mb-4" />,
  },
  {
    step: "2",
    title: "Réservez instantanément",
    desc: "Sélectionnez un fournisseur et confirmez votre demande en un clic.",
    icon: <CheckCircle size={40} className="text-red-500 mb-4" />,
  },
  {
    step: "3",
    title: "Accomplir le travail",
    desc: "Bénéficiez du service, donnez votre avis et réservez à nouveau facilement !",
    icon: <ThumbsUp size={40} className="text-red-500 mb-4" />,
  },
];

const HowItWorks = () => {
  return (
    <div className="bg-gradient-to-b from-white to-red-50 w-full py-24 px-6 text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-16">
       Comment ça marche
      </h2>

      <div className="flex flex-wrap justify-center gap-12">
        {steps.map((item, i) => (
          <div
            key={i}
            className="bg-white w-72 md:w-80 p-8 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 text-center"
          >
            {item.icon}
            <div className="text-red-600 font-bold text-xl mb-2">Étape {item.step}</div>
            <h3 className="text-lg font-semibold mb-2 text-gray-800">{item.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
