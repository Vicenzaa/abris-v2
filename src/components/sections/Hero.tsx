import { ShieldCheck, ArrowRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center space-y-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/50 border border-emerald-800/50 text-emerald-400 text-sm font-medium backdrop-blur-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>Projets 100% vérifiés et sécurisés au Sénégal</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
          Plus qu&apos;un espace, <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
            un héritage à bâtir.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Nous vous accompagnons pour devenir le gardien d&apos;un lieu de vie 
          en toute sérénité. Des terrains aux papiers en règle, développés 
          en respect avec l&apos;histoire et l&apos;
          environnement local.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <a 
            href="#projets" 
            className="group inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-emerald-900/30 hover:shadow-emerald-800/40 hover:-translate-y-0.5"
          >
            Découvrir nos projets
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-slate-300 hover:text-white px-8 py-4 rounded-xl font-medium transition-colors border border-transparent hover:border-slate-700"
          >
            <MapPin className="w-5 h-5" />
            Comprendre notre méthode
          </a>
        </div>

        <div className="pt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-500 font-medium">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Titres fonciers vérifiés
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Transparence totale
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Accompagnement juridique
          </span>
        </div>
      </div>
    </section>
  );
}