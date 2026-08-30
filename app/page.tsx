// import Hero from "@/components/sections/Hero";
// import TrustStats from "@/components/sections/TrustStats";
// import FeaturedProjects from "@/components/sections/FeaturedProjects";
// import ProcessSteps from "@/components/sections/ProcessSteps";
// import FinalCTA from "@/components/sections/FinalCTA";

// export default function Home() {
//   return (
//     <main className="bg-white">
//       <Hero />
//       <TrustStats />
//       <FeaturedProjects />
//       <ProcessSteps />
//       <FinalCTA />
//     </main>
//   );
// }

"use client";

import { ShieldCheck, Mail, ArrowRight } from "lucide-react";

export default function ComingSoon() {
  return (
    <main className="min-h-screen bg-slate-900 text-white flex items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-800 to-teal-950/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.1),transparent_70%)]" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-sm font-medium mb-8">
          <ShieldCheck className="w-4 h-4" />
          <span>Site en construction</span>
        </div>

        {/* Titre */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          Plus qu&apos;un espace,{" "}
          <span className="text-teal-400">un héritage à bâtir.</span>
        </h1>

        {/* Sous-titre */}
        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Nous préparons une expérience immobilière transparente et sécurisée 
          pour le Sénégal.
        </p>

        {/* Formulaire de capture d'email (optionnel) */}
        <div className="max-w-md mx-auto mb-12">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert("Merci ! Nous vous contacterons bientôt.");
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              placeholder="Votre email pour être notifié"
              className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 transition-colors"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-300 text-slate-900 px-6 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Me notifier
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          <p className="text-sm text-slate-400 mt-3">
            Soyez les premiers informés du lancement.
          </p>
        </div>

        {/* Preuves sociales */}
        <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
            <span>100% titres vérifiés</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-teal-400" />
            <span>La transparence au rendez-vous</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/10 text-sm text-slate-500">
          © 2026 Abris Immo. Tous droits réservés.
        </div>
      </div>
    </main>
  );
}