import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  ChevronRight, 
  Star, 
  Menu, 
  X, 
  Home, 
  Hammer, 
  ShieldCheck, 
  Clock, 
  Award,
  ArrowRight,
  Droplets,
  Construction,
  Wrench,
  Search,
  Building2,
  Quote,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Button = ({ children, variant = 'primary', className = '', ...props }: any) => {
  const baseStyles = "px-6 py-3 font-semibold transition-all duration-300 rounded-sm inline-flex items-center justify-center gap-2 text-sm uppercase tracking-wider";
  const variants: any = {
    primary: "bg-brand-red text-white hover:bg-red-700 shadow-lg shadow-red-900/20",
    secondary: "bg-transparent border-2 border-accent-black text-accent-black hover:bg-accent-black hover:text-white",
    outline: "border-2 border-white text-white hover:bg-white hover:text-accent-black",
    ghost: "text-accent-black hover:bg-soft-gray"
  };
  
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionTitle = ({ subtitle, title, centered = false, dark = false }: any) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    {subtitle && (
      <span className="text-brand-red font-bold text-xs uppercase tracking-[0.2em] mb-3 block">
        {subtitle}
      </span>
    )}
    <h2 className={`text-3xl md:text-4xl font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-accent-black'}`}>
      {title}
    </h2>
    <div className={`h-1 w-20 bg-brand-red mt-4 ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

// --- Sections ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex flex-col">
          <a href="/" className="block">
            <img 
              src="/logo.png" 
              alt="London City Roofing company logo" 
              className="h-12 w-auto"
            />
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {['Home', 'Services', 'About', 'Projects', 'Roof Repairs', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="text-sm font-bold text-dark-charcoal uppercase tracking-widest hover:text-brand-red transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button>Get a Free Quote</Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-accent-black p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-light-gray overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
              {['Home', 'Services', 'About', 'Projects', 'Roof Repairs', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-lg font-bold text-dark-charcoal uppercase tracking-widest"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <Button className="w-full">Get a Free Quote</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1778169192/Ultra-realistic_wide-angle_photo_of_a_202605071751.jpg" 
        alt="Modern Roof Architecture" 
        className="w-full h-full object-cover object-bottom"
        loading="eager"
      />
      {/* Visual dark gradient overlay to ensure text readability as requested */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
    </div>
    
    <div className="container mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white max-w-xl"
        >
          <span className="inline-block bg-brand-red text-white text-[10px] md:text-xs font-bold px-3 py-1 uppercase tracking-[0.2em] mb-6">
            TRUSTED ROOFING SPECIALISTS IN LONDON
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] uppercase tracking-tighter mb-6">
            RELIABLE <br />
            ROOFING <br />
            <span className="text-brand-red">MADE SIMPLE</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-medium mb-10 leading-relaxed max-w-lg">
            We deliver high-quality roofing solutions across London, built for durability, safety, and long-term protection.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="py-4 px-8 text-base">Get a Free Quote</Button>
            <Button variant="outline" className="py-4 px-8 text-base">
              Call Now: 0800 488 0683
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:flex justify-end"
        >
          <div className="bg-white p-8 border-l-8 border-brand-red shadow-2xl max-w-xs">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-brand-red flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-accent-black uppercase text-sm tracking-widest">50+ Years</h4>
                  <p className="text-xs text-slate-500 mt-1 uppercase font-medium tracking-wider">Combined Experience</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck className="text-brand-red flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-accent-black uppercase text-sm tracking-widest">Fully Insured</h4>
                  <p className="text-xs text-slate-500 mt-1 uppercase font-medium tracking-wider">Public & Employer Liability</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-brand-red flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-accent-black uppercase text-sm tracking-widest">Free Inspections</h4>
                  <p className="text-xs text-slate-500 mt-1 uppercase font-medium tracking-wider">No Obligation Surveys</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const servicesList = [
    { 
      title: "New Roof Installation", 
      icon: <Home className="text-brand-red" size={32} />, 
      desc: "Complete roofing replacements and new builds using premium slate, tile, and stone materials." 
    },
    { 
      title: "Flat Roofing", 
      icon: <Construction className="text-brand-red" size={32} />, 
      desc: "Specialist GRP Fiberglass, EPDM rubber, and felt membranes for durable, leak-free flat roofs." 
    },
    { 
      title: "Roof Repairs", 
      icon: <Wrench className="text-brand-red" size={32} />, 
      desc: "Prompt identifying and fixing of leaks, damp, bird damage, and storm-related roof issues." 
    },
    { 
      title: "Chimney Repairs", 
      icon: <Building2 className="text-brand-red" size={32} />, 
      desc: "Re-pointing, leadwork, and structural maintenance for safe and aesthetically pleasing chimneys." 
    },
    { 
      title: "Guttering Services", 
      icon: <Droplets className="text-brand-red" size={32} />, 
      desc: "Installation, cleaning, and repair of uPVC or metal guttering systems for perfect water flow." 
    },
    { 
      title: "Roof Inspections", 
      icon: <Search className="text-brand-red" size={32} />, 
      desc: "Detailed photographic surveys and structural assessments for homeowners and homebuyers." 
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle 
          subtitle="EXPERT SOLUTIONS" 
          title="Our Roofing Services" 
          centered 
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 bg-soft-gray border-b-4 border-transparent hover:border-brand-red transition-all duration-300 group shadow-sm hover:shadow-xl"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-accent-black mb-4 uppercase tracking-tight">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed text-sm font-medium">
                {service.desc}
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-xs font-bold text-brand-red uppercase tracking-widest hover:gap-3 transition-all">
                Learn More <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BeforeAfter = () => {
  const cases = [
    { 
      title: "Victorian Slate Restoration", 
      before: "/Victorian Slate Restoration-BEFORE.jpeg",
      after: "/Victorian Slate Restoration-AFTER.jpeg"
    },
    { 
      title: "Flat Roof Waterproofing", 
      before: "/Flat Roof Waterproofing-before.jpeg",
      after: "/Flat Roof Waterproofing-after.jpeg"
    },
    { 
      title: "Emergency Storm Repair", 
      before: "/Emergency Storm Repair-before.jpeg",
      after: "/Emergency Storm Repair-after.jpeg"
    }
  ];

  const [activeTab, setActiveTab] = useState<Record<number, 'before' | 'after'>>({
    0: 'after',
    1: 'after',
    2: 'after'
  });

  const toggle = (idx: number) => {
    setActiveTab(prev => ({
      ...prev,
      [idx]: prev[idx] === 'before' ? 'after' : 'before'
    }));
  };

  return (
    <section id="projects" className="py-24 bg-light-gray">
      <div className="container mx-auto px-4">
        <SectionTitle 
          subtitle="VISIBLE RESULTS" 
          title="Roof Repair Before & After" 
          centered 
        />
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, idx) => (
            <div key={idx} className="bg-white rounded-sm overflow-hidden shadow-lg group">
              <div className="relative aspect-[4/3] cursor-pointer" onClick={() => toggle(idx)}>
                <img 
                  src={activeTab[idx] === 'before' ? item.before : item.after} 
                  alt={idx === 0 
                    ? (activeTab[idx] === 'before' 
                      ? "Victorian slate roof before restoration in Central London showing damaged and missing tiles" 
                      : "Victorian slate roof after professional restoration in Central London with new aligned slate tiles")
                    : idx === 1
                    ? (activeTab[idx] === 'before'
                      ? "Flat roof before waterproofing in London showing pooling water and damaged membrane"
                      : "Flat roof after professional waterproofing installation in London with smooth EPDM membrane finish")
                    : idx === 2
                    ? (activeTab[idx] === 'before'
                      ? "Roof storm damage before emergency repair in London showing missing and broken tiles"
                      : "Roof after emergency storm repair in London with newly installed matching roof tiles")
                    : item.title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                  {activeTab[idx] === 'before' ? 'Before' : 'After'}
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    Click to toggle <ChevronRight size={14} />
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-accent-black uppercase tracking-tight truncate">{item.title}</h4>
                <p className="text-xs text-slate-500 mt-2 uppercase tracking-widest font-semibold">Central London Project</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <SectionTitle subtitle="OUR ADVANTAGE" title="Why London City Roofing?" />
          <div className="space-y-8 mt-8">
            {[
              { title: "24/7 Emergency Roofing", desc: "Rapid response teams available day and night to secure your property after storm damage or emergencies." },
              { title: "Fully Licensed & Insured", desc: "Peace of mind with comprehensive public liability insurance and industry-standard safety certifications." },
              { title: "Competitive Pricing", desc: "Premium quality roofing services at fair, transparent prices with no hidden costs or surprise additions." },
              { title: "10-Year Workmanship Guarantee", desc: "We stand by our work. All major installations come with a full insurance-backed 10-year guarantee." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="bg-brand-red/10 p-3 h-fit flex-shrink-0">
                  <CheckCircle2 className="text-brand-red" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent-black uppercase tracking-tight mb-2">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 p-4 bg-brand-red">
            <img 
              src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=800" 
              alt="Professional Roofer" 
              className="w-full aspect-[4/5] object-cover shadow-2xl"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-soft-gray -z-0"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-dotted-pattern opacity-5 -z-10"></div>
        </motion.div>
      </div>
    </div>
  </section>
);

const ServiceAreaMap = () => (
  <section className="py-24 bg-soft-gray relative overflow-hidden">
    {/* Map Background Pattern */}
    <div className="absolute inset-0 opacity-[0.03] flex items-center justify-center pointer-events-none">
       <svg viewBox="0 0 800 400" className="w-[150%] h-auto">
        <path d="M100,100 C150,50 250,50 300,100 S450,150 500,100 S650,50 700,100" stroke="black" strokeWidth="2" fill="none" />
        {/* Simple dots for map feel */}
        {Array.from({ length: 150 }).map((_, i) => (
          <circle key={i} cx={Math.random() * 800} cy={Math.random() * 400} r="1.5" fill="black" />
        ))}
      </svg>
    </div>

    <div className="container mx-auto px-4 relative z-10 text-center">
      <SectionTitle 
        subtitle="WHERE WE WORK" 
        title="Serving London & Surrounding Areas" 
        centered 
      />
      <div className="max-w-3xl mx-auto mb-12">
        <p className="text-lg text-slate-600 font-medium leading-relaxed">
          Based in the heart of the city, we cover every London borough including Westminster, Kensington, Camden, 
          and all Greater London areas within the M25.
        </p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {['City of London', 'Westminster', 'Kensington', 'Chelsea', 'Camden', 'Hackney', 'Greenwich', 'Islington', 'Lambeth', 'Richmond'].map((area) => (
          <span key={area} className="px-4 py-2 bg-white font-bold text-xs uppercase tracking-widest text-accent-black shadow-sm border border-light-gray">
            <span className="text-brand-red mr-2">●</span> {area}
          </span>
        ))}
        <span className="px-4 py-2 bg-white font-bold text-xs uppercase tracking-widest text-accent-black shadow-sm border border-light-gray">
          <span className="text-brand-red mr-2">●</span> & MORE
        </span>
      </div>

      <div className="bg-accent-black text-white p-10 md:p-16 max-w-4xl mx-auto shadow-2xl skew-x-[-1deg]">
        <div className="skew-x-[1deg]">
          <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6">Ready to expert service?</h3>
          <p className="text-white/70 mb-10 max-w-lg mx-auto font-medium">Book your free, professional roof survey today. No strings attached.</p>
          <Button className="py-4 px-10 text-base border-brand-red bg-brand-red text-white">Book Your Free Roof Survey</Button>
        </div>
      </div>
    </div>
  </section>
);

const Process = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <SectionTitle 
        subtitle="STEP BY STEP" 
        title="How London City Roofing Works" 
        centered 
      />
      <div className="grid md:grid-cols-3 gap-12 relative mt-16">
        {/* Connecting Lines Desktop */}
        <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-light-gray -z-10"></div>
        
        {[
          { icon: <Search size={40} />, title: "Free Roof Inspection", desc: "We conduct a thorough audit of your roof using high-res photography and manual inspection." },
          { icon: <Quote size={40} />, title: "Detailed Quotation", desc: "Receive a transparent, fixed-price quote outlining all materials, labor, and timeframes." },
          { icon: <Construction size={40} />, title: "Professional Installation", desc: "Our expert team executes the project with minimal noise and maximum property protection." }
        ].map((step, idx) => (
          <div key={idx} className="text-center group">
            <div className="w-24 h-24 bg-white border-2 border-brand-red text-brand-red mx-auto flex items-center justify-center mb-8 relative group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
              {step.icon}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent-black text-white text-xs font-bold flex items-center justify-center">
                0{idx + 1}
              </div>
            </div>
            <h4 className="text-xl font-bold text-accent-black uppercase mb-4 tracking-tight">{step.title}</h4>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto font-medium">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-soft-gray">
    <div className="container mx-auto px-4">
      <SectionTitle 
        subtitle="CLIENT FEEDBACK" 
        title="What Our Clients Say" 
        centered 
      />
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "Robert Wilson", pos: "Homeowner in Fulham", review: "The team at London City Roofing were exceptional. They found the leak that 3 other roofers missed and fixed it the same day." },
          { name: "Sarah Jenkins", pos: "Property Developer", review: "I've used them for 5 new builds now. Their slate work is unmatched in London. Reliable, on time, and professional." },
          { name: "David Thompson", pos: "Commercial Manager", review: "Fantastic flat roof replacement. The EPDM finish is perfect and the 20-year warranty gives us complete peace of mind." }
        ].map((t, idx) => (
          <div key={idx} className="bg-white p-8 shadow-md border-t-4 border-brand-red">
            <div className="flex gap-1 text-brand-red mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-600 italic mb-8 leading-relaxed font-serif text-lg">"{t.review}"</p>
            <div>
              <h5 className="font-bold text-accent-black uppercase tracking-widest text-xs">{t.name}</h5>
              <p className="text-[10px] text-brand-red font-bold uppercase mt-1 tracking-widest">{t.pos}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TeamSection = () => {
  const teamMembers = [
    {
      name: "James Walker",
      role: "Senior Roofing Specialist",
      text: "15+ years experience in residential and commercial roofing.",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Daniel Harris",
      role: "Flat Roofing Expert",
      text: "Specialist in EPDM, GRP and modern flat roof systems.",
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Michael Turner",
      role: "Roof Repair Technician",
      text: "Focused on emergency repairs and long-term durability.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Robert Collins",
      role: "Site Supervisor",
      text: "Oversees quality control and safety compliance on all projects.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400"
    }
  ];

  return (
    <section id="about-team" className="py-24 bg-accent-black relative overflow-hidden">
      {/* Decorative overlay */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 blur-[120px] rounded-full -mr-48 -mt-48"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle 
          subtitle="OUR TEAM" 
          title="Meet London’s Roofing Professionals" 
          centered 
          dark
        />
        <div className="max-w-3xl mx-auto text-center mb-16 -mt-8">
          <p className="text-white/60 font-medium leading-relaxed">
            Our experienced team delivers high-quality roofing solutions across London with precision, safety, and craftsmanship.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 p-8 rounded-sm hover:bg-white/[0.08] transition-all duration-500 text-center border border-white/10 group overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              
              <div className="mb-6 relative inline-block">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-32 h-32 rounded-full object-cover border-4 border-white/10 group-hover:border-brand-red/50 mx-auto transition-colors duration-500"
                  loading="lazy"
                />
                <div className="absolute -bottom-2 -right-2 bg-brand-red w-8 h-8 rounded-full flex items-center justify-center border-4 border-accent-black">
                   <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>
              <h4 className="text-lg font-bold text-white uppercase tracking-tight mb-1">{member.name}</h4>
              <p className="text-brand-red text-[10px] font-black uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-white/40 text-xs leading-relaxed font-semibold">{member.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 pt-12 border-t border-white/10 text-center">
           <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-6">Speak Directly With Our Roofing Experts Today</h3>
           <Button>Get a Free Quote</Button>
        </div>
      </div>
    </section>
  );
};

const StrongCTA = () => (
  <section className="py-20 bg-brand-red">
    <div className="container mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
          Need Reliable Roofing in London?
        </h2>
        <p className="text-white/80 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto">
          Speak to our team today and receive your free no-obligation quote.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-red px-10 py-4 text-base">
            Get My Free Quote
          </Button>
          <a href="tel:08004880683" className="px-10 py-4 bg-accent-black text-white font-bold uppercase text-base tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-2">
            <Phone size={20} /> 0800 488 0683
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="pt-24 pb-12 bg-accent-black text-white">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <a href="/" className="block mb-8">
            <img 
              src="/logo.png" 
              alt="London City Roofing company logo" 
              className="h-10 w-auto"
            />
          </a>
          <p className="text-white/50 text-sm leading-relaxed mb-8">
            The #1 trusted name in London roofing for over two decades. Specializing in high-end residential and commercial roofing solutions.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer">
              <Phone size={18} />
            </div>
            <div className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer">
              <Mail size={18} />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">Our Services</h4>
          <ul className="space-y-4">
            {['Roof Installation', 'Flat Roofing', 'Guttering Systems', 'Chimney Repairs', 'Leadwork', 'Roof Maintenance'].map((item) => (
              <li key={item}>
                <a href="#services" className="text-white/50 hover:text-brand-red text-sm transition-colors flex items-center gap-2">
                  <ChevronRight size={12} /> {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About Us', 'Case Studies', 'Service Area', 'Request Quote', 'Contact Us'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/50 hover:text-brand-red text-sm transition-colors flex items-center gap-2">
                  <ChevronRight size={12} /> {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">Contact Info</h4>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <MapPin className="text-brand-red flex-shrink-0" size={20} />
              <span className="text-white/50 text-sm">
                42 Ludgate Hill, <br />
                London EC4M 7DE
              </span>
            </li>
            <li className="flex gap-4">
              <Phone className="text-brand-red flex-shrink-0" size={20} />
              <a href="tel:08004880683" className="text-white/50 hover:text-white text-sm">
                0800 488 0683
              </a>
            </li>
            <li className="flex gap-4">
              <Mail className="text-brand-red flex-shrink-0" size={20} />
              <a href="mailto:info@londoncityroofing.co.uk" className="text-white/50 hover:text-white text-sm">
                info@londoncityroofing.co.uk
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/30 text-xs font-bold uppercase tracking-widest">
          © {new Date().getFullYear()} London City Roofing. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-white/30 hover:text-white text-[10px] font-bold uppercase tracking-widest">Privacy Policy</a>
          <a href="#" className="text-white/30 hover:text-white text-[10px] font-bold uppercase tracking-widest">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

const MobileStickyCTA = () => (
  <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-light-gray z-50 p-3 flex gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
    <a href="tel:08004880683" className="flex-1 bg-accent-black text-white py-3 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2">
      <Phone size={14} /> Call Now
    </a>
    <button className="flex-1 bg-brand-red text-white py-3 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2 transition-transform active:scale-95">
       Quote Request
    </button>
  </div>
);

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { 
            role: 'bot', 
            text: "Hi 👋\nWelcome to London City Roofing.\nHow can we help you today?\n\nYou can ask about:\n• Roof repairs\n• New roof installations\n• Flat roofing\n• Emergency roofing\n• Free quotes" 
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showAutoMessage, setShowAutoMessage] = useState(false);
    const [exchangeCount, setExchangeCount] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isOpen) {
                setShowAutoMessage(true);
            }
        }, 45000);
        return () => clearTimeout(timer);
    }, [isOpen]);

    const handleSend = (text = inputValue) => {
        if (!text.trim()) return;
        
        const userMsg = { role: 'user' as const, text };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);
        setExchangeCount(prev => prev + 1);

        setTimeout(() => {
            let botResponse = "";
            const lowerText = text.toLowerCase();

            if (exchangeCount >= 2) {
                botResponse = "Would you like a free roof inspection or a detailed quote? Please share your name and phone number and our team will contact you shortly.";
            } else if (lowerText.includes('repair')) {
                botResponse = "We specialize in all types of roof repairs, from leaks to storm damage. Our London-wide team can be on-site quickly. Should I book a free inspection for you?";
            } else if (lowerText.includes('new roof') || lowerText.includes('installation')) {
                botResponse = "Our new roof installations use premium slate, tile, or stone and come with a 10-year workmanship guarantee. Shall I get an expert to provide a detailed quote?";
            } else if (lowerText.includes('flat')) {
                botResponse = "We are experts in GRP Fiberglass and EPDM rubber flat roofing. These modern systems are incredibly durable and leak-free. Do you have a flat roof project in mind?";
            } else if (lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('quote')) {
                botResponse = "Every roofing project is unique. We offer free on-site inspections to provide accurate, transparent, and fixed-price quotes. What is your postcode?";
            } else if (lowerText.includes('emergency')) {
                botResponse = "For urgent roofing issues, please call us immediately at 0800 488 0683.\n\nOur emergency team is available 24/7 to secure your property.";
            } else {
                botResponse = "Thanks for sharing! To provide the best advice, one of our specialists should ideally take a look. Would you like to schedule a free, no-obligation roof survey?";
            }

            setMessages(prev => [...prev, { role: 'bot' as const, text: botResponse }]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 lcr-chatbot-widget">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.9, transformOrigin: 'bottom right' }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 30, scale: 0.9 }}
                        className="bg-white rounded-2xl shadow-2xl w-[380px] max-w-[92vw] h-[540px] max-h-[75vh] flex flex-col overflow-hidden border border-light-gray"
                    >
                        {/* Header */}
                        <div className="bg-brand-red p-4 flex items-center justify-between text-white shadow-lg relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                    <MessageCircle size={22} strokeWidth={2.5} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-xs uppercase tracking-widest">London City Roofing Support</h4>
                                    <p className="text-[10px] opacity-90 uppercase tracking-[0.15em] font-black mt-0.5">Typically replies instantly</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsOpen(false)} 
                                className="hover:bg-white/10 p-1.5 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-soft-gray/30 decorative-dots">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] p-3.5 rounded-2xl text-[13px] leading-[1.6] font-medium shadow-sm ${
                                        msg.role === 'user' 
                                        ? 'bg-brand-red text-white rounded-br-none' 
                                        : 'bg-white text-accent-black border border-light-gray rounded-bl-none'
                                    }`}>
                                        <p className="whitespace-pre-line">{msg.text}</p>
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white px-4 py-3 rounded-2xl shadow-sm border border-light-gray rounded-bl-none flex gap-1.5 items-center">
                                        <div className="w-1.5 h-1.5 bg-brand-red/40 rounded-full animate-bounce"></div>
                                        <div className="w-1.5 h-1.5 bg-brand-red/60 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                        <div className="w-1.5 h-1.5 bg-brand-red rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                    </div>
                                </div>
                            )}
                            
                            {messages.length === 1 && (
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {[
                                        'I need a roof repair', 
                                        'I need a new roof', 
                                        'I want a free quote', 
                                        'Emergency roofing help'
                                    ].map(q => (
                                        <button 
                                            key={q}
                                            onClick={() => handleSend(q)}
                                            className="text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 bg-white border border-light-gray rounded-full hover:border-brand-red hover:text-brand-red transition-all shadow-sm active:scale-95 text-accent-black/70"
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-white border-t border-light-gray">
                            <form 
                                onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
                                className="flex gap-2 bg-soft-gray rounded-full p-1 border border-light-gray items-center focus-within:border-brand-red transition-colors"
                            >
                                <input 
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-transparent border-none px-4 py-2 text-sm focus:ring-0 outline-none font-semibold text-accent-black"
                                />
                                <button 
                                    type="submit" 
                                    disabled={!inputValue.trim()}
                                    className="w-10 h-10 bg-brand-red text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-all shadow-[0_4px_10px_rgba(214,40,40,0.3)] disabled:opacity-50 disabled:grayscale active:scale-90"
                                >
                                    <ArrowRight size={20} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Auto Message */}
            <AnimatePresence>
                {showAutoMessage && !isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, x: 20, y: 10 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        onClick={() => { setIsOpen(true); setShowAutoMessage(false); }}
                        className="bg-white p-4 rounded-xl shadow-2xl border-l-[6px] border-brand-red mb-3 mr-2 max-w-[240px] relative cursor-pointer group active:scale-95 transition-transform"
                    >
                         <button 
                            onClick={(e) => { e.stopPropagation(); setShowAutoMessage(false); }}
                            className="absolute -top-2 -right-2 bg-accent-black text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] shadow-lg"
                         >
                            <X size={12} />
                         </button>
                        <p className="text-xs font-bold text-accent-black leading-relaxed pr-2">
                            “Need help with your roof? We’re here to answer your questions.”
                        </p>
                        <div className="mt-2 text-[9px] font-black uppercase text-brand-red tracking-widest group-hover:translate-x-1 transition-transform">
                            Click to chat →
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Button */}
            <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                    setIsOpen(!isOpen);
                    setShowAutoMessage(false);
                }}
                className="w-[66px] h-[66px] bg-brand-red text-white rounded-full shadow-[0_15px_40px_rgba(214,40,40,0.4)] flex items-center justify-center relative overflow-hidden group"
                aria-label={isOpen ? "Close chat" : "Open chat support"}
            >
                <div className={`absolute inset-0 bg-white/20 rounded-full animate-ping opacity-40 group-hover:opacity-0 transition-opacity ${isOpen ? 'hidden' : ''}`}></div>
                {isOpen ? <X size={30} /> : <MessageCircle size={32} strokeWidth={2.5} />}
            </motion.button>
        </div>
    );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans text-accent-black bg-white selection:bg-brand-red selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        
        {/* Services Overview Strip */}
        <div className="bg-accent-black text-white py-4 overflow-hidden">
          <div className="container mx-auto px-4 flex flex-wrap justify-between gap-6">
             {['ROOF REPLACEMENT', 'ASPHALT SHINGLES', 'ROOF INSPECTION & MAINTENANCE', 'ROOF INSTALLATION & REPAIR'].map((item) => (
               <div key={item} className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-brand-red rounded-full"></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item}</span>
               </div>
             ))}
          </div>
        </div>

        <Services />
        <BeforeAfter />
        <WhyChooseUs />
        <ServiceAreaMap />
        <Process />
        <Testimonials />
        <TeamSection />
        <StrongCTA />
      </main>
      <Footer />
      <ChatBot />
      <MobileStickyCTA />
    </div>
  );
}

