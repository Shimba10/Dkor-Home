'use client';
import { useState } from 'react';

const PROJECT_TYPES = [
  'Full-Service Interior Design',
  'Kitchen & Bath Design',
  'Home Renovation',
  'Relocation Design',
  'Window Treatments',
  'Virtual Consultation',
  'Other',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', project_type: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setMsg(data.message);
        setForm({ name: '', email: '', phone: '', project_type: '', message: '' });
      } else {
        throw new Error();
      }
    } catch {
      setStatus('error');
      setMsg('Something went wrong. Please call us directly at (469) 337-7777.');
    }
  };

  return (
    <section id="contact" className="py-28 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left — Info */}
          <div>
            <p className="text-[10px] tracking-ultra uppercase text-gold-500 font-light mb-5">
              Get In Touch
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-white font-light mb-6 leading-tight">
              Let&apos;s Design <br />
              <em className="text-gold-300 not-italic">Your Dream Home</em>
            </h2>
            <span className="divider-gold mb-8" />
            <p className="text-white/50 text-sm font-light leading-relaxed mb-12">
              Every great space begins with a conversation. Tell us about your project
              and one of our designers will be in touch within 24 hours.
            </p>

            {/* Contact details */}
            <div className="space-y-8">
              {[
                { label: 'Phone', value: '(469) 337-7777', href: 'tel:4693377777' },
                { label: 'Email', value: 'info@dkorhome.com', href: 'mailto:info@dkorhome.com' },
                { label: 'Studio', value: '5600 W. Lovers Ln, Dallas TX 75209', href: '#' },
              ].map((item) => (
                <div key={item.label} className="flex gap-5 items-start">
                  <div className="w-px h-10 bg-gold-600 shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-gold-500 font-light mb-1">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      className="text-white/70 text-sm font-light hover:text-gold-300 transition-colors"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Houzz badge */}
            <div className="mt-14 p-6 border border-white/10 inline-block">
              <p className="text-[10px] tracking-widest uppercase text-white/40 mb-1">Recognised By</p>
              <p className="font-display text-2xl text-gold-400 font-light">Best of Houzz</p>
              <p className="text-white/30 text-xs font-light">Dallas, TX · Multiple Years</p>
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-white/5 border border-white/10 p-10">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-14 h-14 border border-gold-500 flex items-center justify-center mb-6">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-400">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl text-white font-light mb-3">Thank You</h3>
                <p className="text-white/50 text-sm font-light">{msg}</p>
                <button onClick={() => setStatus('idle')} className="btn-gold mt-8">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display text-2xl text-white font-light mb-2">
                  Book a Consultation
                </h3>
                <span className="divider-gold" style={{ width: 32 }} />

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/40 font-light mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      className="w-full bg-transparent border-b border-white/20 focus:border-gold-500 text-white text-sm font-light py-2.5 outline-none transition-colors placeholder:text-white/20"
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/40 font-light mb-2">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      className="w-full bg-transparent border-b border-white/20 focus:border-gold-500 text-white text-sm font-light py-2.5 outline-none transition-colors placeholder:text-white/20"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                {/* Phone + Project type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/40 font-light mb-2">
                      Phone
                    </label>
                    <input
                      value={form.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      className="w-full bg-transparent border-b border-white/20 focus:border-gold-500 text-white text-sm font-light py-2.5 outline-none transition-colors placeholder:text-white/20"
                      placeholder="(214) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/40 font-light mb-2">
                      Project Type
                    </label>
                    <select
                      value={form.project_type}
                      onChange={(e) => set('project_type', e.target.value)}
                      className="w-full bg-charcoal-900 border-b border-white/20 focus:border-gold-500 text-white/60 text-sm font-light py-2.5 outline-none transition-colors"
                    >
                      <option value="">Select a service</option>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] tracking-widest uppercase text-white/40 font-light mb-2">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-gold-500 text-white text-sm font-light py-2.5 outline-none transition-colors resize-none placeholder:text-white/20"
                    placeholder="Describe your space, style preferences, timeline, and budget…"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-xs font-light">{msg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-gold-filled w-full disabled:opacity-50"
                >
                  {status === 'loading' ? 'Sending…' : 'Submit Inquiry'}
                </button>

                <p className="text-white/20 text-[10px] tracking-wide text-center font-light">
                  We respond within 24 hours · No commitment required
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
