import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-red-400 mb-4">OneClick</h2>
          <p className="text-gray-300 text-sm">
            Connectez-vous aux artisans et services locaux de confiance partout au Cameroun, simplement et en toute sécurité.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Liens Rapides</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="/">Acceuil</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/about">À Propos</Link></li>
            <li><Link href="/faq">FAQs</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-red-400" /> +237 6 78 90 12 34
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-red-400" /> support@oneclick.cm
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-red-400" /> Douala, Cameroon
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Suivez Nous</h3>
          <div className="flex gap-4">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Facebook size={22} className="text-gray-300 hover:text-orange-500 transition" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Twitter size={22} className="text-gray-300 hover:text-orange-500 transition" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Instagram size={22} className="text-gray-300 hover:text-orange-500 transition" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} OneClick. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
