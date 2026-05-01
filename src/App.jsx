import React, { useState, useEffect } from 'react';
import {
  Hammer,
  Paintbrush,
  ShieldCheck,
  Star,
  Phone,
  Facebook,
  Instagram,
  Menu,
  X,
  ChevronRight,
  MessageSquare,
  Clock,
  CheckCircle2,
  Box,
  Layout,
  Wrench,
  ArrowRight,
  Image as ImageIcon
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  // Contact form state
  const [formData, setFormData] = useState({ name: '', phone: '', project: 'Modular Kitchen System', message: '' });
  const [formStatus, setFormStatus] = useState({ loading: false, success: null, message: '' });

  const handleFormChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: null, message: '' });
    try {
      const res = await fetch('/send-mail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setFormStatus({ loading: false, success: data.success, message: data.message });
      if (data.success) {
        setFormData({ name: '', phone: '', project: 'Modular Kitchen System', message: '' });
      }
    } catch {
      setFormStatus({ loading: false, success: false, message: 'Network error. Please try again.' });
    }
  };

  const assets = {
    logo: 'jhhomeandlivingph-logo.jpg',
    banner: 'jhhomeandlivingph-banner.jpg',
    project1: '37453806-1fec-49d5-ae63-7f71a554bfdd.jpg',
    project2: 'b2a7b2b7-cce8-47ae-8190-adb91a7cc833.jpg',
    project3: 'dc368aea-55a8-415a-ae3b-ce907845fb6d.jpg',
  };

  const getAssetUrl = (filename) => encodeURI(filename);

  const ImageWithFallback = ({ src, alt, className, fallbackType = 'project' }) => {
    const [error, setError] = useState(false);

    if (error || !src) {
      return (
        <div className={`${className} bg-slate-200 flex flex-col items-center justify-center text-slate-400 p-4 border border-slate-100`}>
          <ImageIcon size={fallbackType === 'logo' ? 24 : 48} strokeWidth={1} />
          {fallbackType !== 'logo' && (
            <span className="text-[10px] mt-2 font-bold uppercase tracking-widest opacity-50 text-center">{alt}</span>
          )}
        </div>
      );
    }

    return (
      <img
        src={getAssetUrl(src)}
        alt={alt}
        className={className}
        onError={() => setError(true)}
      />
    );
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { title: "Quality Materials", desc: "Premium grade boards & hardware.", icon: <Hammer size={24} /> },
    { title: "Custom Designs", desc: "Tailored modular solutions.", icon: <Paintbrush size={24} /> },
    { title: "Expert Craftsmanship", desc: "Meticulous attention to detail.", icon: <Star size={24} /> },
    { title: "Satisfaction Guaranteed", desc: "Trusted service since 2019.", icon: <ShieldCheck size={24} /> }
  ];

  const processSteps = [
    { title: "Consultation", desc: "We discuss your vision, take measurements, and understand your needs.", icon: <MessageSquare size={32} /> },
    { title: "3D Design", desc: "We create a visual representation of your custom furniture for approval.", icon: <Layout size={32} /> },
    { title: "Fabrication", desc: "Expert crafting using premium materials in our dedicated workshop.", icon: <Box size={32} /> },
    { title: "Installation", desc: "Professional, clean, and timely setup in your home.", icon: <Wrench size={32} /> }
  ];

  const projects = [
    {
      title: "FULL STORAGE SPACE",
      category: "",
      image: assets.project1,
      description: ""
    },
    {
      title: "ACCENT WALL",
      category: "",
      image: assets.project2,
      description: ""
    },
    {
      title: "ENTERTAINMENT CABINET",
      category: "",
      image: assets.project3,
      description: ""
    }
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth selection:bg-red-100 selection:text-red-700">

      {/* Floating CTA for Mobile */}
      <a
        href="https://www.facebook.com/JHHOMEANDLIVINGPH"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[60] bg-blue-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform md:hidden"
      >
        <MessageSquare size={24} />
      </a>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={assets.logo}
              alt="JH Logo"
              fallbackType="logo"
              className={`rounded-full border-2 transition-all object-cover ${scrolled ? 'w-10 h-10 border-blue-900' : 'w-14 h-14 border-white shadow-xl'}`}
            />
            <div className="flex flex-col">
              <span className={`font-black text-lg tracking-tighter leading-none uppercase ${scrolled ? 'text-blue-900' : 'text-white'}`}>
                JH Home & Living
              </span>
              <span className={`text-[10px] font-bold tracking-widest uppercase ${scrolled ? 'text-slate-500' : 'text-slate-300'}`}>
                Premium Custom Furniture
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10 font-bold text-xs uppercase tracking-widest">
            {['Home', 'Portfolio', 'Process', 'About'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition-all hover:text-red-600 relative group ${scrolled ? 'text-slate-700' : 'text-white'}`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <a href="#contact" className="bg-red-600 text-white px-7 py-3 rounded-full hover:bg-red-700 transition-all shadow-lg hover:-translate-y-1">
              Request Quote
            </a>
          </div>

          <button className="md:hidden relative z-[60]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen
              ? <X className="text-blue-900" size={32} />
              : <Menu className={scrolled ? 'text-blue-900' : 'text-white'} size={32} />
            }
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`md:hidden fixed inset-0 bg-white z-[55] transition-all duration-500 flex flex-col ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          {/* Top bar with logo + close */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <ImageWithFallback
                src={assets.logo}
                alt="JH Logo"
                fallbackType="logo"
                className="w-10 h-10 rounded-full border-2 border-blue-900 object-cover"
              />
              <span className="font-black text-blue-900 text-base tracking-tighter uppercase leading-none">
                JH Home & Living
              </span>
            </div>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
              <X className="text-blue-900" size={28} />
            </button>
          </div>

          {/* Nav links */}
          <div className="flex flex-col items-center justify-center flex-1 gap-2 px-6">
            {['Home', 'Portfolio', 'Process', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="w-full text-center text-blue-900 font-black text-4xl uppercase tracking-tighter py-4 border-b border-slate-100 last:border-0 hover:text-red-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="px-6 pb-10 flex flex-col gap-4">
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="w-full bg-red-600 text-white font-black py-5 rounded-2xl text-center text-lg uppercase tracking-widest hover:bg-red-700 transition-colors shadow-lg"
            >
              Request a Quote
            </a>
            <div className="flex justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span>0997-923-7116</span>
              <span>·</span>
              <span>JH Home&amp;Living</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={assets.banner}
            alt="Hero Background"
            className="w-full h-full object-cover scale-105 animate-slow-zoom brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-950 via-blue-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-yellow-500 text-blue-950 font-black text-xs rounded-full mb-8 shadow-xl animate-bounce-subtle">
            <CheckCircle2 size={16} /> ESTABLISHED 2019
          </div>
          <h1 className="text-6xl md:text-[120px] font-black mb-8 leading-[0.85] tracking-tighter uppercase">
            Your <span className="text-yellow-400">Imagination,</span> <br />
            Our <span className="text-red-600 underline decoration-white/20">Creation.</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-200 mb-12 max-w-2xl font-medium leading-relaxed opacity-90">
            JH Home & Living delivers bespoke modular cabinetry and architectural furniture solutions designed by Jenssen Nucum.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#contact" className="group px-12 py-5 bg-red-600 rounded-full font-black text-lg hover:bg-red-700 transition-all text-center shadow-2xl flex items-center justify-center gap-4">
              BOOK CONSULTATION <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="#portfolio" className="px-12 py-5 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-full font-black text-lg hover:bg-white/20 transition-all text-center">
              EXPLORE DESIGNS
            </a>
          </div>
        </div>
      </section>

      {/* Stats/Features Banner */}
      <section className="relative z-20 -mt-20 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-white grid grid-cols-2 lg:grid-cols-4 rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden">
          {features.map((f, i) => (
            <div key={i} className={`p-8 lg:p-10 flex flex-col items-center text-center gap-4 group transition-colors hover:bg-slate-50 ${i !== features.length - 1 ? 'border-r border-slate-100' : ''}`}>
              <div className="text-red-600 bg-red-50 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <div>
                <h3 className="font-black text-blue-900 text-sm uppercase tracking-widest mb-1">{f.title}</h3>
                <p className="text-slate-500 text-xs font-bold leading-snug">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Process */}
      <section id="process" className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-red-600 font-black text-sm uppercase tracking-[0.4em] mb-4">Workflow</h2>
            <h3 className="text-5xl md:text-6xl font-black text-blue-900 tracking-tighter uppercase">How we create</h3>
            <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="hidden md:block absolute top-1/4 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>

            {processSteps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="relative w-24 h-24 bg-blue-900 text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl transition-all group-hover:bg-red-600 group-hover:rotate-6 group-hover:-translate-y-2">
                  {step.icon}
                  <span className="absolute -top-3 -left-3 w-8 h-8 bg-yellow-400 text-blue-900 rounded-lg flex items-center justify-center font-black text-sm border-2 border-white">
                    {i + 1}
                  </span>
                </div>
                <h4 className="text-xl font-black text-blue-900 mb-3 uppercase tracking-tighter">{step.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categorized Portfolio */}
      <section id="portfolio" className="py-32 bg-slate-50 rounded-[4rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-10">
            <div>
              <h2 className="text-red-600 font-black text-sm uppercase tracking-[0.4em] mb-4">Portfolio</h2>
              <h3 className="text-5xl md:text-6xl font-black text-blue-900 tracking-tighter uppercase">Featured Projects</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {['All', 'Bedroom', 'Cabinets'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-blue-900 text-white shadow-xl' : 'bg-white text-slate-400 hover:text-blue-900 shadow-sm border border-slate-200'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {filteredProjects.map((p, i) => (
              <div key={i} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col">
                <div className="h-[400px] overflow-hidden relative">
                  <ImageWithFallback
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-900 scale-50 group-hover:scale-100 transition-transform duration-500">
                      <ArrowRight />
                    </div>
                  </div>
                </div>
                <div className="p-10 flex-grow">
                  <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] mb-3 block">{p.category}</span>
                  <h4 className="text-2xl font-black text-blue-900 mb-4 uppercase tracking-tighter leading-none">{p.title}</h4>
                  <p className="text-slate-500 mb-8 leading-relaxed text-sm font-medium">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thank You / About Section */}
      <section id="about" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="relative group rounded-[4rem] overflow-hidden shadow-2xl bg-blue-950">
            <ImageWithFallback
              src={assets.banner}
              className="w-full h-auto object-cover opacity-30 transition-transform duration-[2s] group-hover:scale-105"
              alt="Banner"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 md:p-20">
              <div className="relative mb-8">
                <ImageWithFallback
                  src={assets.logo}
                  alt="JH"
                  fallbackType="logo"
                  className="w-32 h-32 rounded-full border-4 border-yellow-400 shadow-2xl animate-pulse-slow object-cover"
                />
              </div>
              <h3 className="text-white text-6xl md:text-9xl font-black italic mb-6 drop-shadow-2xl">Thank you!</h3>
              <p className="text-yellow-400 text-xl md:text-3xl font-black uppercase tracking-[0.4em] mb-8 drop-shadow-md">To all our valued clients</p>
              <div className="w-32 h-2 bg-red-600 rounded-full mb-10"></div>
              <p className="text-slate-100 text-lg md:text-xl max-w-3xl font-medium leading-relaxed opacity-80 italic">
                "We don't just build furniture; we create spaces for your most precious memories." — Jenssen Nucum
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 bg-blue-900 rounded-[3rem] p-10 md:p-20 shadow-2xl relative overflow-hidden">

            {/* Background Branding */}
            <div className="absolute bottom-0 right-0 text-[30rem] font-black text-white opacity-[0.03] leading-none select-none pointer-events-none translate-y-1/3 translate-x-1/4">
              JH
            </div>

            <div className="lg:w-1/3 relative z-10">
              <h2 className="text-yellow-400 font-black uppercase tracking-[0.4em] mb-4 text-sm">Contact</h2>
              <h3 className="text-5xl font-black text-white mb-10 tracking-tighter leading-none uppercase">Start your project</h3>

              <div className="space-y-10">
                <div className="flex items-center gap-6 group">
                  <div className="p-5 bg-white/10 rounded-2xl text-yellow-400 transition-all group-hover:bg-red-600 group-hover:text-white">
                    <Phone size={28} />
                  </div>
                  <div>
                    <p className="text-blue-300 font-black text-[10px] uppercase tracking-widest mb-1">Call / Text</p>
                    <p className="text-2xl font-black text-white tracking-tighter">0997-923-7116</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="p-5 bg-white/10 rounded-2xl text-yellow-400 transition-all group-hover:bg-[#1877F2] group-hover:text-white">
                    <Facebook size={28} />
                  </div>
                  <div>
                    <p className="text-blue-300 font-black text-[10px] uppercase tracking-widest mb-1">Facebook</p>
                    <a href="https://www.facebook.com/JHHomeandLivingPH" target="_blank" rel="noopener noreferrer" className="text-2xl font-black text-white tracking-tighter hover:text-yellow-400 transition-colors">JH Home&amp;Living</a>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="p-5 bg-white/10 rounded-2xl text-yellow-400 transition-all group-hover:bg-black group-hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-blue-300 font-black text-[10px] uppercase tracking-widest mb-1">TikTok</p>
                    <a href="https://www.tiktok.com/@jhhomeandliving" target="_blank" rel="noopener noreferrer" className="text-2xl font-black text-white tracking-tighter hover:text-yellow-400 transition-colors">@jhhomeandliving</a>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="p-5 bg-white/10 rounded-2xl text-yellow-400 transition-all group-hover:bg-red-600 group-hover:text-white">
                    <Clock size={28} />
                  </div>
                  <div>
                    <p className="text-blue-300 font-black text-[10px] uppercase tracking-widest mb-1">Response</p>
                    <p className="text-2xl font-black text-white tracking-tighter">Within 24 Hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3 bg-white text-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative z-10 border border-white/10">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={handleFormSubmit}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-6 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-900 focus:bg-white focus:outline-none transition-all font-bold placeholder:text-slate-300"
                    placeholder="Juan Dela Cruz"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    className="w-full px-6 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-900 focus:bg-white focus:outline-none transition-all font-bold placeholder:text-slate-300"
                    placeholder="09XX-XXX-XXXX"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">What are we building?</label>
                  <select
                    name="project"
                    value={formData.project}
                    onChange={handleFormChange}
                    className="w-full px-6 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-900 focus:bg-white focus:outline-none transition-all font-bold appearance-none cursor-pointer"
                  >
                    <option>Modular Kitchen System</option>
                    <option>Walk-in Closet / Wardrobe</option>
                    <option>TV Entertainment Unit</option>
                    <option>Fluted Wall Vanity Set</option>
                    <option>Other Custom Furniture</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Message</label>
                  <textarea
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    className="w-full px-6 py-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-900 focus:bg-white focus:outline-none transition-all font-bold placeholder:text-slate-300"
                    placeholder="Tell us about your space and preferred colors..."
                  ></textarea>
                </div>

                {/* Status message */}
                {formStatus.message && (
                  <div className={`md:col-span-2 px-6 py-4 rounded-2xl font-bold text-sm ${formStatus.success ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                    {formStatus.message}
                  </div>
                )}

                <div className="md:col-span-2 pt-4">
                  <button
                    type="submit"
                    disabled={formStatus.loading}
                    className="w-full bg-red-600 text-white font-black py-6 rounded-2xl shadow-xl hover:bg-red-700 transition-all flex items-center justify-center gap-4 text-xl uppercase tracking-widest disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formStatus.loading ? 'Sending...' : (<>Submit Project Request <ChevronRight /></>)}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-3">
                <ImageWithFallback
                  src={assets.logo}
                  alt="Logo"
                  fallbackType="logo"
                  className="w-14 h-14 rounded-full grayscale opacity-40 hover:grayscale-0 transition-all cursor-pointer object-cover"
                />
                <div className="text-left">
                  <div className="text-white font-black text-xl leading-none tracking-tighter uppercase">JH Home & Living</div>
                  <div className="text-[10px] uppercase tracking-[0.3em] mt-1 font-bold text-yellow-500">Established 2019</div>
                </div>
              </div>
              <p className="text-xs max-w-xs text-center md:text-left leading-relaxed font-bold tracking-tight">
                Architectural modular cabinetry and bespoke furniture solutions for modern homes.
              </p>
            </div>

            <div className="flex gap-6">
              <a href="https://www.facebook.com/JHHomeandLivingPH" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all shadow-lg text-slate-400"><Facebook /></a>
              <a href="https://www.instagram.com/jhhomeandliving_2019" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all shadow-lg text-slate-400"><Instagram /></a>
              <a href="https://www.tiktok.com/@jhhomeandliving" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-lg text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
                </svg>
              </a>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-700 leading-none">
                © {new Date().getFullYear()} JH Home & Living Ph.
              </p>
              <div className="flex gap-4 text-[9px] font-black uppercase tracking-widest opacity-30">
                <span>Terms</span>
                <span>Privacy</span>
                <span>Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Custom Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s infinite ease-in-out;
        }
        @keyframes slide-down {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-down {
          animation: slide-down 0.5s ease-out forwards;
        }
        @keyframes pulse-slow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.4); }
          50% { box-shadow: 0 0 40px 10px rgba(251, 191, 36, 0.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s infinite ease-in-out;
        }
      `}} />
    </div>
  );
};

export default App;
