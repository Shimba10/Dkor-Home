import Image from 'next/image';

export default function About() {
  const pillars = [
    { title: 'Timeless Elegance', body: 'We design spaces that outlast trends — rooted in quality, proportion, and enduring beauty.' },
    { title: 'Curated to You', body: 'No two homes are alike. We begin by listening deeply to understand how you live, not just how you want things to look.' },
    { title: 'Seamless Execution', body: 'From mood board to move-in, we manage every detail, vendor, and contractor so you never have to.' },
  ];

  return (
    <section id="about" className="py-28 bg-charcoal-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Images collage */}
          <div className="relative h-[560px]">
            <div className="absolute top-0 left-0 w-3/4 h-4/5 img-zoom overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
                alt="Luxury living room design"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 h-2/5 img-zoom overflow-hidden border-4 border-charcoal-950">
              <Image
                src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80"
                alt="Design detail"
                fill
                className="object-cover"
                sizes="25vw"
              />
            </div>
            {/* Gold accent */}
            <div
              className="absolute"
              style={{
                bottom: '18%',
                left: '-16px',
                width: '1px',
                height: '120px',
                background: 'var(--gold)',
              }}
            />
            <div
              className="absolute"
              style={{
                bottom: '18%',
                left: '-24px',
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                transform: 'rotate(180deg)',
                fontSize: '9px',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                opacity: 0.7,
              }}
            >
              Est. Dallas, Texas
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-[10px] tracking-ultra uppercase text-gold-500 font-light mb-5">
              Our Philosophy
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-white font-light mb-6 leading-tight">
              Design That <br />
              <em className="text-gold-300 not-italic">Feels Like Home</em>
            </h2>
            <span className="divider-gold mb-8" />
            <p className="text-white/50 text-sm font-light leading-relaxed mb-5">
              D&apos;KOR HOME was founded on a single belief: luxury and livability are not
              opposites. Led by award-winning designer Dee Frazier, our Dallas-based studio
              has spent over two decades proving that beautiful spaces can also be deeply
              personal, warm, and livable.
            </p>
            <p className="text-white/50 text-sm font-light leading-relaxed mb-12">
              We&apos;ve been voted Best of Houzz, featured in the Kips Bay Decorator Showhouse,
              and trusted by hundreds of Dallas families to turn their houses into homes they
              love coming back to.
            </p>

            {/* Pillars */}
            <div className="space-y-8 border-t border-white/10 pt-10">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-5">
                  <div className="mt-1 w-4 h-px bg-gold-500 shrink-0 mt-2.5" />
                  <div>
                    <h4 className="text-white text-sm tracking-wider uppercase font-light mb-1">
                      {p.title}
                    </h4>
                    <p className="text-white/40 text-sm font-light leading-relaxed">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a href="#contact" className="btn-gold">
                Meet the Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
