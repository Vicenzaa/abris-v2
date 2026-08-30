import { ArrowRight } from "lucide-react";

export default function FeaturedProjects() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Nos projets vérifiés
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Chaque projet est audité juridiquement avant d'être proposé. 
            Documents accessibles 24h/24.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-slate-200" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Projet {i}
                </h3>
                <p className="text-slate-600 mb-4">
                  Description du projet avec les informations clés.
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-primary-700 font-semibold">À partir de 15M FCFA</span>
                  <span className="text-slate-500">Dakar</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="/projects" 
            className="inline-flex items-center gap-2 bg-primary-800 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors"
          >
            Voir tous nos projets
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}