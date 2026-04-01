import Image from 'next/image';

interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  specialties: string[];
}

export default function Team({ team }: { team: TeamMember[] }) {
  return (
    <section id="team" className="py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[10px] tracking-ultra uppercase text-gold-600 font-light mb-4">
            The Designers
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-charcoal-900 font-light mb-6">
            Meet Our Team
          </h2>
          <span className="divider-gold mx-auto" />
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member) => (
            <div key={member.id} className="group text-center">
              {/* Portrait */}
              <div className="relative mb-8 mx-auto" style={{ width: 260, height: 320 }}>
                <div className="img-zoom overflow-hidden w-full h-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700"
                    sizes="260px"
                  />
                </div>
                {/* Gold corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold-500 -translate-x-2 -translate-y-2" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold-500 translate-x-2 translate-y-2" />
              </div>

              {/* Info */}
              <h3 className="font-display text-2xl text-charcoal-900 font-light mb-1">
                {member.name}
              </h3>
              <p className="text-[10px] tracking-widest uppercase text-gold-600 font-light mb-4">
                {member.title}
              </p>
              <span className="divider-gold mx-auto mb-5" style={{ width: 32 }} />
              <p className="text-charcoal-500 text-sm font-light leading-relaxed mb-6 max-w-xs mx-auto">
                {member.bio}
              </p>

              {/* Specialties */}
              <div className="flex flex-wrap justify-center gap-2">
                {member.specialties.map((s) => (
                  <span
                    key={s}
                    className="text-[9px] tracking-widest uppercase text-charcoal-400 border border-charcoal-200 px-3 py-1"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
