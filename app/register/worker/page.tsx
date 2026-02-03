"use client"; 
import Link from "next/link"; 
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function RegisterWorkerPage() { 
    const router = useRouter(); 

    const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profession, setProfession] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);

useEffect(() => {
  if (!searchParams) return;

  setName(searchParams.get("name") || "");
  setEmail(searchParams.get("email") || "");
  setLocation(searchParams.get("location") || "");
  setDescription(searchParams.get("description") || "");
  const img = searchParams.get("imageUrl");
  setImageUrl(img && img !== "" ? img : null);

  const prof = searchParams.get("profession") || "";
  if (categories.some(c => c.id === prof)) {
    setCategory(prof);
    setCustomProfession("");
  } else {
    setCategory("other");
    setCustomProfession(prof);
  }
}, [searchParams]);



    const categories = [ 
        { id: "beaute", name: "Beauté & Coiffure" },
        { id: "informatique", name: "Informatique" }, 
        { id: "maison", name: "Maison & Jardin" }, 
        { id: "cours", name: "Cours & Formation" }, 
        { id: "transport", name: "Transport" }, 
        { id: "evenements", name: "Événements" }, 
        { id: "other", name: "Other" }, ]; 
        
        const [category, setCategory] = useState(""); 
        const [customProfession, setCustomProfession] = useState(""); 
        const [profileImage, setProfileImage] = useState<File | null>(null); 
        const [previewImage, setPreviewImage] = useState<string | null>(null); const [password, setPassword] = useState(""); 
        const [confirmPassword, setConfirmPassword] = useState(""); const [error, setError] = useState(""); 
        const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (file) { setProfileImage(file); setPreviewImage(URL.createObjectURL(file)); } }; 
        const fileToBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
             const reader = new FileReader(); reader.onload = () => resolve(reader.result as string); reader.onerror = reject; reader.readAsDataURL(file); }); 
             const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); if (password !== confirmPassword) { setError("Passwords do not match"); return; } 
             let imageBase64 = null; if (profileImage) { imageBase64 = await fileToBase64(profileImage); } 
             
             const res = await fetch("/api/register/worker", 
                { method: "POST", headers: { "Content-Type": "application/json" }, 
                body: JSON.stringify({ name: (e.target as any).name.value, email: (e.target as any).email.value, password, profession: category === "other" ? customProfession : category, location: (e.target as any).location.value, description: (e.target as any).description.value, imageUrl: imageBase64, }), });
                 if (!res.ok) { setError("Erreur lors de l'inscription"); return; } router.replace("/worker");
                
                }; 
    
    return ( 
    <div className="min-h-screen w-full bg-slate-50 py-12 px-4 flex items-center justify-center"> 
    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8"> 
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800"> Inscription en tant qu'artisan </h2> 
    <form onSubmit={handleSubmit} className="space-y-6">
         {/* Profile Photo */} 
        <div className="flex flex-col items-center"> 
           <label htmlFor="profileImage" className="cursor-pointer">
  {previewImage ? (
    <img src={previewImage} alt="Preview" className="w-32 h-32 rounded-full object-cover shadow" />
  ) : imageUrl ? (
    <img src={imageUrl} alt="Profile" className="w-32 h-32 rounded-full object-cover shadow" />
  ) : (
    <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
      Photo
    </div>
  )}
</label>

                 <input type="file" id="profileImage" accept="image/*" className="hidden" onChange={handleImageChange} /> 
                 <p className="text-sm text-gray-500 mt-2"> Cliquez sur l'image pour télécharger une photo de vous-même </p> 
                 </div> 
                 {/* Full Name */} 
                 <div> 
                    <label className="block text-gray-700 font-medium mb-1"> Nom Complet </label> 
                    <input
  type="text"
  name="name"
  value={name} 
  onChange={(e) => setName(e.target.value)}
  placeholder="ex. Jean Mbiada"
  className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
  required
/>
                    </div> 
                {/* Email */} 
                <div> 
                    <label className="block text-gray-700 font-medium mb-1">Email</label> 
                    <input
  type="email"
  name="email"
  value={email} // ← prérempli
  onChange={(e) => setEmail(e.target.value)}
  placeholder="ex. jean@example.com"
  className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
  required
/>
                     </div> 
                {/* Password */} 
                <div> 
                    <label className="block text-gray-700 font-medium mb-1">Mot de passe</label> 
                    <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} 
                    placeholder="Entrer un mot de passe" className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required /> 
                    </div> 
                {/* Confirm Password */} 
                <div> 
                    <label className="block text-gray-700 font-medium mb-1">Confirmer le mot de passe</label> 
                    <input type="password" name="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirmer votre mot de passe" className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required /> 
                    </div> 
                {/* Profession / Category */} 
                <div> 
                    <label className="block text-gray-700 font-medium mb-1"> Profession </label> 
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required > 
                        <option value="">Selectionner une catégorie</option> 
                        {categories.map((cat) => ( 
                            <option key={cat.id} value={cat.id}> {cat.name} 
                        </option> ))} 
                        </select> {/* Show only if "Other" is selected */} 
                        {category === "other" && ( 
                            <input type="text" placeholder="Please specify your profession" value={customProfession} onChange={(e) => setCustomProfession(e.target.value)} className="mt-3 text-black w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required /> )} 
                            </div> 
                {/* Location */} <div> <label className="block text-gray-700 font-medium mb-1"> Ville </label> 
                        <input
  type="text"
  name="location"
  value={location} // ← prérempli
  onChange={(e) => setLocation(e.target.value)}
  placeholder="ex. Douala"
  className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
  required
/> 
                        </div> 
                    {/* Description */} 
                    <div> 
                        <label className="block text-gray-700 font-medium mb-1"> À propos de vous </label> 
                        <textarea
  name="description"
  rows={4}
  value={description} // ← prérempli
  onChange={(e) => setDescription(e.target.value)}
  placeholder="Parlez-nous de vos compétences et expériences"
  className="w-full text-black border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
  required
/>
                    </div> 
                        {/* Error */} {error && <p className="text-red-500 text-sm text-center">{error}</p>
                        }
                 {/* Submit */} 
                        <div className="text-center"> <button type="submit" className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition" >
                             Enregistrer 
                             </button> 
                            </div> 
                        </form> {/* Already have an account? */} <div className="text-center mt-6"> <p className="text-gray-600"> Vous avez déjà un compte ?{" "}
                             <Link href="/login/worker" className="text-red-600 font-medium hover:underline" > connectez-vous </Link> 
                             </p> 
                            </div> 
                        </div>
                    </div>
                 ); }