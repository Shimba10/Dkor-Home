// All site data lives here — no backend needed.
// Edit this file to update services, projects, testimonials, team, and stats.

export const SERVICES = [
  {
    id: 'full-service',
    title: 'Full-Service Interior Design',
    description: 'Complete turnkey design from concept to installation — furniture, art, rugs, window treatments, lighting, and every finishing detail.',
    icon: 'home',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
  },
  {
    id: 'kitchen-bath',
    title: 'Kitchen & Bath Design',
    description: 'NKBA Award-Winning certified kitchen and bath designers creating functional, luxurious spaces tailored to your lifestyle and budget.',
    icon: 'layers',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  },
  {
    id: 'home-remodel',
    title: 'Home Renovation',
    description: 'Complete home remodeling project management. Our team works with Dallas\'s finest contractors to deliver on time, every time.',
    icon: 'tool',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  },
  {
    id: 'relocation',
    title: 'Relocation Design',
    description: 'Moving to Texas? We coordinate with relocation companies to have your new home beautifully designed from day one.',
    icon: 'map-pin',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  },
  {
    id: 'window-treatments',
    title: 'Custom Window Treatments',
    description: 'Custom panels, privacy shades, blinds, and shutters — designed and installed by our expert window coverings professionals.',
    icon: 'wind',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
  },
  {
    id: 'virtual',
    title: 'Virtual Design Consultation',
    description: 'Schedule a virtual meeting from your phone. We walk through your home as if we were there, giving expert advice anywhere in the US.',
    icon: 'video',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  },
];

export const PROJECTS = [
  {
    id: 'asian-inspired-estate',
    title: 'Modern Asian-Inspired Dallas Estate',
    category: 'Full Home',
    location: 'Dallas, TX',
    description: 'A complete transformation featuring hand-painted cathedral ceilings, custom cabinetry, and a curated collection of traditional and modern art.',
    tags: ['Luxury', 'Asian Inspired', 'Custom Furniture'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80',
    featured: true,
  },
  {
    id: 'kips-bay-showhouse',
    title: 'Kips Bay Decorator Showhouse 2020',
    category: 'Showhouse',
    location: 'Dallas, TX',
    description: 'Award-winning room in the inaugural Kips Bay Dallas Showhouse — a showcase of transitional luxury design.',
    tags: ['Award Winning', 'Showhouse', 'Luxury'],
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80',
    featured: true,
  },
  {
    id: 'spa-master-suite',
    title: 'Spa-Inspired Master Suite Remodel',
    category: 'Master Suite',
    location: 'Dallas, TX',
    description: 'A complete master suite transformation for a 1980s home — moving walls to create a serene spa-like retreat.',
    tags: ['Spa', 'Renovation', 'Master Bath'],
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80',
    featured: false,
  },
  {
    id: 'aquarium-living-room',
    title: 'Family Room with 150-Gallon Saltwater Aquarium',
    category: 'Living Room',
    location: 'Dallas, TX',
    description: 'A one-of-a-kind family room designed around a stunning 150-gallon saltwater aquarium as the focal centerpiece.',
    tags: ['Family Room', 'Unique', 'Custom'],
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80',
    featured: false,
  },
  {
    id: 'groin-vault-dining',
    title: 'Groin Vault Dining Room Makeover',
    category: 'Dining Room',
    location: 'Dallas, TX',
    description: 'Modern white upholstered dining chairs meet a breathtaking historical groin vault ceiling — timeless meets contemporary.',
    tags: ['Dining Room', 'Transitional', 'Custom Chairs'],
    image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=900&q=80',
    featured: true,
  },
  {
    id: 'teen-game-room',
    title: 'Stranger Things-Inspired Teen Game Room',
    category: 'Game Room',
    location: 'Dallas, TX',
    description: 'Designed for two Netflix-obsessed teens, this game room balances bold personality with everyday function.',
    tags: ['Teen Room', 'Game Room', 'Fun'],
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900&q=80',
    featured: false,
  },
];

export const TESTIMONIALS = [
  { id: 1, name: 'Lorrie S.', location: 'Dallas, TX', text: "D'KOR is fantastic! They really understood what we wanted and delivered in a big way! Can't wait to do the next room with them.", rating: 5 },
  { id: 2, name: 'Johnetta A.', location: 'Dallas, TX', text: 'Awesome interior design advice. Needed a second opinion and had a wonderful experience with beautiful results.', rating: 5 },
  { id: 3, name: 'Katrina L.', location: 'Prosper, TX', text: "D'KOR HOME is very professional. We look forward to the finished project.", rating: 5 },
  { id: 4, name: 'Anonymous', location: 'Dallas, TX', text: 'Very personable. No snobby, out of touch feel. And they were willing to work within my interior design budget.', rating: 5 },
  { id: 5, name: 'Judy M.', location: 'Dallas, TX', text: 'She helped us select furniture for some challenging small spaces. Personable and dependable — I highly recommend D\'KOR HOME.', rating: 5 },
  { id: 6, name: 'Anonymous Client', location: 'Las Colinas, TX', text: 'Lori picked out a gorgeous rug that pulled in all the colors we wanted. The furniture is excellent quality and beautiful.', rating: 5 },
];

export const TEAM = [
  {
    id: 'dee-frazier',
    name: 'Dee Frazier',
    title: "Chief D'KORator & Founder",
    bio: 'Award-winning interior designer, voted Best of Houzz for Dallas. With over 20 years of experience, Dee leads every project with passion, precision, and an eye for timeless design.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
    specialties: ['Luxury Residential', 'Transitional Design', 'Art Curation'],
  },
  {
    id: 'danielle',
    name: 'Danielle',
    title: 'Senior Interior Designer',
    bio: 'NKBA-certified kitchen and bath designer bringing meticulous craft to every renovation. Voted Best Bath Designer in Dallas Metro.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
    specialties: ['Bath Design', 'Kitchen Design', 'Renovation Management'],
  },
  {
    id: 'lori-yusten',
    name: 'Lori Yusten',
    title: 'Interior Designer & Decorator',
    bio: 'Known for her warmth and dependability, Lori excels at furniture selection and space planning for every room and budget.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80',
    specialties: ['Furniture Selection', 'Space Planning', 'Accessorizing'],
  },
];

export const STATS = {
  years_experience: 20,
  projects_completed: 500,
  awards: 12,
  states_served: 48,
};
