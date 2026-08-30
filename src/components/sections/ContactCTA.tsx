import { ShieldCheck } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <ShieldCheck className="w-16 h-16 text-primary-400 mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Prêt à investir en toute sérénité ?
        </h2>
        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
          Contactez-nous pour discuter de votre projet. 
          Aucun engagement, aucune pression.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/contact" 
            className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-xl font-semibold transition-colors"
          >
            Nous contacter
          </a>
          <a 
            href="/about" 
            className="inline-flex items-center justify-center gap-2 border border-slate-600 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-semibold transition-colors"
          >
            En savoir plus
          </a>
        </div>
      </div>
    </section>
  );
}