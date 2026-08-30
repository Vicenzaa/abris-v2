export default function Stats() {
  const stats = [
    { value: "100%", label: "Titres vérifiés" },
    { value: "0", label: "Frais cachés" },
    { value: "45j", label: "Délai moyen" },
    { value: "4.8/5", label: "Satisfaction" },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-800 mb-2">
                {stat.value}
              </div>
              <div className="text-slate-600 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}