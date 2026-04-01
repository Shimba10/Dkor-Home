interface Stats {
  years_experience: number;
  projects_completed: number;
  awards: number;
  states_served: number;
}

export default function StatsBar({ stats }: { stats: Stats }) {
  const items = [
    { value: `${stats.years_experience}+`, label: 'Years Experience' },
    { value: `${stats.projects_completed}+`, label: 'Projects Completed' },
    { value: `${stats.awards}`, label: 'Design Awards' },
    { value: `${stats.states_served}`, label: 'States Served' },
  ];

  return (
    <section className="bg-charcoal-900 py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
        {items.map((item, i) => (
          <div key={i} className="text-center">
            <p className="font-display text-5xl text-gold-400 font-light mb-2">{item.value}</p>
            <p className="text-[10px] tracking-widest uppercase text-white/40 font-light">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
