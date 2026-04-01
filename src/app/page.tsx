import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsBar from '@/components/StatsBar';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { SERVICES, PROJECTS, TESTIMONIALS, TEAM, STATS } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar stats={STATS} />
        <Services services={SERVICES} />
        <Portfolio projects={PROJECTS} />
        <About />
        <Team team={TEAM} />
        <Testimonials testimonials={TESTIMONIALS} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
