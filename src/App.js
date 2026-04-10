// App.js — React with Tailwind CSS (Create React App)
// Includes certificate image integration (Philosophy / Manifesto section)
// Updated with provided social links and WhatsApp number

import React, { useState, useEffect, useRef, useCallback } from 'react';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [activeService, setActiveService] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);

  // Social Links (Updated)
  const socialLinks = {
    instagram: "https://www.instagram.com/anjalimakeupartist70?igsh=ZXBxYmJxMXJiYXNo",
    facebook: "https://www.facebook.com/share/1N2h5CaZMV/",
    whatsapp: "https://wa.me/918591928758", // +91 85919 28758
    whatsappNumber: "+91 85919 28758"
  };

  // Check mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
    };
  }, []);

  // Custom cursor effect (desktop only)
  useEffect(() => {
    if (isMobile || !cursorRef.current) return;
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const sections = ['hero', 'philosophy', 'portfolio', 'services', 'contact'];
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '-100px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Particle canvas (lightweight)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isLoading) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrame;
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    const createParticles = () => {
      const count = isMobile ? 35 : 70;
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.25,
          speedY: (Math.random() - 0.5) * 0.25,
          opacity: Math.random() * 0.3 + 0.1,
        });
      }
    };
    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 107, 107, ${p.opacity})`;
        ctx.fill();
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
      });
      animationFrame = requestAnimationFrame(animate);
    };
    resizeCanvas();
    createParticles();
    animate();
    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });
    return () => cancelAnimationFrame(animationFrame);
  }, [isMobile, isLoading]);

  // Scroll helper
  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  }, []);

  const handleServiceClick = (idx) => {
    if (isMobile) setActiveService(activeService === idx ? null : idx);
  };

  // Navigation items
  const navItems = [
    { id: 'hero', label: 'HOME', icon: '✦' },
    { id: 'philosophy', label: 'STUDIO', icon: '◈' },
    { id: 'portfolio', label: 'WORKS', icon: '◆' },
    { id: 'services', label: 'SERVICES', icon: '◇' },
    { id: 'contact', label: 'COMMISSION', icon: '✧' }
  ];

  // Projects data
  const projects = [
    { id: 1, title: "THE AWAKENING", year: "2024", category: "EDITORIAL", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274967/sample-3_tx8mac.jpg" },
    { id: 2, title: "LIQUID GOLD", year: "2024", category: "BEAUTY", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274960/sample-10_e9r3ji.jpg" },
    { id: 3, title: "NOIR", year: "2023", category: "EDITORIAL", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274954/sample-8_rmkumv.jpg" },
    { id: 4, title: "ETHEREAL", year: "2024", category: "BRIDAL", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274949/sample-11_be52bb.jpg" },
    { id: 5, title: "SCULPTURE", year: "2023", category: "BEAUTY", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274933/sample-4_cl8l7j.jpg" },
    { id: 6, title: "MIRROR", year: "2024", category: "EDITORIAL", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274921/sample-7_jdxeue.jpg" },
    { id: 7, title: "RADIANCE", year: "2025", category: "BRIDAL", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775275275/sample-6_m29uxq.jpg" },
    { id: 8, title: "VELVET", year: "2025", category: "BEAUTY", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775275322/sample-9_x6tpfs.jpg" },
    { id: 9, title: "ORIGIN", year: "2025", category: "EDITORIAL", image: "https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274595/sample-1_lpphfo.jpg" },
  ];
  const filteredProjects = filter === 'ALL' ? projects : projects.filter(p => p.category === filter);

  const servicesList = [
    { title: "HD Makeup", price: "₹ 5,000/-", description: "Airbrush finish • Long-lasting • Camera-ready" },
    { title: "Party Makeup", price: "₹ 1,500/- | ₹ 2,500/- | ₹ 3,000/-", description: "Customizable looks • Trend-based • Quick application" },
    { title: "Bridal Makeup", price: "₹ 7,000/- | ₹ 8,000/- | ₹ 10,000/- | ₹ 16,000/-", description: "Complete transformation • Trial included • Touch-up kit" },
    { title: "Engagement Makeup", price: "₹ 4,000/- | ₹ 5,500/- | ₹ 6,000/-", description: "Pre-wedding glow • Photography friendly • Long-wear" },
    { title: "Reception Makeup", price: "₹ 5,000/- | ₹ 6,000/-", description: "Evening glamour • Bold options • Jewel tones" },
    { title: "Hair Style", price: "₹ 500/- | ₹ 1,000/- | ₹ 1,500/-", description: "Professional styling • Blow-dry • Updos • Curling" },
    { title: "Groom Makeup", price: "₹ 2,500/- | ₹ 4,000/-", description: "Camera-ready • Natural finish • Skin prep" },
    { title: "Haldi Makeup", price: "₹ 1,200/- | ₹ 2,000/-", description: "Fresh dewy look • Waterproof • Natural glow" },
    { title: "Pre-Wedding / Shoot Makeup", price: "₹ 2,000/- | ₹ 5,000/-", description: "Photography-ready • Multiple looks • Location-based" },
  ];

  return (
    <div className="relative bg-black text-white font-['Inter',system-ui] antialiased">
      {/* Custom cursor */}
      {!isMobile && <div ref={cursorRef} className="fixed w-5 h-5 bg-red-400/80 rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-75 shadow-[0_0_6px_rgba(255,80,80,0.6)]" />}

      {/* Loading screen */}
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
          <div className="text-3xl tracking-[0.3em] font-light mb-8 animate-pulse">ANJALI KUMARI</div>
          <div className="w-64 h-[2px] bg-white/20 overflow-hidden">
            <div className="w-full h-full bg-white animate-[loading_1.2s_ease-in-out_infinite] origin-left" style={{ animation: 'loading 1.2s ease-in-out infinite' }}></div>
          </div>
          <style>{`@keyframes loading { 0% { transform: scaleX(0); } 50% { transform: scaleX(1); } 100% { transform: scaleX(0); } }`}</style>
        </div>
      )}

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" />

      {/* Enhanced Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 px-6 md:px-12 ${
        scrolled ? 'py-3 bg-black/95 backdrop-blur-xl shadow-2xl' : 'py-5 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto">
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-between items-center">
            {/* Logo */}
            <div 
              className="relative group cursor-pointer" 
              onClick={() => scrollToSection('hero')}
            >
              <div className="absolute -inset-3 bg-gradient-to-r from-red-500/20 to-amber-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative text-2xl font-black tracking-wider">
                <span className="text-white">A</span>
                <span className="text-red-400">/</span>
                <span className="text-white">K</span>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-5 py-2 text-xs tracking-[0.2em] font-medium group overflow-hidden transition-all duration-300 ${
                    activeSection === item.id ? 'text-red-400' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span className="relative z-10 transition-colors duration-300">
                    {item.label}
                  </span>
                  
                  {/* Active indicator */}
                  {activeSection === item.id && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-red-400 rounded-full"></div>
                  )}
                  
                  {/* Hover gradient effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></span>
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <button 
              onClick={() => scrollToSection('contact')}
              className="relative px-6 py-2 text-xs tracking-[0.2em] font-medium border border-red-400/50 hover:border-red-400 transition-all duration-300 overflow-hidden group rounded-full"
            >
              <span className="relative z-10">BOOK NOW</span>
              <span className="absolute inset-0 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <div className="flex justify-between items-center">
              {/* Logo */}
              <div 
                className="text-2xl font-black tracking-wider cursor-pointer" 
                onClick={() => scrollToSection('hero')}
              >
                <span className="text-white">A</span>
                <span className="text-red-400">/</span>
                <span className="text-white">K</span>
              </div>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 group z-50"
              >
                <span className={`w-6 h-px bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : 'group-hover:bg-red-400'}`}></span>
                <span className={`w-6 h-px bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'group-hover:bg-red-400'}`}></span>
                <span className={`w-6 h-px bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : 'group-hover:bg-red-400'}`}></span>
              </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 top-0 left-0 w-full h-screen bg-black/98 backdrop-blur-xl z-40 transition-all duration-500 ${
              mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}>
              <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
                {navItems.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="group relative overflow-hidden"
                    style={{ 
                      animation: mobileMenuOpen ? `fadeInUp 0.3s ease-out ${idx * 0.05}s forwards` : 'none',
                      opacity: 0,
                      transform: 'translateY(20px)'
                    }}
                  >
                    <span className="text-4xl md:text-5xl font-light tracking-wider group-hover:text-red-400 transition-all duration-300">
                      {item.label}
                    </span>
                    <div className="absolute -bottom-2 left-0 w-0 h-px bg-red-400 group-hover:w-full transition-all duration-300"></div>
                  </button>
                ))}
                
                {/* Mobile CTA */}
                <button 
                  onClick={() => {
                    scrollToSection('contact');
                    setMobileMenuOpen(false);
                  }}
                  className="mt-8 px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm tracking-[0.2em] font-medium rounded-full hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-105"
                  style={{ 
                    animation: mobileMenuOpen ? `fadeInUp 0.3s ease-out 0.25s forwards` : 'none',
                    opacity: 0,
                    transform: 'translateY(20px)'
                  }}
                >
                  BOOK NOW →
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center px-6 md:px-12 pt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-xs tracking-wider text-red-400">
              <span className="text-sm">01</span>
              <span className="w-8 h-px bg-red-400"></span>
              <span>EST. 2025</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.9]">ANJALI</h1>
            <div className="flex flex-col text-3xl md:text-5xl font-light tracking-wide">
              <span>MAKEUP</span>
              <span className="text-red-400">ARTISTRY</span>
            </div>
            <div className="flex gap-2 items-start text-gray-300 max-w-md">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-red-400 shrink-0">
                <path d="M10 11H6C6 9 8 7 10 7V11ZM10 11V17H6V11H10ZM18 11H14C14 9 16 7 18 7V11ZM18 11V17H14V11H18Z" fill="currentColor"/>
              </svg>
              <p className="italic text-sm">"Every face tells a story — I just help it shine"</p>
            </div>
            {/* Social Icons in Hero */}
            <div className="flex gap-4 pt-4">
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-red-400 transition text-2xl">📷</a>
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-red-400 transition text-2xl">📘</a>
              <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-red-400 transition text-2xl">💬</a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square overflow-hidden shadow-2xl border border-white/10">
              <img src="https://res.cloudinary.com/dla8tkflq/image/upload/q_auto/f_auto/v1775274595/sample-1_lpphfo.jpg" alt="Anjali Kumari" className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition duration-700" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-red-400/40 -z-10"></div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-wider opacity-60">
          <div className="w-px h-12 bg-white/40"></div>
          <span>SCROLL</span>
        </div>
      </section>

      {/* PHILOSOPHY + CERTIFICATE IMAGE (INTEGRATED) */}
      <section id="philosophy" className="relative px-6 md:px-12 py-28 md:py-40 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left side: manifesto + bio */}
            <div>
              <div className="flex items-center gap-3 text-xs tracking-wider text-red-400 mb-8">
                <span>02</span>
                <span className="w-8 h-px bg-red-400"></span>
                <span>MANIFESTO</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-8">FRESH <br/>PERSPECTIVE</h2>
              <div className="space-y-5 text-gray-300 text-base leading-relaxed border-l-2 border-red-400/40 pl-6">
                <p><span className="text-white font-semibold">Fresh energy. Bold creativity.</span> Every stroke is intentional, every face is unique.</p>
                <p>Anjali Kumari has just completed her professional course in makeup artistry, bringing fresh energy and a modern vision to the beauty industry. Trained under expert mentors and passionate about enhancing natural features, she combines technical skill with an artist's heart — because makeup isn't just about transformation, it's about confidence.</p>
                <p>Specializing in bridal, editorial, and commercial makeup, Anjali uses only premium products to ensure flawless, long-lasting results that photograph beautifully.</p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="w-12 h-px bg-red-400"></div>
                <p className="text-sm tracking-wide">— Anjali Kumari, Makeup Artist</p>
              </div>
            </div>

            {/* Right side: stats + CERTIFICATE CARD */}
            <div className="space-y-10">
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="border border-white/10 p-5 backdrop-blur-sm">
                  <div className="text-3xl font-black text-red-400">Fresh</div>
                  <div className="text-[10px] tracking-wider mt-1">NEW ARTIST</div>
                  <div className="text-xs text-gray-500 mt-2">Certified • Trained</div>
                </div>
                <div className="border border-white/10 p-5 backdrop-blur-sm">
                  <div className="text-3xl font-black text-red-400">5★</div>
                  <div className="text-[10px] tracking-wider mt-1">DEDICATION</div>
                  <div className="text-xs text-gray-500 mt-2">Passion for perfection</div>
                </div>
                <div className="border border-white/10 p-5 backdrop-blur-sm">
                  <div className="text-3xl font-black text-red-400">10+</div>
                  <div className="text-[10px] tracking-wider mt-1">PORTFOLIO</div>
                  <div className="text-xs text-gray-500 mt-2">Creative concepts</div>
                </div>
                <div className="border border-white/10 p-5 backdrop-blur-sm">
                  <div className="text-3xl font-black text-red-400">2025</div>
                  <div className="text-[10px] tracking-wider mt-1">GRADUATE</div>
                  <div className="text-xs text-gray-500 mt-2">Professional course</div>
                </div>
              </div>

              {/* ✨ CERTIFICATE IMAGE SECTION */}
              <div className="relative group mt-8">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-amber-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative bg-black/60 backdrop-blur-sm border border-white/15 p-4 rounded-sm shadow-2xl">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="text-[10px] tracking-[0.2em] text-red-300 uppercase">Certificate of Excellence</div>
                    <div className="w-16 h-px bg-red-400/60"></div>
                    <img 
                      src="https://res.cloudinary.com/dla8tkflq/image/upload/v1775397697/certificate_vauhww.jpg" 
                      alt="Anjali Kumari - Course Completion Certificate" 
                      className="w-full max-w-md mx-auto rounded-sm shadow-lg border border-white/20 transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <p className="text-xs text-gray-400 mt-3 italic">Professional makeup artistry certification — with honors</p>
                  </div>
                </div>
              </div>

              {/* Brand badges */}
              <div className="flex flex-wrap gap-3 pt-4">
                {["MAC Pro", "Charlotte Tilbury", "Pat McGrath", "Lancôme", "Huda Beauty"].map(b => (
                  <span key={b} className="text-[10px] border border-white/20 px-3 py-1 tracking-wider">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="px-6 md:px-12 py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-16">
            <div className="flex items-center gap-3 text-xs tracking-wider text-red-400">
              <span>03</span>
              <span className="w-8 h-px bg-red-400"></span>
              <span>SELECTED WORKS</span>
            </div>
            <div className="flex gap-3">
              {['ALL', 'BRIDAL', 'EDITORIAL', 'BEAUTY'].map(opt => (
                <button key={opt} onClick={() => setFilter(opt)} className={`text-xs px-4 py-1.5 border transition-all duration-300 ${filter === opt ? 'border-red-400 text-white bg-red-400/10' : 'border-white/20 text-gray-400 hover:border-white/50 hover:text-white'}`}>{opt}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group relative overflow-hidden bg-black/40">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[10px] tracking-wider text-red-300">{project.year}</span>
                    <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
                    <div className="text-2xl mt-2 group-hover:translate-x-2 transition-transform duration-300">→</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="px-6 md:px-12 py-28 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 text-xs tracking-wider text-red-400 mb-6">
              <span>04</span>
              <span className="w-8 h-px bg-red-400"></span>
              <span>OFFERINGS</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">PRICING<br/><span className="text-red-400">GUIDE</span></h2>
            <p className="text-xs text-gray-500 mt-6">*Prices vary based on location & products</p>
            <div className="mt-8 space-y-1 text-[11px] text-gray-500">
              <p>✨ Complimentary consultation included</p>
              <p>💄 Premium products only</p>
              <p>📸 Camera-ready finish</p>
            </div>
          </div>
          <div className="space-y-1">
            {servicesList.map((service, idx) => (
              <div key={idx} className={`border-t border-white/10 py-4 flex flex-wrap justify-between items-center transition-all duration-300 hover:bg-white/5 px-3 cursor-pointer ${activeService === idx ? 'bg-white/5' : ''}`} onMouseEnter={() => !isMobile && setActiveService(idx)} onMouseLeave={() => !isMobile && setActiveService(null)} onClick={() => handleServiceClick(idx)}>
                <div className="w-full md:w-2/5 font-medium text-sm tracking-wide">{service.title}</div>
                <div className="w-full md:w-2/5 text-xs text-gray-400 transition-all duration-300" style={{ opacity: activeService === idx ? 1 : 0.6 }}>{activeService === idx ? service.description : "—"}</div>
                <div className="text-sm font-mono text-red-300">{service.price}</div>
                <div className={`ml-3 text-red-400 transition-transform duration-300 ${activeService === idx ? 'translate-x-1' : ''}`}>→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials marquee */}
      <div className="overflow-hidden py-8 border-y border-white/10 my-8">
        <div className="whitespace-nowrap animate-marquee flex gap-12 text-xs tracking-wider font-light">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <span>✦ "Fresh talent with incredible vision — Anjali is one to watch" — BEAUTY SPOTLIGHT</span>
              <span>✦ "Made me feel like a goddess on my big day" — PRIYA S.</span>
              <span>✦ "Her attention to detail is unmatched" — CLIENT LOVE</span>
              <span>✦ "Best makeup experience I've ever had!" — RITIKA M.</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <section id="contact" className="px-6 md:px-12 py-28">
        <div className="max-w-7xl mx-auto text-center md:text-left md:flex md:justify-between md:items-end gap-12">
          <div>
            <div className="text-xs tracking-wider text-red-400 mb-4">05 / CONTACT</div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">LET'S<br/><span className="bg-gradient-to-r from-red-400 to-amber-400 bg-clip-text text-transparent">COLLABORATE</span></h2>
          </div>
          <div className="mt-12 md:mt-0 space-y-4">
            <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-8 border-b border-white/20 py-3 text-sm group hover:border-red-400 transition max-w-xs mx-auto md:mx-0">
              <span>WHATSAPP ({socialLinks.whatsappNumber})</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="group-hover:translate-x-1 transition"><path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2"/></svg>
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-8 border-b border-white/20 py-3 text-sm group hover:border-red-400 transition max-w-xs mx-auto md:mx-0">
              <span>INSTAGRAM</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="group-hover:translate-x-1 transition"><path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2"/></svg>
            </a>
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-8 border-b border-white/20 py-3 text-sm group hover:border-red-400 transition max-w-xs mx-auto md:mx-0">
              <span>FACEBOOK</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="group-hover:translate-x-1 transition"><path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2"/></svg>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 text-center text-xs text-gray-500">
          <p>Based in Mumbai — Available for bookings & collaborations worldwide</p>
          <p className="mt-2">Response within 24 hours via WhatsApp or Instagram DM</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 md:px-12 py-12 text-[11px] tracking-wider">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div><div className="font-black text-lg mb-2">ANJALI</div><div className="text-gray-500">MAKEUP ARTISTRY</div></div>
          <div><div className="text-gray-400 mb-2">STUDIO</div><p>Mumbai / Delhi / Worldwide</p><p className="text-gray-600 mt-1">By appointment only</p></div>
          <div><div className="text-gray-400 mb-2">LEGAL</div><p>© 2025 — All works original</p></div>
          <div>
            <div className="text-gray-400 mb-2">SOCIAL</div>
            <div className="flex gap-3">
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition">IG</a>
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition">FB</a>
              <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition">WA</a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
          display: inline-flex;
          width: max-content;
        }
        @media (max-width: 768px) {
          .animate-marquee {
            animation-duration: 18s;
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}

export default App;