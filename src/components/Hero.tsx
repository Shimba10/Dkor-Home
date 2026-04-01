'use client';
import Image from 'next/image';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&q=90',
];

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGES[0]}
          alt="Luxury interior design by D'KOR HOME"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-charcoal-950/55" />
        {/* Gradient overlay — top and bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/30 via-transparent to-charcoal-950/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p className="fade-up fade-up-1 text-gold-400 tracking-ultra text-[10px] uppercase font-light mb-8">
          Award-Winning · Dallas, Texas
        </p>

        {/* Headline */}
        <h1 className="fade-up fade-up-2 font-display text-white font-light leading-[1.1] mb-8">
          <span className="block text-5xl md:text-7xl lg:text-8xl">Luxury Interiors</span>
          <span className="block text-5xl md:text-7xl lg:text-8xl italic text-gold-300">Crafted for Life</span>
        </h1>

        {/* Subline */}
        <p className="fade-up fade-up-3 text-white/60 text-sm font-light tracking-wider max-w-xl mx-auto mb-12 leading-relaxed">
          D&apos;KOR HOME transforms homes throughout Dallas and beyond — combining luxury
          with livability in every space we touch.
        </p>

        {/* CTAs */}
        <div className="fade-up fade-up-4 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#portfolio" className="btn-gold-filled">View Our Work</a>
          <a href="#contact" className="btn-gold">Book a Consultation</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/30 text-[9px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold-500/60 to-transparent" />
      </div>
    </section>
  );
}
