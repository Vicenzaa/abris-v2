import { Search, FileCheck, Handshake, Key } from "lucide-react";

export default function ProcessSteps() {
  const steps = [
    {
      icon: <Search className="w-8 h-8 text-teal-500" />,
      step: "01",
      title: "Recherche & Sélection",
      description: "Parcourez nos projets vérifiés. Filtrez par localisation, budget, surface. Tous les documents juridiques sont accessibles en ligne."
    },
    {
      icon: <FileCheck className="w-8 h-8 text-teal-500" />,
      step: "02",
      title: "Audit & Vérification",
      description: "Notre équipe juridique audite indépendamment chaque titre foncier. Nous vous présentons un rapport complet avant toute décision."
    },
    {
      icon: <Handshake className="w-8 h-8 text-teal-500" />,
      step: "03",
      title: "Accompagnement Notarial",
      description: "Nous vous accompagnons chez le notaire pour la signature. Tous les frais sont décomposés transparentement, sans surprise."
    },
    {
      icon: <Key className="w-8 h-8 text-teal-500" />,
      step: "04",
      title: "Remise & Suivi",
      description: "Vous recevez les clés et les documents officiels. Nous assurons un suivi post-achat à 3 mois, 6 mois et 1 an."
    },
  ];

  return (
    <section className="py-20 bg-navy-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Un processus clair, étape par étape
          </h2>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            Nous avons conçu chaque étape pour réduire votre charge mentale 
            et éliminer l&apos;incertitude
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-teal-200 -translate-x-1/2 z-0" />
              )}
              
              <div className="relative z-10 bg-white p-8 rounded-2xl shadow-soft border border-navy-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-teal-50 rounded-xl">
                    {step.icon}
                  </div>
                  <span className="text-5xl font-bold text-navy-100">
                    {step.step}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-navy-900 mb-3">
                  {step.title}
                </h3>
                
                <p className="text-navy-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}