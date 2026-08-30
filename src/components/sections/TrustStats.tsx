import { ShieldCheck, FileText, Clock, TrendingUp } from "lucide-react";

export default function TrustStats() {
  const stats = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-teal-500" />,
      value: "100%",
      label: "Titres fonciers vérifiés",
      description: "Audit juridique indépendant systématique"
    },
    {
      icon: <FileText className="w-8 h-8 text-teal-500" />,
      value: "0",
      label: "Frais cachés",
      description: "Décomposition complète des coûts"
    },
    {
      icon: <Clock className="w-8 h-8 text-teal-500" />,
      value: "45j",
      label: "Délai moyen de closing",
      description: "Processus optimisé et transparent"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-teal-500" />,
      value: "4.8/5",
      label: "Satisfaction client",
      description: "Survey annuelle auprès de nos clients"
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            La confiance se prouve, elle ne se promet pas.
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Des métriques concrètes qui témoignent de notre engagement
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100"
            >
              <div className="mb-4">{stat.icon}</div>
              <div className="text-4xl font-bold text-slate-900 mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-slate-800 mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-slate-600">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}