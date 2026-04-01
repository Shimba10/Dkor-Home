export default function Footer() {
  const links = {
    Services: ['Full-Service Design', 'Kitchen & Bath', 'Home Renovation', 'Relocation Design', 'Window Treatments', 'Virtual Consultation'],
    Company:  ['Our Story', 'Portfolio', 'Meet the Team', 'Press & Awards', 'Testimonials'],
    Connect:  ['Instagram', 'Houzz', 'Pinterest', 'Facebook'],
  };

  return (
    <footer className="bg-charcoal-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <p className="font-display text-3xl text-white tracking-widest font-light">
                D<span style={{ color: 'var(--gold)' }}>'</span>KOR
              </p>
              <p className="text-[9px] tracking-ultra text-gold-500 uppercase font-light">
                HOME INTERIORS
              </p>
            </div>
            <p className="text-white/30 text-sm font-light leading-relaxed max-w-xs mb-8">
              Award-winning interior design studio serving Dallas, Texas and clients
              nationwide. Luxury made livable.
            </p>
            <div className="space-y-2 text-sm font-light">
              <p className="text-white/40">
                <span className="text-gold-600 mr-2">T</span>
                <a href="tel:4693377777" className="hover:text-gold-400 transition-colors">(469) 337-7777</a>
              </p>
              <p className="text-white/40">
                <span className="text-gold-600 mr-2">E</span>
                <a href="mailto:info@dkorhome.com" className="hover:text-gold-400 transition-colors">info@dkorhome.com</a>
              </p>
              <p className="text-white/40">
                <span className="text-gold-600 mr-2">A</span>
                5600 W. Lovers Ln, Dallas TX 75209
              </p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-[10px] tracking-widest uppercase text-gold-500 font-light mb-5">
                {group}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/30 text-sm font-light hover:text-gold-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-[10px] tracking-wider font-light">
            © {new Date().getFullYear()} D&apos;KOR HOME Interiors. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((l) => (
              <a key={l} href="#" className="text-white/20 text-[10px] tracking-wider font-light hover:text-gold-500 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
