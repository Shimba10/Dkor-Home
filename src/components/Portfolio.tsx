import Image from 'next/image';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  tags: string[];
  image: string;
  featured: boolean;
}

export default function Portfolio({ projects }: { projects: Project[] }) {
  return (
    <section id="portfolio" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[10px] tracking-ultra uppercase text-gold-600 font-light mb-4">
            Our Work
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-charcoal-900 font-light mb-6">
            Portfolio
          </h2>
          <span className="divider-gold mx-auto mb-6" />
          <p className="text-charcoal-500 text-sm font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            Every space tells a story. Here are a few of ours.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`group relative img-zoom overflow-hidden bg-charcoal-900 ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className={`relative ${i === 0 ? 'h-[520px] md:h-full min-h-[480px]' : 'h-72'}`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  sizes={i === 0 ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-7 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] tracking-widest uppercase text-gold-400 border border-gold-700/50 px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-display text-white font-light leading-tight mb-1"
                    style={{ fontSize: i === 0 ? '1.75rem' : '1.25rem' }}
                  >
                    {project.title}
                  </h3>

                  <p className="text-gold-400/70 text-[10px] tracking-widest uppercase mb-3">
                    {project.category} · {project.location}
                  </p>

                  <p className="text-white/60 text-xs font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-md">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a href="#contact" className="btn-gold">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
