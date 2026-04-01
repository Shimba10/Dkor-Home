'use client';
import { useState } from 'react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const current = testimonials[active];

  return (
    <section id="testimonials" className="py-28 bg-cream">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Header */}
        <p className="text-[10px] tracking-ultra uppercase text-gold-600 font-light mb-4">
          Client Love
        </p>
        <h2 className="font-display text-5xl md:text-6xl text-charcoal-900 font-light mb-6">
          What Our Clients Say
        </h2>
        <span className="divider-gold mx-auto mb-16" />

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-8">
          {Array.from({ length: current.rating }).map((_, i) => (
            <svg key={i} width="16" height="16" fill="currentColor" className="text-gold-500">
              <path d="M8 1.25l1.854 3.756 4.146.602-3 2.925.708 4.127L8 10.508l-3.708 1.952.708-4.127L2 5.608l4.146-.602L8 1.25z" />
            </svg>
          ))}
        </div>

        {/* Quote */}
        <blockquote className="font-display text-2xl md:text-3xl text-charcoal-800 font-light italic leading-relaxed mb-8 min-h-[120px] flex items-center justify-center">
          &ldquo;{current.text}&rdquo;
        </blockquote>

        {/* Attribution */}
        <p className="text-charcoal-500 text-sm font-light tracking-wider">
          — {current.name}, <span className="text-gold-600">{current.location}</span>
        </p>

        {/* Controls */}
        <div className="flex justify-center items-center gap-6 mt-12">
          <button onClick={prev} aria-label="Previous" className="w-10 h-10 border border-charcoal-300 flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-colors">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 ${
                  i === active ? 'w-6 h-1 bg-gold-500' : 'w-1 h-1 bg-charcoal-300 rounded-full'
                }`}
              />
            ))}
          </div>

          <button onClick={next} aria-label="Next" className="w-10 h-10 border border-charcoal-300 flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-colors">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Mini cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 text-left">
          {testimonials.slice(0, 3).map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`p-6 border text-left transition-all duration-300 ${
                i === active
                  ? 'border-gold-400 bg-white shadow-md'
                  : 'border-charcoal-200 bg-white/50 hover:border-gold-300'
              }`}
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} width="10" height="10" fill="currentColor" className="text-gold-500">
                    <path d="M5 .75l1.16 2.35 2.59.376-1.875 1.828.443 2.58L5 6.567 2.682 7.804l.443-2.58L1.25 3.476l2.59-.376z" />
                  </svg>
                ))}
              </div>
              <p className="text-charcoal-600 text-xs font-light leading-relaxed line-clamp-3 mb-3">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="text-[10px] tracking-widest uppercase text-gold-600">{t.name}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
