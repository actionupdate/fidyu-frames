import { useState, useEffect, ReactNode, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Phone, 
  Play, 
  X, 
  Menu, 
  ChevronRight, 
  Camera, 
  Video, 
  Scissors, 
  Zap, 
  DollarSign, 
  Award,
  Smartphone,
  MapPin,
  MessageCircle
} from 'lucide-react';

// --- Types ---

interface Service {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}

// --- Data ---

const SERVICES: Service[] = [
  {
    id: 'wedding',
    title: 'Wedding Shoot',
    description: 'Cinematic iPhone filmmaking capturing your most precious moments with a premium touch.',
    icon: <Video className="w-6 h-6" />,
  },
  {
    id: 'events',
    title: 'Event Shoot',
    description: 'Professional coverage for corporate events, parties, and gatherings.',
    icon: <Camera className="w-6 h-6" />,
  },
  {
    id: 'birthday',
    title: 'Birthday Shoot',
    description: 'Creative and fun video shoots to celebrate your special day.',
    icon: <Zap className="w-6 h-6" />,
  },
];

interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
}

const TEAM: TeamMember[] = [
  {
    id: 'nihal',
    name: 'Mohammed Nihal',
    role: 'iPhone Videographer and Editor',
    location: 'Malappuram, Kottakkal',
    image: 'https://lh3.googleusercontent.com/d/1UpAyAnylbVf6C3UNtU2C0x-P0gNdDLBg'
  },
  {
    id: 'midhlaj',
    name: 'Mohammed Midhlaj',
    role: 'iPhone Videographer and Editor',
    location: 'Malappuram, Othukkungal',
    image: 'https://picsum.photos/seed/midhlaj/800/1000'
  }
];

const TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: 'Rahul S.', role: 'Groom', content: 'Fidyu Frames captured our wedding so beautifully. The iPhone cinematic style is truly unique and the delivery was incredibly fast!' },
  { id: 't2', name: 'Anjali M.', role: 'Event Organizer', content: 'Professional, creative, and very easy to work with. The video quality exceeded our expectations.' },
  { id: 't3', name: 'Faisal K.', role: 'Parent', content: 'The birthday shoot for my son was amazing. Nihal has a great eye for storytelling.' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-black/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-serif font-bold tracking-tighter">
          FIDYU <span className="text-white/50">FRAMES</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-6 py-2 bg-white text-brand-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white/90 transition-all"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-black border-b border-white/10 p-6 flex flex-col space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium text-white/70 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="w-full py-3 bg-white text-brand-black text-center font-bold uppercase tracking-widest rounded-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/hero-cinematic/1920/1080?blur=2" 
          alt="Cinematic Background" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-transparent to-brand-black"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 mb-6 border border-white/20 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold text-white/60 backdrop-blur-sm">
            Kottakkal, Kerala
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tighter leading-none">
            FIDYU FRAMES
          </h1>
          <p className="text-xl md:text-2xl font-serif italic text-white/80 mb-4">
            Cinematic Stories. Shot on iPhone.
          </p>
          <p className="text-sm md:text-base text-white/50 uppercase tracking-[0.2em] mb-12 max-w-xl mx-auto">
            Premium videography & editing for those who value storytelling and speed.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#work" 
              className="group relative px-10 py-4 bg-white text-brand-black font-bold uppercase tracking-widest rounded-full overflow-hidden transition-all"
            >
              <span className="relative z-10">View Work</span>
              <div className="absolute inset-0 bg-white group-hover:scale-105 transition-transform duration-500"></div>
            </a>
            <a 
              href="#contact" 
              className="px-10 py-4 border border-white/20 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/5 transition-all"
            >
              Book Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </motion.div>
    </section>
  );
};


const ReelShowcase = () => {
  return (
    <section id="work" className="py-32 bg-brand-black overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center relative z-10">
        <motion.a 
          href="https://drive.google.com/drive/folders/1UBz71NcC8aVLAJxHe7HwrndkGzzO2O_h?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.5em] text-white/40 mb-6 block group-hover:text-white/60 transition-colors">
            Recent Work
          </span>
          <h2 className="text-5xl md:text-9xl font-serif font-bold text-white group-hover:text-white/80 transition-all duration-500 relative">
            Reel Showcase
            {/* Animated underline */}
            <span className="absolute -bottom-4 left-0 w-0 h-px bg-white/30 group-hover:w-full transition-all duration-700 ease-in-out"></span>
          </h2>
          <div className="mt-12 flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-[0.2em] text-white/30 group-hover:text-white transition-all duration-500">
            View All Projects <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </div>
        </motion.a>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TEAM.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden aspect-[4/5] group"
              >
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-xl font-serif font-bold">{member.name}</h3>
                  <p className="text-white/50 uppercase tracking-widest text-[10px] mt-1">{member.role}</p>
                  <p className="text-white/30 text-[9px] uppercase tracking-widest mt-1">{member.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">Crafting Cinematic Magic with iPhone.</h2>
            <div className="space-y-6 text-white/70 leading-relaxed text-lg">
              <p>
                Fidyu Frames was born out of a passion for storytelling and the incredible creative potential of mobile filmmaking. Based in Kottakkal, Kerala, we specialize in capturing life's most beautiful moments through a cinematic lens.
              </p>
              <p>
                We believe that great content doesn't always require massive rigs. By leveraging the power of the iPhone, we provide a nimble, non-intrusive, and high-quality videography experience that focuses on raw emotions and clean visuals.
              </p>
              <p>
                Whether it's a wedding, a corporate event, or a personal celebration, our goal is to deliver premium-looking videos with a fast turnaround time, optimized for today's social-first world.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <h4 className="text-3xl font-serif font-bold mb-2">100+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Projects Delivered</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif font-bold mb-2">50+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Happy Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Our Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-10 glass rounded-3xl hover:bg-white/10 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:bg-white group-hover:text-brand-black transition-all">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChoose = () => {
  const features = [
    { title: 'Fast Delivery', icon: <Zap /> },
    { title: 'Cinematic Quality', icon: <Award /> },
    { title: 'Affordable Pricing', icon: <DollarSign /> },
    { title: 'Mobile Expertise', icon: <Smartphone /> },
  ];

  return (
    <section className="py-24 bg-white text-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-black/40 mb-4 block">The Advantage</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Why Fidyu Frames?</h2>
            <p className="text-lg text-brand-black/70 mb-12 leading-relaxed">
              We bridge the gap between high-end production and accessibility. Our mobile-first approach allows us to be more creative, faster, and more affordable than traditional production houses.
            </p>
            
            <div className="space-y-6">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center">
                    {f.icon}
                  </div>
                  <span className="text-lg font-bold uppercase tracking-widest">{f.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/iphone-shoot/800/1000" 
                alt="iPhone Shooting" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 p-10 bg-brand-black text-white rounded-3xl hidden md:block">
              <p className="text-3xl font-serif font-bold italic">"Quality is not about the gear, it's about the vision."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">Client Love</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Testimonials</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 border border-white/10 rounded-3xl relative"
            >
              <div className="text-4xl font-serif text-white/20 absolute top-6 left-6">“</div>
              <p className="text-white/80 italic mb-8 relative z-10 leading-relaxed">
                {t.content}
              </p>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm">{t.name}</h4>
                <p className="text-xs text-white/40 mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-4 block">Get In Touch</span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-12">Let's Create Something Iconic.</h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/60">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-2">Location</h4>
                  <p className="text-xl">Kottakkal, Malappuram, Kerala</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/60">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-white/40 mb-2">Phone</h4>
                  <p className="text-xl">+91 9961009000</p>
                  <p className="text-xl">+91 8089442897</p>
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <a 
                  href="https://www.instagram.com/fidyu.frames?utm_source=ig_web_button_share_sheet&igsh" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-white text-brand-black flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="https://wa.me/919747313719" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <MessageCircle className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-3xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-white/30 transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-white/30 transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Service Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-white/30 transition-all appearance-none">
                  <option className="bg-brand-black">Wedding Shoot</option>
                  <option className="bg-brand-black">Event Shoot</option>
                  <option className="bg-brand-black">Birthday Shoot</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-white/30 transition-all" placeholder="Tell us about your project..."></textarea>
              </div>
              <button className="w-full py-5 bg-white text-brand-black font-bold uppercase tracking-widest rounded-xl hover:bg-white/90 transition-all shadow-xl shadow-white/5">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <a href="#" className="text-xl font-serif font-bold tracking-tighter">
            FIDYU <span className="text-white/50">FRAMES</span>
          </a>
          <p className="text-[10px] uppercase tracking-widest text-white/30 mt-2">
            © 2026 Fidyu Frames. All Rights Reserved.
          </p>
        </div>

        <div className="flex space-x-8">
          <a 
            href="https://www.instagram.com/fidyu.frames?utm_source=ig_web_button_share_sheet&igsh" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a 
            href="https://wa.me/919747313719" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors"
          >
            WhatsApp
          </a>
          <a href="#" className="text-[10px] uppercase tracking-widest font-bold text-white/40 hover:text-white transition-colors">YouTube</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-brand-black min-h-screen selection:bg-white selection:text-brand-black">
      <Navbar />
      <main>
        <Hero />
        <ReelShowcase />
        <About />
        <Services />
        <WhyChoose />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
