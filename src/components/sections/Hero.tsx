import { ShieldCheck, ArrowRight, FileCheck, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-slate-950 text-white overflow-hidden min-h-[80vh] flex items-center">
      {/* Background */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950/30" /> */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.1),transparent_50%)]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-sm font-medium mb-8 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>100% des titres fonciers vérifiés indépendamment</span>
          </div>

          {/* Titre */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Ready to Simplify Your{" "}
            <span className="text-teal-400">Real Estate Journey</span>{" "}
            in Senegal?
          </h1>

          {/* Sous-titre */}
          <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
            Investissez dans l&apos;immobilier sénégalais en toute sérénité. 
            Chaque terrain est audité, chaque document est vérifié, 
            chaque client est accompagné.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="/projets" 
              className="group inline-flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-300 text-slate-950 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Voir les projets disponibles
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href="/methode" 
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors border border-white/20"
            >
              Comprendre notre méthode
            </a>
          </div>

          {/* Preuves */}
          <div className="mt-16 flex flex-wrap gap-8 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-teal-400" />
              <span>200+ titres vérifiés</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-400" />
              <span>150+ familles accompagnées</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
              <span>0 litiges en 3 ans</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}