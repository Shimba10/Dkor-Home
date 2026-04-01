import Image from 'next/image';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export default function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[10px] tracking-ultra uppercase text-gold-600 font-light mb-4">
            What We Offer
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-charcoal-900 font-light mb-6">
            Our Services
          </h2>
          <span className="divider-gold mx-auto mb-6" />
          <p className="text-charcoal-500 text-sm font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            From full-home transformations to virtual consultations, we tailor every
            engagement to your vision, lifestyle, and budget.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-charcoal-100">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-ivory group cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="img-zoom h-56 relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-charcoal-950/20 group-hover:bg-charcoal-950/10 transition-colors duration-500" />
              </div>

              {/* Text */}
              <div className="p-8 border-b border-charcoal-100">
                <h3 className="font-display text-2xl text-charcoal-900 font-light mb-3 group-hover:text-gold-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <span className="divider-gold mb-4" style={{ width: 32 }} />
                <p className="text-charcoal-500 text-sm font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a href="#contact" className="btn-gold">
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
