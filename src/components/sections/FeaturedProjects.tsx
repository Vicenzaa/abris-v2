import { ArrowRight, MapPin, FileCheck, Eye, Clock } from "lucide-react";

interface Project {
  id: string;
  title: string;
  location: string;
  surface: number;
  price: number;
  status: "available" | "reserved" | "sold";
  legalStatus: "verified" | "pending" | "in-progress";
  hasDocuments: boolean;
  image?: string;
}

const projects: Project[] = [
  {
    id: "1",
    title: "Lotissement Les Jardins de Diamniadio",
    location: "Diamniadio, Dakar",
    surface: 500,
    price: 25000000,
    status: "available",
    legalStatus: "verified",
    hasDocuments: true,
  },
  {
    id: "2",
    title: "Terrain Viabilisé à Saly",
    location: "Saly, Thiès",
    surface: 800,
    price: 45000000,
    status: "available",
    legalStatus: "verified",
    hasDocuments: true,
  },
  {
    id: "3",
    title: "Parcelle Résidentielle à Mbour",
    location: "Mbour, Thiès",
    surface: 600,
    price: 32000000,
    status: "available",
    legalStatus: "in-progress",
    hasDocuments: false,
  },
];

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR', { style: 'decimal' }).format(price) + ' FCFA';
};

const getLegalBadge = (status: string) => {
  switch (status) {
    case "verified":
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
          <FileCheck className="w-3 h-3" />
          Titre vérifié
        </span>
      );
    case "in-progress":
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
          <Clock className="w-3 h-3" />
          Audit en cours
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-navy-100 text-navy-700 text-xs font-semibold">
          En attente
        </span>
      );
  }
};

export default function FeaturedProjects() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Projets disponibles
            </h2>
            <p className="text-lg text-navy-600 max-w-2xl">
              Chaque projet est audité juridiquement avant d&apos;être proposé. 
              Documents accessibles 24h/24 pour la diaspora.
            </p>
          </div>
          <a 
            href="/projets" 
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold transition-colors"
          >
            Voir tous les projets
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-2xl border border-navy-100 shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden group"
            >
              {/* Image placeholder */}
              <div className="aspect-video bg-navy-100 relative">
                <div className="absolute top-4 left-4">
                  {getLegalBadge(project.legalStatus)}
                </div>
                {project.hasDocuments && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold">
                      <FileCheck className="w-3 h-3" />
                      Docs en ligne
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-teal-600 transition-colors">
                  {project.title}
                </h3>
                
                <div className="flex items-center gap-2 text-navy-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{project.location}</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-navy-900">
                      {formatPrice(project.price)}
                    </div>
                    <div className="text-sm text-navy-600">
                      {project.surface} m²
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <a 
                    href={`/projets/${project.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-4 py-3 rounded-lg font-semibold text-sm transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    Voir les détails
                  </a>
                  <a 
                    href={`/contact?project=${project.id}`}
                    className="inline-flex items-center justify-center bg-teal-500 hover:bg-teal-400 text-white px-4 py-3 rounded-lg font-semibold text-sm transition-colors"
                  >
                    Contacter
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}