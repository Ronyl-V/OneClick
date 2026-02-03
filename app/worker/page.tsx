"use client";

import { useRouter } from "next/navigation";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { UploadCloud, X, Bell } from "lucide-react";

// NEW: Types for Worker & Booking
type Worker = {
  id: string;
  name: string;
  email: string;
  profession: string;
  location: string;
  description: string;
  imageUrl: string | null;
};


type Booking = {
  id: string;
  clientName: string;
  message: string;
};

const WorkerPage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [worker, setWorker] = useState<Worker | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [hasNotification, setHasNotification] = useState(false);

  const router = useRouter();
//Modifier profile
  const handleEditProfile = () => {
  if (!worker) return;

  // On transforme les données en query string
  const query = new URLSearchParams({
    id: worker.id,
    name: worker.name,
    email: worker.email,
    profession: worker.profession,
    location: worker.location,
    description: worker.description,
    imageUrl: worker.imageUrl || "",
  }).toString();

  router.push(`/register/worker?id=${worker.id}`);
};
//Supprimer profile
const handleDeleteAccount = async () => {
  if (!worker) return;

  const confirmDelete = confirm("Voulez-vous vraiment supprimer votre compte ? Cette action est irréversible !");
  if (!confirmDelete) return;

  try {
    const res = await fetch(`/api/worker/${worker.id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Erreur lors de la suppression");
    }

    alert("Compte supprimé avec succès");
    router.push("/"); // Redirige vers la page d'accueil ou login
  } catch (error) {
    console.error(error);
    alert("Erreur lors de la suppression du compte");
  }
};


  // 🔄 Fetch worker info (mocked or real API route)
  useEffect(() => {
    const fetchWorker = async () => {
      const res = await fetch("/api/worker/me"); // 🔁 Make sure you create this route
      if (!res.ok) return;

      const data = await res.json();
      setWorker(data);
    };

    const fetchBookings = async () => {
      const res = await fetch("/api/bookings/worker"); // 🔁 Must return current worker's bookings
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
        if (data.length > 0) setHasNotification(true);
      }
    };

    fetchWorker();
    fetchBookings();
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newImages = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );
    setUploadedImages((prev) => [...prev, ...newImages]);
  };

  const handleDeleteImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const TabButton = (label: string, value: string) => (
    <li
      className={`pb-2 cursor-pointer ${
        activeTab === value
          ? "border-b-2 border-red-400 text-black"
          : "hover:text-black text-gray-600"
      }`}
      onClick={() => setActiveTab(value)}
    >
      {label}
    </li>
  );

  if (!worker) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="bg-white text-black min-h-screen px-4 py-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10">
        {/* Sidebar */}
        <div className="md:w-1/4 w-full flex flex-col items-center md:items-start">
         <div className="relative w-40 h-40 rounded-full overflow-hidden mb-4 border-4 border-red-400 shadow">
          {worker.imageUrl ? (
            <img src={worker.imageUrl} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <Image src="/job.jpg" alt="Profile" fill className="object-cover" />
          )}
        </div>
          <h1 className="text-xl font-bold text-gray-800">{worker.name}</h1>
          <p className="text-gray-600">{worker.profession}</p>
          <p className="text-sm text-gray-500">{worker.location}</p>
          <p className="text-sm text-gray-500 mt-3">{worker.description}</p>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full max-h-[80vh] overflow-y-auto">
          <div className="sticky top-0 z-40 bg-white border-b border-gray-200 mb-4 flex justify-between items-center px-1 py-2">
            <ul className="flex gap-6 text-sm font-medium">
              {TabButton("Aperçu", "overview")}
              {TabButton("Portfolio", "portfolio")}
              {TabButton("Réservations", "bookings")}
              {TabButton("Paramètres", "settings")}
            </ul>
            <div className="relative">
              <Bell className="text-gray-500 hover:text-red-400 cursor-pointer" />
              {hasNotification && (
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500" />
              )}
            </div>
          </div>

          {/* Overview */}
          {activeTab === "overview" && (
            <div>
              <h2 className="text-lg font-semibold mb-3">Aperçu</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
  {uploadedImages.length === 0 && (
    <>
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="w-full aspect-[4/3] rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm"
        >
         Aucune image
        </div>
      ))}
    </>
  )}

  {uploadedImages.map((img, idx) => (
    <div
      key={idx}
      className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-sm"
    >
      <Image src={img} alt={`Work ${idx + 1}`} fill className="object-cover" />
      <button
        onClick={() => handleDeleteImage(idx)}
        className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1"
      >
        <X size={16} />
      </button>
    </div>
  ))}
</div>

            </div>
          )}

          {/* Bookings */}
          {activeTab === "bookings" && (
            <div>
              <h2 className="text-lg font-semibold mb-3">Réservations</h2>
             <div className="grid gap-4">
                {bookings.length === 0 && (
                  <div className="border border-dashed rounded-lg p-8 text-center text-gray-500 text-sm">
                    Aucune réservation pour le moment. Les nouvelles demandes apparaîtront ici.
                  </div>
                )}

                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {booking.clientName}
                      </p>
                      <p className="text-sm text-gray-500">{booking.message}</p>
                    </div>
                    <button className="text-yellow-600 hover:underline text-sm">
                      Chat
                    </button>
                  </div>
  ))}
</div>

            </div>
          )}

          {/* Portfolio */}
          {activeTab === "portfolio" && (
            <div>
              <h2 className="text-lg font-semibold mb-3">Téléchargement du portfolio</h2>
              <div className="border border-gray-200 rounded-lg p-4 mb-4 text-sm text-gray-600 bg-slate-50">
                Téléchargez des images de vos travaux précédents pour attirer davantage de clients.
              </div>
              <label className="block w-full border-dashed border-2 border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:bg-slate-50 transition mb-6">
                <UploadCloud className="mx-auto text-gray-400 mb-2" size={32} />
                <span className="text-gray-600">Cliquez pour télécharger des images de portfolio</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              {uploadedImages.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {uploadedImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="border border-gray-200 rounded-lg p-3 relative hover:shadow-sm transition"
                    >
                      <div className="w-full aspect-[4/3] rounded-md overflow-hidden relative mb-2">
                        <Image src={img} alt={`Work ${idx + 1}`} fill className="object-cover" />
                      </div>
                      <p className="text-sm text-gray-600">Projet {idx + 1}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm text-center">Aucun portfolio téléchargé.</p>
              )}
            </div>
          )}

          {/* Settings */}
          {activeTab === "settings" && (
  <div className="space-y-8">
    <h2 className="text-lg font-semibold mb-3">Paramètres du compte</h2>

    {/* Edit Profile Card */}
    <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-medium text-gray-800">Informations de profil</h3>
          <p className="text-sm text-gray-500">
            Modifiez votre nom, votre localisation et la description de votre profil.
          </p>
        </div>
       <button
          onClick={handleEditProfile}
          className="px-4 py-2 text-sm bg-white text-black border border-gray-300 rounded-md hover:bg-gray-100 transition"
        >
          Modifier
        </button>

      </div>
    </div>

    {/* Clear Bookings Card */}
    <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-medium text-gray-800">Effacer les réservations</h3>
          <p className="text-sm text-gray-500">
            Cette opération supprimera définitivement tout votre historique de réservations.
          </p>
        </div>
        <button className="px-4 py-2 text-sm text-black border border-slate-500 rounded-md hover:bg-black hover:text-white transition">
          Effacer les Réservations
        </button>
      </div>
    </div>

    {/* Delete Account Card */}
    <div className="border border-red-200 rounded-lg p-6 bg-red-50 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-medium text-red-800">Supprimer le compte</h3>
          <p className="text-sm text-red-600">
            Supprimez définitivement votre compte de fournisseur de services et toutes les données associées.
          </p>
        </div>
       <button
        onClick={handleDeleteAccount}
        className="px-4 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition"
      >
        Supprimer
      </button>

      </div>
    </div>

    <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
  <h3 className="font-medium text-gray-800 mb-1">Security</h3>
  <p className="text-sm text-gray-500 mb-4">
    Manage your password and account security.
  </p>
  <button className="px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-100 transition">
    Change Password
  </button>
</div>

  </div>
)}
        </div>
      </div>
    </div>
  );
};

export default WorkerPage;