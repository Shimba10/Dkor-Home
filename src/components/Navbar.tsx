'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Story', href: '#about' },
  { label: 'Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-charcoal-950/95 backdrop-blur-sm py-3 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-display text-2xl text-white tracking-widest font-light">
            D<span style={{ color: 'var(--gold)' }}>'</span>KOR
          </span>
          <span className="text-[9px] tracking-ultra text-gold-400 uppercase font-sans font-light">
            HOME INTERIORS
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[10px] tracking-widest uppercase text-white/70 hover:text-gold-400 transition-colors duration-300 font-light"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-gold text-[10px] !py-2.5 !px-6"
          >
            Book Consultation
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-charcoal-950 border-t border-gold-800/30 px-6 py-8 flex flex-col gap-6">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-[11px] tracking-widest uppercase text-white/70 hover:text-gold-400 transition-colors font-light"
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-gold text-center">
            Book Consultation
          </a>
        </div>
      )}
    </header>
  );
}
