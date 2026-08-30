// import { ShieldCheck, ArrowRight } from "lucide-react";

// export default function FinalCTA() {
//   return (
//     <section className="py-20 bg-navy-950 text-white relative overflow-hidden">
//       {/* Background effect */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.15),transparent_70%)]" />
      
//       <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
//         <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-sm font-medium mb-8">
//           <ShieldCheck className="w-4 h-4" />
//           <span>Aucun engagement, aucune pression</span>
//         </div>

//         <h2 className="text-4xl md:text-5xl font-bold mb-6">
//           Prêt à investir en toute sérénité ?
//         </h2>
        
//         <p className="text-xl text-navy-200 mb-10 max-w-2xl mx-auto">
//           Contactez-nous pour discuter de votre projet. 
//           Notre équipe vous répond sous 24h.
//         </p>

//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <a 
//             href="/contact" 
//             className="inline-flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-300 text-navy-950 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
//           >
//             Nous contacter
//             <ArrowRight className="w-5 h-5" />
//           </a>
          
//           <a 
//             href="/projets" 
//             className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors border border-white/20"
//           >
//             Voir les projets
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

import { ShieldCheck, ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-sm font-medium mb-8">
          <ShieldCheck className="w-4 h-4" />
          <span>Aucun engagement, aucune pression</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Prêt à investir en toute sérénité ?
        </h2>
        
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Contactez-nous pour discuter de votre projet. 
          Notre équipe vous répond sous 24h.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/contact" 
            className="inline-flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-300 text-slate-900 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Nous contacter
            <ArrowRight className="w-5 h-5" />
          </a>
          
          <a 
            href="/projets" 
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors border border-white/20"
          >
            Voir les projets
          </a>
        </div>
      </div>
    </section>
  );
}
