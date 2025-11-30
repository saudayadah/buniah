import { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import TermsConditions from '../pages/TermsConditions';
import { content } from '../content';

const BuniahScrollPage = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'contact' | 'training' | 'partnership' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    message: '',
    program: '',
  });
  const [selectedNews, setSelectedNews] = useState<number | null>(null);
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  
  const heroRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const initiativesRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);
  const partnersRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const presentationRef = useRef<HTMLDivElement>(null);

  const sections = [
    { id: 'hero', ref: heroRef },
    { id: 'intro', ref: introRef },
    { id: 'about', ref: aboutRef },
    { id: 'vision', ref: visionRef },
    { id: 'values', ref: valuesRef },
    { id: 'services', ref: servicesRef },
    { id: 'initiatives', ref: initiativesRef },
    { id: 'news', ref: newsRef },
    { id: 'partners', ref: partnersRef },
    { id: 'quote', ref: quoteRef },
    { id: 'contact', ref: contactRef },
    { id: 'presentation', ref: presentationRef },
  ];

  const t = content[lang];

  // Helper function to get correct image path for cloud deployment
  const getImagePath = (imageName: string): string => {
    // Remove leading slash if exists
    const cleanName = imageName.startsWith('/') ? imageName.slice(1) : imageName;
    // In Vite, public folder assets are served from root
    // Use base path from environment or default to '/'
    const baseUrl = (import.meta as any).env?.BASE_URL || '/';
    return `${baseUrl}${cleanName}`;
  };

  const toggleLang = () => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    document.documentElement.setAttribute('lang', newLang);
    document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
  };

  // Open modal functions
  const openModal = (type: 'contact' | 'training' | 'partnership') => {
    setModalType(type);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalType(null);
    document.body.style.overflow = 'auto';
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      organization: '',
      message: '',
      program: '',
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form Validation
    if (!formData.name || formData.name.trim().length < 2) {
      alert(lang === 'ar' ? 'الرجاء إدخال اسم صحيح (حرفين على الأقل)' : 'Please enter a valid name (at least 2 characters)');
      return;
    }
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert(lang === 'ar' ? 'الرجاء إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }
    
    if (formData.phone && !/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      alert(lang === 'ar' ? 'الرجاء إدخال رقم هاتف صحيح' : 'Please enter a valid phone number');
      return;
    }
    
    // Sanitize input to prevent XSS
    const sanitizedData = {
      name: formData.name.trim().replace(/[<>]/g, ''),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim().replace(/[<>]/g, ''),
      organization: formData.organization.trim().replace(/[<>]/g, ''),
      message: formData.message.trim().replace(/[<>]/g, ''),
      program: formData.program,
    };
    
    // Here you can add API call or email service
    console.log('Form submitted:', { type: modalType, data: sanitizedData });
    alert(lang === 'ar' ? 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.' : 'Your request has been submitted successfully! We will contact you soon.');
    closeModal();
  };

  // News Modal functions
  const openNewsModal = (newsIndex: number) => {
    setSelectedNews(newsIndex);
    setIsNewsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeNewsModal = () => {
    setIsNewsModalOpen(false);
    setSelectedNews(null);
    document.body.style.overflow = 'auto';
  };

  // Newsletter subscription handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) {
      alert(lang === 'ar' ? 'الرجاء إدخال بريدك الإلكتروني' : 'Please enter your email address');
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      alert(lang === 'ar' ? 'الرجاء إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }
    
    // Sanitize email
    const sanitizedEmail = newsletterEmail.trim().toLowerCase();
    
    // Here you would typically send to your backend/email service
    console.log('Newsletter subscription:', sanitizedEmail);
    alert(lang === 'ar' ? 'شكراً لاشتراكك! سنرسل لك آخر الأخبار والتحديثات.' : 'Thank you for subscribing! We will send you the latest news and updates.');
    setNewsletterEmail('');
  };

  // Scroll to section smoothly
  const scrollToSection = (index: number) => {
    const section = sections[index];
    if (section.ref.current) {
      section.ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(index);
    }
  };

  // Track scroll progress with throttling for performance
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = (window.scrollY / totalHeight) * 100;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section on scroll with throttling
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + window.innerHeight / 2;
          
          sections.forEach((section, index) => {
            if (section.ref.current) {
              const { offsetTop, offsetHeight } = section.ref.current;
              if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                setActiveSection(index);
              }
            }
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="h-screen overflow-y-scroll snap-y snap-mandatory bg-white">
      {/* Navbar */}
      <Navbar 
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        lang={lang}
        toggleLang={toggleLang}
      />

      {/* Fixed Video Background */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.15 }}
        >
          <source src="/assets/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/85 to-white/95" />
      </div>

      {/* Energy Flow Lines from Logo - Fixed Position, Scroll-Reactive */}
      <div className="fixed inset-0 z-[5] pointer-events-none overflow-hidden">
        {/* Vertical Energy Streams that respond to scroll */}
        {[...Array(8)].map((_, idx) => (
          <div
            key={`global-flow-${idx}`}
            className="absolute w-px top-0"
            style={{
              left: `${10 + idx * 12}%`,
              height: '200%',
              background: `linear-gradient(to bottom, 
                transparent 0%, 
                ${idx % 2 === 0 ? 'rgba(29, 95, 228, 0.25)' : 'rgba(27, 191, 155, 0.25)'} ${Math.min(scrollProgress / 2, 50)}%, 
                ${idx % 2 === 0 ? 'rgba(29, 95, 228, 0.08)' : 'rgba(27, 191, 155, 0.08)'} ${Math.min(scrollProgress, 100)}%, 
                transparent 100%)`,
              transform: `translateY(${-100 + scrollProgress * 2}px)`,
              transition: 'all 0.3s ease-out',
              opacity: scrollProgress > 3 ? 0.8 : 0,
            }}
          />
        ))}

        {/* Diagonal Energy Beams */}
        {[...Array(6)].map((_, idx) => (
          <div
            key={`global-beam-${idx}`}
            className="absolute h-px"
            style={{
              top: `${10 + idx * 16}%`,
              width: '150%',
              left: '-25%',
              background: `linear-gradient(to right, 
                transparent 0%, 
                ${idx % 2 === 0 ? 'rgba(29, 95, 228, 0.15)' : 'rgba(27, 191, 155, 0.15)'} ${50 - scrollProgress / 5}%, 
                transparent 100%)`,
              transform: `rotate(${idx % 2 === 0 ? -6 : 6}deg) translateX(${scrollProgress * 0.3}px)`,
              transition: 'all 0.4s ease-out',
              opacity: scrollProgress > 2 && scrollProgress < 95 ? 0.5 : 0,
            }}
          />
        ))}

        {/* Flowing Particles that Travel Down */}
        {[...Array(40)].map((_, idx) => {
          const xPos = (idx * 9 + scrollProgress * 1.5) % 100;
          const yPos = (scrollProgress * 2 + idx * 5) % 120;
          
          return (
            <div
              key={`global-particle-${idx}`}
              className="absolute rounded-full transition-all duration-300"
              style={{
                left: `${xPos}%`,
                top: `${yPos}%`,
                width: `${2 + (idx % 3)}px`,
                height: `${2 + (idx % 3)}px`,
                background: idx % 3 === 0 ? '#1D5FE4' : idx % 3 === 1 ? '#1BBF9B' : '#12305F',
                boxShadow: `0 0 ${6 + (idx % 3) * 3}px currentColor`,
                opacity: scrollProgress > 5 && scrollProgress < 90 ? 0.3 + (idx % 3) * 0.1 : 0,
                animation: `globalParticlePulse ${1.5 + (idx % 4) * 0.5}s ease-in-out infinite`,
                animationDelay: `${idx * 0.08}s`,
              }}
            />
          );
        })}

        {/* Radial Energy Lines from Hero Center */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
          <div
            key={`global-radial-${angle}`}
            className="absolute h-px origin-left"
            style={{
              top: '50vh',
              left: '50%',
              width: `${30 + scrollProgress / 3}%`,
              background: `linear-gradient(to right, 
                ${angle % 60 === 0 ? 'rgba(29, 95, 228, 0.3)' : 'rgba(27, 191, 155, 0.25)'}, 
                transparent)`,
              transform: `translate(0, -50%) rotate(${angle + scrollProgress / 3}deg)`,
              transition: 'all 0.5s ease-out',
              opacity: scrollProgress > 1 && scrollProgress < 85 ? 0.25 : 0,
            }}
          />
        ))}

        {/* Pulsing Rings Expanding from Center */}
        {[...Array(5)].map((_, idx) => (
          <div
            key={`global-ring-${idx}`}
            className="absolute rounded-full border transition-all duration-700"
            style={{
              top: '50vh',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: `${150 + idx * 200 + scrollProgress * 4}px`,
              height: `${150 + idx * 200 + scrollProgress * 4}px`,
              borderColor: idx % 2 === 0 ? 'rgba(29, 95, 228, 0.08)' : 'rgba(27, 191, 155, 0.08)',
              borderWidth: '1px',
              opacity: scrollProgress > 5 && scrollProgress < 75 ? 0.4 - (idx * 0.06) : 0,
            }}
          />
        ))}

        {/* Connection Lines Between Sections */}
        {scrollProgress > 10 && (
          <div
            className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-primary/20 via-accent-teal/20 to-primary/20"
            style={{
              top: '50vh',
              height: `${scrollProgress * 8}px`,
              transition: 'all 0.5s ease-out',
              opacity: 0.6,
            }}
          />
        )}

        {/* CSS for global particle animation */}
        <style>{`
          @keyframes globalParticlePulse {
            0%, 100% { 
              transform: scale(1) translateY(0); 
              opacity: 0.3; 
            }
            50% { 
              transform: scale(1.4) translateY(-15px); 
              opacity: 0.7; 
            }
          }
        `}</style>
      </div>

      {/* Right-side Navigation Dots - Enhanced Accessibility */}
      <nav 
        className={`fixed ${lang === 'ar' ? 'left-6' : 'right-6'} top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4`}
        aria-label={lang === 'ar' ? 'التنقل بين الأقسام' : 'Section Navigation'}
        role="navigation"
      >
        {sections.map((section, index) => (
          <button
            key={index}
            onClick={() => scrollToSection(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              activeSection === index
                ? 'bg-primary scale-125 shadow-lg shadow-primary/50'
                : 'bg-neutral-gray/40 hover:bg-neutral-gray'
            }`}
            aria-label={`${lang === 'ar' ? 'الانتقال إلى' : 'Go to'} ${t.nav.links[index]?.label || `section ${index + 1}`}`}
            aria-current={activeSection === index ? 'true' : 'false'}
            title={t.nav.links[index]?.label}
          />
        ))}
      </nav>

      <main className="relative z-10">
        {/* Section 1: HERO */}
        <section
          ref={heroRef}
          id="hero"
          className="min-h-screen snap-start flex items-center justify-center px-4 md:px-8 lg:px-16 relative pt-24 overflow-hidden"
        >
          {/* Clean Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Subtle Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `
                  linear-gradient(90deg, rgba(29, 95, 228, 0.1) 1px, transparent 1px),
                  linear-gradient(0deg, rgba(27, 191, 155, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
              }}
            />
          </div>

          {/* Simple Background Glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div 
              className={`absolute top-20 ${lang === 'ar' ? 'left-10' : 'right-10'} w-96 h-96 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl`}
            />
            <div 
              className={`absolute bottom-20 ${lang === 'ar' ? 'right-10' : 'left-10'} w-96 h-96 bg-gradient-to-br from-accent-teal/10 to-transparent rounded-full blur-3xl`}
            />
          </div>

          
          <div className="max-w-7xl mx-auto z-10 relative py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className={`${lang === 'en' ? 'lg:order-2' : ''} ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                {/* Badge */}
                <div className={`mb-6 animate-fade-in ${lang === 'en' ? 'flex justify-start' : 'flex justify-end'}`}>
                  <span className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-accent-teal/10 text-primary font-semibold text-sm border border-primary/20 backdrop-blur-sm ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    <span className="w-2 h-2 bg-accent-teal rounded-full animate-pulse" />
                    {t.hero.badge}
                  </span>
                </div>

                {/* Main Headline - Enhanced */}
                <h1 className={`text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-5 leading-tight animate-slide-up ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`}>
                  <span className="bg-gradient-to-br from-dark-blue via-primary to-accent-teal bg-clip-text text-transparent">
                    {t.hero.title}
                  </span>
                </h1>

                {/* Subline - Enhanced */}
                <p className={`text-base md:text-lg lg:text-xl xl:text-2xl text-neutral-gray mb-6 leading-relaxed animate-slide-up font-medium ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`} style={{ animationDelay: '0.2s' }}>
                  {t.hero.subtitle}
                </p>

                {/* Supporting Text - Enhanced */}
                <p className={`text-sm md:text-base lg:text-lg text-neutral-gray/80 mb-8 leading-relaxed animate-slide-up ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`} style={{ animationDelay: '0.4s' }}>
                  {t.hero.supportText}
                </p>

                {/* CTAs - Enhanced with Micro-interactions & Functional */}
                <div className={`flex flex-col sm:flex-row gap-3 mb-10 animate-slide-up ${lang === 'en' ? 'justify-start' : 'justify-end'} sm:${lang === 'en' ? 'justify-start' : 'justify-end'}`} style={{ animationDelay: '0.6s' }}>
                  <button 
                    onClick={() => scrollToSection(2)}
                    className={`group relative px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-semibold text-base transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center ${lang === 'ar' ? 'justify-center gap-2' : 'justify-center gap-2'} overflow-hidden ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                  >
                    {/* Shimmer Effect on Hover */}
                    <div className={`absolute inset-0 ${lang === 'ar' ? '-translate-x-full group-hover:translate-x-full' : 'translate-x-full group-hover:-translate-x-full'} transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent`} />
                    <span className="relative z-10">{t.hero.cta1}</span>
                    <svg className={`relative z-10 w-5 h-5 transition-all duration-300 ${lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'} ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    {/* Pulse ring on hover */}
                    <span className="absolute inset-0 rounded-xl border-2 border-white/50 scale-100 group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </button>
                  <button 
                    onClick={() => openModal('partnership')}
                    className={`group relative px-6 py-3 rounded-xl bg-white/90 backdrop-blur-sm hover:bg-white text-primary font-semibold text-base transition-all duration-300 border-2 border-primary/30 hover:border-primary shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2 overflow-hidden ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                  >
                    {/* Gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">{t.hero.cta2}</span>
                    <svg className="relative z-10 w-5 h-5 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </button>
                </div>

                {/* Trust Indicators - Enhanced with Dynamic Effects */}
                <div className={`flex flex-wrap items-center gap-6 mb-8 animate-slide-up ${lang === 'en' ? 'justify-start' : 'justify-center'}`} style={{ animationDelay: '0.75s' }}>
                  <div className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg border border-primary/10 shadow-sm hover-lift hover-glow transition-all duration-300 cursor-pointer">
                    <svg className="w-5 h-5 text-green-600 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className={`text-xs font-semibold text-dark-blue transition-colors duration-300 group-hover:text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'مرخصة رسمياً' : 'Officially Licensed'}
                    </span>
                  </div>
                  <div className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg border border-accent-teal/10 shadow-sm hover-lift hover-glow transition-all duration-300 cursor-pointer">
                    <svg className="w-5 h-5 text-accent-teal transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className={`text-xs font-semibold text-dark-blue transition-colors duration-300 group-hover:text-accent-teal ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'رؤية 2030' : 'Vision 2030'}
                    </span>
                  </div>
                  <div className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg border border-primary/10 shadow-sm hover-lift hover-glow transition-all duration-300 cursor-pointer">
                    <svg className="w-5 h-5 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className={`text-xs font-semibold text-dark-blue transition-colors duration-300 group-hover:text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'غير ربحية' : 'Non-Profit'}
                    </span>
                  </div>
                </div>

                {/* Stats - Enhanced with Dynamic Animations */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-gray/20 animate-slide-up" style={{ animationDelay: '0.85s' }}>
                  <div className="text-center group hover-lift">
                    <div className={`text-2xl md:text-3xl font-bold text-primary mb-1 transition-all duration-300 group-hover:scale-125 group-hover:text-accent-teal ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      <span className="inline-block animate-bounce-slow">3</span>
                    </div>
                    <div className={`text-xs md:text-sm text-neutral-gray transition-colors duration-300 group-hover:text-dark-blue ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'برنامج تدريبي' : 'Training Programs'}
                    </div>
                  </div>
                  <div className="text-center group hover-lift">
                    <div className={`text-2xl md:text-3xl font-bold text-accent-teal mb-1 transition-all duration-300 group-hover:scale-125 group-hover:text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      <span className="inline-block animate-bounce-slow" style={{ animationDelay: '0.2s' }}>200</span>
                    </div>
                    <div className={`text-xs md:text-sm text-neutral-gray transition-colors duration-300 group-hover:text-dark-blue ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'ساعة تدريب' : 'Training Hours'}
                    </div>
                  </div>
                  <div className="text-center group hover-lift">
                    <div className={`text-2xl md:text-3xl font-bold text-primary mb-1 transition-all duration-300 group-hover:scale-125 group-hover:text-accent-teal ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      <span className="inline-block animate-bounce-slow" style={{ animationDelay: '0.4s' }}>4</span>
                    </div>
                    <div className={`text-xs md:text-sm text-neutral-gray transition-colors duration-300 group-hover:text-dark-blue ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'شريك استراتيجي' : 'Strategic Partners'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Visual - Luxury 3D AI Brain Concept - Enhanced */}
              <div className={`relative ${lang === 'en' ? 'lg:order-1' : ''}`}>
                <div className="relative w-full max-w-xl mx-auto aspect-square">
                  {/* Enhanced Ambient Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent-teal/40 to-primary/40 rounded-full blur-3xl animate-pulse opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-teal/30 via-primary/30 to-accent-teal/30 rounded-full blur-2xl animate-pulse opacity-40" style={{ animationDelay: '1s' }} />
                  
                  {/* Expanding Waves */}
                  {[1, 2, 3, 4, 5].map((wave) => (
                    <div
                      key={wave}
                      className="absolute inset-0 rounded-full border border-primary/20"
                      style={{
                        animation: `ping ${3 + wave * 0.5}s cubic-bezier(0, 0, 0.2, 1) infinite`,
                        animationDelay: `${wave * 0.6}s`,
                      }}
                    />
                  ))}
                  
                  {/* Main 3D Container */}
                  <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: '1000px' }}>
                    
                    {/* Outer Rotating Rings - Multiple Layers */}
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40" 
                      style={{ 
                        animation: 'spin 45s linear infinite',
                        filter: 'drop-shadow(0 0 12px rgba(29, 95, 228, 0.4))',
                      }} 
                    />
                    <div className="absolute inset-4 rounded-full border-2 border-dotted border-accent-teal/40" 
                      style={{ 
                        animation: 'spin 35s linear infinite reverse',
                        filter: 'drop-shadow(0 0 12px rgba(27, 191, 155, 0.4))',
                      }} 
                    />
                    <div className="absolute inset-8 rounded-full border border-primary/30" 
                      style={{ 
                        animation: 'spin 25s linear infinite',
                        filter: 'drop-shadow(0 0 8px rgba(29, 95, 228, 0.3))',
                      }} 
                    />
                    
                    {/* Central Luxury 3D Cube/Sphere Hybrid */}
                    <div className="relative z-10 w-80 h-80 md:w-96 md:h-96 group"
                      style={{
                        transformStyle: 'preserve-3d',
                        animation: 'float 6s ease-in-out infinite',
                      }}
                    >
                      {/* Glass Morphism Container */}
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-3xl border border-white/20 shadow-2xl overflow-hidden"
                        style={{
                          transform: 'rotateX(5deg) rotateY(-5deg)',
                          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                      >
                        {/* Animated Grid Background */}
                        <div className="absolute inset-0 opacity-20">
                          <div className="absolute inset-0" style={{
                            backgroundImage: `
                              linear-gradient(0deg, transparent 24%, rgba(29, 95, 228, 0.3) 25%, rgba(29, 95, 228, 0.3) 26%, transparent 27%, transparent 74%, rgba(29, 95, 228, 0.3) 75%, rgba(29, 95, 228, 0.3) 76%, transparent 77%, transparent),
                              linear-gradient(90deg, transparent 24%, rgba(27, 191, 155, 0.3) 25%, rgba(27, 191, 155, 0.3) 26%, transparent 27%, transparent 74%, rgba(27, 191, 155, 0.3) 75%, rgba(27, 191, 155, 0.3) 76%, transparent 77%, transparent)
                            `,
                            backgroundSize: '50px 50px',
                            animation: 'gridMove 20s linear infinite',
                          }} />
                        </div>

                        {/* Center Circle with Star - Enhanced */}
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                          {/* Center Circle - Enhanced with better visibility */}
                          <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
                            {/* Outer Glow Ring */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/50 to-accent-teal/50 blur-xl animate-pulse" />
                            
                            {/* Main Circle Layers */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-primary/90 to-accent-teal opacity-90 animate-pulse shadow-2xl shadow-primary/50" />
                            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-accent-teal via-accent-teal/80 to-primary opacity-70 animate-pulse" style={{ animationDelay: '0.5s' }} />
                            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white to-white/95 backdrop-blur-xl flex items-center justify-center shadow-inner border-2 border-primary/20">
                              {/* Star Icon - Enhanced */}
                              <svg className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 text-primary drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                              </svg>
                            </div>
                            
                            {/* Rotating Border Effect */}
                            <div className="absolute inset-0 rounded-full border-2 border-transparent" style={{
                              background: 'conic-gradient(from 0deg, transparent, rgba(29, 95, 228, 0.3), transparent)',
                              animation: 'spin 8s linear infinite',
                            }} />
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <div className="flex flex-col items-center gap-2">
                <svg className="w-6 h-6 text-neutral-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <span className={`text-xs text-neutral-gray ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{t.hero.scrollText}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: INTRO - Premium Luxurious Design */}
        <section
          ref={introRef}
          id="intro"
          className="min-h-screen snap-start flex items-center justify-center px-6 md:px-12 lg:px-20 xl:px-32 bg-gradient-to-br from-white via-light-blue/5 to-white relative overflow-hidden"
        >
          {/* Animated Grid Background */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(${lang === 'ar' ? '90deg' : '-90deg'}, transparent 95%, #1D5FE4 95%), linear-gradient(0deg, transparent 95%, #1D5FE4 95%)`,
              backgroundSize: '60px 60px',
            }} />
          </div>

          {/* Floating Data Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-primary/20 rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animation: `float ${5 + Math.random() * 5}s infinite ease-in-out`,
                  animationDelay: `${Math.random() * 2}s`,
                }}
              />
            ))}
          </div>

          <div className="max-w-6xl mx-auto relative z-10 py-16 md:py-20">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
              {/* Left: Content */}
              <div className={`${lang === 'en' ? 'lg:order-2' : ''} ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                {/* Premium Icon Badge - Larger */}
                <div className={`inline-flex items-center gap-4 mb-10 md:mb-12 px-6 py-3.5 bg-white/95 backdrop-blur-xl rounded-full border border-primary/10 shadow-xl ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent-teal rounded-full animate-ping" />
                  </div>
                  <span className={`text-base md:text-lg font-bold text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    {lang === 'ar' ? 'التحول الرقمي' : 'Digital Transformation'}
                  </span>
                </div>

                <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-dark-blue mb-5 md:mb-6 leading-tight tracking-tight ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`}>
                  {t.intro.title}
                </h2>
                
                <p className={`text-base md:text-lg text-neutral-gray/80 leading-relaxed mb-6 md:mb-8 max-w-2xl ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`}>
                  {t.intro.text}
                </p>

                {/* Premium Key Features - Larger & More Sophisticated */}
                <div className="space-y-6 md:space-y-8">
                  {[
                    { icon: '🤖', label: lang === 'ar' ? 'الذكاء الاصطناعي' : 'Artificial Intelligence', color: 'primary' },
                    { icon: '📊', label: lang === 'ar' ? 'تحليل البيانات' : 'Data Analytics', color: 'accent-teal' },
                    { icon: '🎯', label: lang === 'ar' ? 'رؤية 2030' : 'Vision 2030', color: 'primary' },
                  ].map((item, idx) => (
                    <div key={idx} className={`flex items-center gap-5 md:gap-6 group ${lang === 'ar' ? 'flex-row' : 'flex-row'}`}>
                      <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-${item.color}/10 backdrop-blur-sm flex items-center justify-center text-3xl md:text-4xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border border-${item.color}/20 flex-shrink-0`}>
                        {item.icon}
                      </div>
                      <span className={`text-xl md:text-2xl lg:text-3xl font-bold text-dark-blue ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                        {item.label}
                      </span>
                      <div className={`flex-1 h-1.5 bg-gradient-to-${lang === 'ar' ? 'l' : 'r'} from-${item.color}/30 via-${item.color}/10 to-transparent rounded-full`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: AI/Data Visualization */}
              <div className={`relative ${lang === 'en' ? 'lg:order-1' : ''}`}>
                <div className="relative w-full aspect-square max-w-lg mx-auto py-12">
                  {/* Orbital Container */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Pulse Rings - Behind */}
                    {[1, 2, 3].map((ring) => (
                      <div
                        key={ring}
                        className="absolute border-2 border-primary/10 rounded-full pointer-events-none"
                        style={{
                          width: `${ring * 33}%`,
                          height: `${ring * 33}%`,
                          animation: `ping 4s cubic-bezier(0, 0, 0.2, 1) infinite`,
                          animationDelay: `${ring * 0.7}s`,
                        }}
                      />
                    ))}

                    {/* Central Node - AI Brain */}
                    <div className="relative z-20">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary via-primary to-accent-teal shadow-2xl flex items-center justify-center border-4 border-white/20 backdrop-blur-sm">
                        <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-40 animate-pulse" />
                    </div>

                    {/* Orbiting Nodes */}
                    {[
                      { 
                        angle: 0, 
                        label: 'IoT',
                        svg: (
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                            <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                            <rect x="13" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                            <rect x="4" y="13" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                            <rect x="13" y="13" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        )
                      },
                      { 
                        angle: 72, 
                        label: 'AI',
                        svg: (
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                            <path d="M12 2v4M12 18v4M22 12h-4M6 12H2M19.07 4.93l-2.83 2.83M7.76 16.24l-2.83 2.83M19.07 19.07l-2.83-2.83M7.76 7.76L4.93 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        )
                      },
                      { 
                        angle: 144, 
                        label: 'Cloud',
                        svg: (
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )
                      },
                      { 
                        angle: 216, 
                        label: 'Security',
                        svg: (
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )
                      },
                      { 
                        angle: 288, 
                        label: 'Analytics',
                        svg: (
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                            <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            <path d="M7 16l4-4 4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )
                      },
                    ].map((node, idx) => {
                      const radius = 165; // زيادة المسافة
                      const radian = ((node.angle - 90) * Math.PI) / 180; // تعديل الزاوية لتبدأ من الأعلى
                      const x = Math.cos(radian) * radius;
                      const y = Math.sin(radian) * radius;
                      
                      return (
                        <div
                          key={idx}
                          className="absolute top-1/2 left-1/2 z-10"
                          style={{
                            transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                          }}
                        >
                          {/* Connection Line */}
                          <div 
                            className="absolute top-1/2 left-1/2 bg-gradient-to-r from-primary/30 via-primary/20 to-transparent h-0.5 pointer-events-none"
                            style={{
                              width: `${radius}px`,
                              transformOrigin: 'left center',
                              transform: `translate(-100%, -50%) rotate(${node.angle - 90 + 180}deg)`,
                            }}
                          />

                          {/* Node Card */}
                          <div 
                            className="group cursor-pointer relative"
                            style={{
                              animation: `float 3s ease-in-out infinite`,
                              animationDelay: `${idx * 0.6}s`,
                            }}
                          >
                            <div className="relative w-24 h-24 rounded-2xl bg-white/95 backdrop-blur-xl shadow-xl border-2 border-primary/20 flex flex-col items-center justify-center gap-2 hover:scale-110 hover:border-primary/50 hover:shadow-2xl transition-all duration-300">
                              <div className="text-primary group-hover:text-accent-teal transition-colors duration-300">
                                {node.svg}
                              </div>
                              <span className="text-xs font-bold text-dark-blue font-english">{node.label}</span>
                              
                              {/* Hover Glow */}
                              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent-teal/0 group-hover:from-primary/10 group-hover:to-accent-teal/10 rounded-2xl transition-all duration-300" />
                            </div>

                            {/* Node Number Badge */}
                            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent-teal text-white text-xs font-bold flex items-center justify-center shadow-lg">
                              {idx + 1}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-20px); }
            }
            @keyframes orbit {
              from { transform: rotate(0deg) translateX(140px) rotate(0deg); }
              to { transform: rotate(360deg) translateX(140px) rotate(-360deg); }
            }
            
            @keyframes orbitSmooth {
              from { 
                transform: translate(-50%, -50%) translate(160px, 0) rotate(0deg);
              }
              to { 
                transform: translate(-50%, -50%) translate(160px, 0) rotate(360deg);
              }
            }
          `}</style>
        </section>

        {/* Section 3: ABOUT - Premium Luxurious Design */}
        <section
          ref={aboutRef}
          id="about"
          className="min-h-screen snap-start flex items-center justify-center px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-white relative overflow-hidden"
        >
          {/* Subtle Pattern Background */}
          <div className="absolute inset-0 opacity-[0.02]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="about-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
                  <circle cx="30" cy="30" r="1.5" fill="#1D5FE4" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#about-pattern)" />
            </svg>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-accent-teal/5 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="max-w-6xl mx-auto w-full relative z-10">
            {/* Premium Header */}
            <div className="text-center mb-10 md:mb-12">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 mb-6 bg-white/95 backdrop-blur-xl rounded-full border border-primary/10 shadow-xl">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className={`text-base md:text-lg font-bold text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'جمعية مرخصة رسمياً' : 'Officially Licensed'}
                </span>
              </div>

              <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight tracking-tight ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                <span className="bg-gradient-to-r from-dark-blue via-primary to-accent-teal bg-clip-text text-transparent">
                  {t.about.title}
                </span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
              {/* Left: Visual Element - AI Hands Image */}
              <div className={`relative ${lang === 'en' ? 'lg:order-2' : ''}`}>
                <div className="relative group">
                  {/* Glowing Background */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent-teal/20 to-primary/20 rounded-3xl blur-3xl opacity-60 group-hover:opacity-80 transition-opacity duration-500 animate-pulse" />
                  
                  {/* Main Image Container */}
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                    {/* AI Hands Image */}
                    <img 
                      src="/hands-holding-neon-sign.jpg" 
                      alt={lang === 'ar' ? 'تقنيات الذكاء الاصطناعي - تبادل المعرفة والذكاء' : 'AI Technology - Hands exchanging intelligence'} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="600"
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/60 via-transparent to-transparent" />
                    
                    {/* Bottom Text Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                          <img 
                            src="/cropped-Layer-2.png" 
                            alt={lang === 'ar' ? 'شعار جمعية بُنية' : 'Bunya Association Logo'} 
                            className="w-8 h-8"
                            loading="eager"
                            width="32"
                            height="32"
                          />
                        </div>
                        <div>
                          <h3 className={`text-xl md:text-2xl font-bold text-white ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                            {lang === 'ar' ? 'جمعية بُنية' : 'Bunya Association'}
                          </h3>
                          <p className={`text-sm text-white/90 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                            {lang === 'ar' ? 'الذكاء الاصطناعي والبيانات' : 'AI & Data'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Scanning Line Effect */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute inset-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-teal to-transparent" 
                        style={{ animation: 'scan 4s ease-in-out infinite' }} />
                    </div>
                  </div>

                  {/* Floating Info Cards */}
                  <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-primary/20 p-4 rotate-3 hover:rotate-0 transition-all duration-300 group-hover:scale-105">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center text-white">
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="currentColor" fillOpacity="0.3"/>
                          </svg>
                        </div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-teal rounded-full animate-ping" />
                      </div>
                      <div>
                        <div className={`text-sm font-bold text-dark-blue ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                          {lang === 'ar' ? 'رؤية 2030' : 'Vision 2030'}
                        </div>
                        <div className="text-xs text-neutral-gray font-english">Saudi Arabia</div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-accent-teal/20 p-4 -rotate-3 hover:rotate-0 transition-all duration-300 group-hover:scale-105">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-teal to-primary flex items-center justify-center text-white">
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full animate-ping" />
                      </div>
                      <div>
                        <div className={`text-sm font-bold text-dark-blue ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                          {lang === 'ar' ? 'مرخصة رسمياً' : 'Licensed'}
                        </div>
                        <div className="text-xs text-neutral-gray font-english">Certified</div>
                      </div>
                    </div>
                  </div>

                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-primary/30 rounded-tl-3xl -translate-x-2 -translate-y-2" />
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-accent-teal/30 rounded-br-3xl translate-x-2 translate-y-2" />
                </div>
              </div>

              {/* Right: Content */}
              <div className={lang === 'en' ? 'lg:order-1' : ''}>
                <p className={`text-base md:text-lg text-neutral-gray/80 leading-relaxed mb-8 md:mb-10 max-w-3xl ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {t.about.text}
                </p>

                {/* Key Focus Areas */}
                <div className="space-y-5 md:space-y-6 mb-12 md:mb-16">
                  {[
                    { 
                      title: lang === 'ar' ? 'التدريب والتأهيل' : 'Training & Development', 
                      desc: lang === 'ar' ? 'برامج متخصصة في الذكاء الاصطناعي' : 'Specialized AI programs',
                      svg: (
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 14L8 10H16L12 14Z" fill="currentColor" opacity="0.3"/>
                          <path d="M4 4H20V8H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M6 8V20M18 8V20M12 8V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          <circle cx="12" cy="3" r="1" fill="currentColor"/>
                        </svg>
                      )
                    },
                    { 
                      title: lang === 'ar' ? 'الابتكار المسؤول' : 'Responsible Innovation', 
                      desc: lang === 'ar' ? 'تطوير حلول تقنية مبتكرة' : 'Developing innovative solutions',
                      svg: (
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                          <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.3"/>
                        </svg>
                      )
                    },
                    { 
                      title: lang === 'ar' ? 'الشراكات الاستراتيجية' : 'Strategic Partnerships', 
                      desc: lang === 'ar' ? 'بناء علاقات فعّالة' : 'Building effective relationships',
                      svg: (
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="2"/>
                          <circle cx="16" cy="8" r="3" stroke="currentColor" strokeWidth="2"/>
                          <path d="M8 11C6 11 4 12 4 14V16H12V14C12 12 10 11 8 11Z" fill="currentColor" opacity="0.3"/>
                          <path d="M16 11C14 11 12 12 12 14V16H20V14C20 12 18 11 16 11Z" fill="currentColor" opacity="0.3"/>
                        </svg>
                      )
                    },
                    { 
                      title: lang === 'ar' ? 'التنمية المستدامة' : 'Sustainable Development', 
                      desc: lang === 'ar' ? 'أثر مجتمعي ملموس' : 'Tangible social impact',
                      svg: (
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M17 7H21V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <rect x="3" y="18" width="18" height="2" fill="currentColor" opacity="0.3"/>
                        </svg>
                      )
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="group flex items-start gap-4 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-primary/10 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent-teal/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        {item.svg}
                      </div>
                      <div className="flex-1">
                        <h4 className={`text-base md:text-lg font-bold text-dark-blue mb-1 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                          {item.title}
                        </h4>
                        <p className={`text-sm text-neutral-gray ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Premium CTA Button - Larger & Functional */}
                <button 
                  onClick={() => openModal('contact')}
                  className={`group px-10 md:px-12 py-5 md:py-6 rounded-2xl bg-gradient-to-r from-primary to-accent-teal hover:from-accent-teal hover:to-primary text-white font-bold text-lg md:text-xl transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-[1.02] flex items-center gap-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  <span>{lang === 'ar' ? 'اعرف المزيد عنا' : 'Learn More About Us'}</span>
                  <svg className={`w-6 h-6 group-hover:translate-x-1 transition-transform duration-300 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: VISION & MISSION - Premium Luxurious Design - Full Width */}
        <section
          ref={visionRef}
          id="vision"
          className="min-h-screen snap-start flex items-center justify-center px-4 md:px-6 lg:px-8 py-16 md:py-20 bg-gradient-to-br from-light-blue/10 via-white to-white relative overflow-hidden"
        >
          {/* Animated Geometric Background */}
          <div className="absolute inset-0 opacity-[0.03]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagon-pattern" width="100" height="87" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
                  <path d="M25 0L50 14.43V43.3L25 57.74L0 43.3V14.43L25 0z" fill="none" stroke="#1D5FE4" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagon-pattern)" />
            </svg>
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-1 h-1 ${i % 2 === 0 ? 'bg-primary' : 'bg-accent-teal'} rounded-full opacity-30`}
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animation: `float ${8 + Math.random() * 8}s infinite ease-in-out`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            ))}
          </div>

          <div className="w-full max-w-full mx-auto relative z-10">
            {/* Premium Section Header */}
            <div className="text-center mb-10 md:mb-12">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 mb-6 bg-white/95 backdrop-blur-xl rounded-full border border-primary/10 shadow-xl">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className={`text-base md:text-lg font-bold text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'نحو مستقبل أفضل' : 'Towards a Better Future'}
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
              {/* Vision Card - Compact & Professional */}
              <div className="group relative flex flex-col h-full">
                {/* Subtle Shadow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Main Card */}
                <div className="relative rounded-2xl bg-white/90 backdrop-blur-xl border border-primary/20 shadow-lg group-hover:shadow-xl group-hover:border-primary/40 transition-all duration-500 overflow-hidden flex flex-col h-full hover-lift">
                  {/* Image Section - Compact */}
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-dark-blue group-hover:from-primary/90 group-hover:via-primary group-hover:to-dark-blue transition-all duration-500">
                    {/* Professional Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern id="vision-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                            <circle cx="20" cy="20" r="1.5" fill="white" />
                            <line x1="0" y1="20" x2="40" y2="20" stroke="white" strokeWidth="0.5" />
                            <line x1="20" y1="0" x2="20" y2="40" stroke="white" strokeWidth="0.5" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#vision-pattern)" />
                      </svg>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      {/* Professional Eye Icon - Compact with Dynamic Animation */}
                      <div className="relative group-hover:scale-110 transition-transform duration-500">
                        <div className="w-20 h-20 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-xl group-hover:shadow-2xl group-hover:bg-white/20 transition-all duration-500">
                          <svg className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                        {/* Corner Decorations - Smaller */}
                        <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-white/50 rounded-tl-md" />
                        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-white/50 rounded-tr-md" />
                        <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-white/50 rounded-bl-md" />
                        <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-white/50 rounded-br-md" />
                      </div>
                    </div>
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
                  </div>

                  {/* Content Section - Compact */}
                  <div className="relative p-5 md:p-6 flex-1 flex flex-col">
                    {/* Badge */}
                    <div className={`absolute -top-4 ${lang === 'ar' ? 'left-6' : 'right-6'} px-3 py-1.5 bg-gradient-to-r from-primary to-primary/90 rounded-lg shadow-md`}>
                      <span className="text-xs font-bold text-white font-english">Vision</span>
                    </div>

                    <h3 className={`text-xl md:text-2xl font-bold text-dark-blue mb-3 group-hover:text-primary transition-colors duration-300 ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`}>
                      {t.vision.visionTitle}
                    </h3>
                    
                    <p className={`text-base text-neutral-gray leading-relaxed mb-4 flex-1 group-hover:text-neutral-gray/90 transition-colors duration-300 ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`}>
                      {t.vision.visionText}
                    </p>

                    {/* Professional Features - Compact */}
                    <div className={`flex items-center gap-2 flex-wrap ${lang === 'en' ? 'justify-start' : 'justify-end'}`}>
                      {[
                        { 
                          svg: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                          label: lang === 'ar' ? 'هدف واضح' : 'Clear Goal'
                        },
                        { 
                          svg: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
                          label: lang === 'ar' ? 'ريادة' : 'Leadership'
                        },
                        { 
                          svg: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
                          label: lang === 'ar' ? 'نمو مستدام' : 'Growth'
                        },
                      ].map((item, idx) => (
                        <div key={idx} className={`group/item flex items-center gap-1.5 px-3 py-1.5 bg-primary/5 rounded-md border border-primary/20 hover:bg-primary/10 hover:border-primary/40 hover:scale-105 transition-all duration-300 cursor-pointer ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                          <div className="text-primary group-hover/item:scale-110 group-hover/item:rotate-6 transition-transform duration-300">{item.svg}</div>
                          <span className={`text-xs font-semibold text-primary group-hover/item:text-primary/90 transition-colors duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mission Card - Compact & Professional */}
              <div className="group relative flex flex-col h-full">
                {/* Subtle Shadow */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-teal/20 to-accent-teal/5 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Main Card */}
                <div className="relative rounded-2xl bg-white/90 backdrop-blur-xl border border-accent-teal/20 shadow-lg group-hover:shadow-xl group-hover:border-accent-teal/40 transition-all duration-500 overflow-hidden flex flex-col h-full hover-lift">
                  {/* Image Section - Compact */}
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-accent-teal via-accent-teal/95 to-primary group-hover:from-accent-teal/90 group-hover:via-accent-teal group-hover:to-primary/90 transition-all duration-500">
                    {/* Professional Hexagon Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern id="mission-pattern" width="60" height="52" patternUnits="userSpaceOnUse">
                            <path d="M30,3 L45,12 L45,30 L30,39 L15,30 L15,12 Z" fill="none" stroke="white" strokeWidth="1" />
                            <circle cx="30" cy="21" r="2" fill="white" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#mission-pattern)" />
                      </svg>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      {/* Professional Lightning Icon - Compact with Dynamic Animation */}
                      <div className="relative group-hover:scale-110 transition-transform duration-500">
                        <div className="w-20 h-20 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-xl group-hover:shadow-2xl group-hover:bg-white/20 transition-all duration-500">
                          <svg className="w-11 h-11 text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        {/* Corner Decorations - Smaller */}
                        <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-white/50 rounded-tl-md" />
                        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-white/50 rounded-tr-md" />
                        <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-white/50 rounded-bl-md" />
                        <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-white/50 rounded-br-md" />
                      </div>
                    </div>
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
                  </div>

                  {/* Content Section - Compact */}
                  <div className="relative p-5 md:p-6 flex-1 flex flex-col">
                    {/* Badge */}
                    <div className={`absolute -top-4 ${lang === 'ar' ? 'left-6' : 'right-6'} px-3 py-1.5 bg-gradient-to-r from-accent-teal to-accent-teal/90 rounded-lg shadow-md`}>
                      <span className="text-xs font-bold text-white font-english">Mission</span>
                    </div>

                    <h3 className={`text-xl md:text-2xl font-bold text-dark-blue mb-3 group-hover:text-accent-teal transition-colors duration-300 ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`}>
                      {t.vision.missionTitle}
                    </h3>
                    
                    <p className={`text-base text-neutral-gray leading-relaxed mb-4 flex-1 group-hover:text-neutral-gray/90 transition-colors duration-300 ${lang === 'ar' ? 'font-arabic text-right' : 'font-english text-left'}`}>
                      {t.vision.missionText}
                    </p>

                    {/* Professional Features - Compact */}
                    <div className={`flex items-center gap-2 flex-wrap ${lang === 'en' ? 'justify-start' : 'justify-end'}`}>
                      {[
                        { 
                          svg: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                          label: lang === 'ar' ? 'تنفيذ دقيق' : 'Execution'
                        },
                        { 
                          svg: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
                          label: lang === 'ar' ? 'ابتكار' : 'Innovation'
                        },
                        { 
                          svg: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
                          label: lang === 'ar' ? 'شراكات' : 'Partnerships'
                        },
                      ].map((item, idx) => (
                        <div key={idx} className={`group/item flex items-center gap-1.5 px-3 py-1.5 bg-accent-teal/5 rounded-md border border-accent-teal/20 hover:bg-accent-teal/10 hover:border-accent-teal/40 hover:scale-105 transition-all duration-300 cursor-pointer ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                          <div className="text-accent-teal group-hover/item:scale-110 group-hover/item:rotate-6 transition-transform duration-300">{item.svg}</div>
                          <span className={`text-xs font-semibold text-accent-teal group-hover/item:text-accent-teal/90 transition-colors duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: CORE VALUES - Premium Interactive Design */}
        <section
          ref={valuesRef}
          id="values"
          className="min-h-screen snap-start flex items-center justify-center px-6 md:px-12 lg:px-16 py-16 md:py-20 bg-white relative overflow-hidden"
        >
          {/* Radial Gradient Background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-light-blue/20 via-white to-white" />
          
          {/* Animated Circles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-64 h-64 ${i % 2 === 0 ? 'bg-primary/5' : 'bg-accent-teal/5'} rounded-full blur-3xl`}
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${10 + Math.random() * 80}%`,
                  animation: `float ${10 + Math.random() * 10}s infinite ease-in-out`,
                  animationDelay: `${Math.random() * 5}s`,
                }}
              />
            ))}
          </div>

          <div className="max-w-6xl mx-auto w-full relative z-10">
            {/* Premium Header */}
            <div className="text-center mb-10 md:mb-12">
              <div className="inline-flex items-center gap-4 px-7 py-4 mb-10 bg-white/95 backdrop-blur-xl rounded-full border border-primary/10 shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="currentColor" fillOpacity="0.5"/>
                  </svg>
                </div>
                <span className={`text-base md:text-lg font-bold text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'قيمنا الجوهرية' : 'Our Core Values'}
                </span>
              </div>
              
              <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-5 md:mb-6 leading-tight tracking-tight ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                <span className="bg-gradient-to-r from-dark-blue via-primary to-accent-teal bg-clip-text text-transparent">
                  {t.values.title}
                </span>
              </h2>
              <p className={`text-base md:text-lg text-neutral-gray/80 max-w-4xl mx-auto leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.values.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
              {/* Empowerment Card */}
              <div className="group relative perspective-1000">
                {/* 3D Shadow Layers */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 transform translate-z-0" />
                
                {/* Main Card */}
                <div className="relative p-8 md:p-10 rounded-3xl bg-white/90 backdrop-blur-2xl border border-primary/20 shadow-2xl transition-all duration-700 group-hover:scale-105 group-hover:-translate-y-4 group-hover:shadow-3xl overflow-hidden transform-gpu">
                  {/* Animated Gradient Mesh */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Floating Icon with 3D Effect */}
                  <div className="relative mb-8">
                    <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 flex items-center justify-center shadow-2xl transform group-hover:rotate-y-180 group-hover:scale-110 transition-all duration-700">
                      <svg className="w-12 h-12 text-white transform group-hover:scale-125 transition-transform duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    {/* Glow */}
                    <div className="absolute inset-0 bg-primary rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
                    {/* Orbiting Particles */}
                    {[0, 90, 180, 270].map((angle, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-3 h-3 bg-primary/40 rounded-full opacity-0 group-hover:opacity-100"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(60px) rotate(-${angle}deg)`,
                          animation: `orbit 3s linear infinite`,
                          animationDelay: `${i * 0.75}s`,
                          transition: 'opacity 0.5s',
                        }}
                      />
                    ))}
                  </div>

                  <h3 className={`text-2xl md:text-3xl font-bold text-dark-blue mb-4 text-center ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    {t.values.empowerment.title}
                  </h3>
                  
                  <p className={`text-base md:text-lg text-neutral-gray leading-relaxed text-center ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    {t.values.empowerment.text}
                  </p>

                  {/* Number Badge */}
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary font-english">
                    01
                  </div>
                </div>
              </div>

              {/* Innovation Card */}
              <div className="group relative perspective-1000">
                {/* 3D Shadow Layers */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-teal/30 to-accent-teal/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 transform translate-z-0" />
                
                {/* Main Card - Elevated */}
                <div className="relative p-8 md:p-10 rounded-3xl bg-white/90 backdrop-blur-2xl border-2 border-accent-teal/30 shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:-translate-y-6 group-hover:shadow-3xl overflow-hidden transform-gpu md:-translate-y-4">
                  {/* Animated Gradient Mesh */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-teal/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Floating Icon with 3D Effect */}
                  <div className="relative mb-8">
                    <div className="w-28 h-28 mx-auto rounded-3xl bg-gradient-to-br from-accent-teal via-accent-teal/90 to-accent-teal/70 flex items-center justify-center shadow-2xl transform group-hover:rotate-y-180 group-hover:scale-110 transition-all duration-700">
                      <svg className="w-14 h-14 text-white transform group-hover:scale-125 transition-transform duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    {/* Glow */}
                    <div className="absolute inset-0 bg-accent-teal rounded-3xl blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
                    {/* Star Badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                      <span className="text-lg">⭐</span>
                    </div>
                    {/* Orbiting Particles */}
                    {[0, 72, 144, 216, 288].map((angle, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-3 h-3 bg-accent-teal/40 rounded-full opacity-0 group-hover:opacity-100"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(70px) rotate(-${angle}deg)`,
                          animation: `orbit 4s linear infinite`,
                          animationDelay: `${i * 0.8}s`,
                          transition: 'opacity 0.5s',
                        }}
                      />
                    ))}
                  </div>

                  <h3 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-dark-blue mb-4 text-center ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    {t.values.innovation.title}
                  </h3>
                  
                  <p className={`text-base md:text-lg text-neutral-gray leading-relaxed text-center ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    {t.values.innovation.text}
                  </p>

                  {/* Number Badge */}
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-accent-teal/10 flex items-center justify-center font-bold text-accent-teal font-english">
                    02
                  </div>
                </div>
              </div>

              {/* Cooperation Card */}
              <div className="group relative perspective-1000">
                {/* 3D Shadow Layers */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 transform translate-z-0" />
                
                {/* Main Card */}
                <div className="relative p-8 md:p-10 rounded-3xl bg-white/90 backdrop-blur-2xl border border-primary/20 shadow-2xl transition-all duration-700 group-hover:scale-105 group-hover:-translate-y-4 group-hover:shadow-3xl overflow-hidden transform-gpu">
                  {/* Animated Gradient Mesh */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Floating Icon with 3D Effect */}
                  <div className="relative mb-8">
                    <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 flex items-center justify-center shadow-2xl transform group-hover:rotate-y-180 group-hover:scale-110 transition-all duration-700">
                      <svg className="w-12 h-12 text-white transform group-hover:scale-125 transition-transform duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    {/* Glow */}
                    <div className="absolute inset-0 bg-primary rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
                    {/* Orbiting Particles */}
                    {[0, 90, 180, 270].map((angle, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-3 h-3 bg-primary/40 rounded-full opacity-0 group-hover:opacity-100"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(60px) rotate(-${angle}deg)`,
                          animation: `orbit 3s linear infinite`,
                          animationDelay: `${i * 0.75}s`,
                          transition: 'opacity 0.5s',
                        }}
                      />
                    ))}
                  </div>

                  <h3 className={`text-2xl md:text-3xl font-bold text-dark-blue mb-4 text-center ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    {t.values.cooperation.title}
                  </h3>
                  
                  <p className={`text-base md:text-lg text-neutral-gray leading-relaxed text-center ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                    {t.values.cooperation.text}
                  </p>

                  {/* Number Badge */}
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary font-english">
                    03
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button - Navigate to Services */}
            <div className="text-center mt-16">
              <button 
                onClick={() => scrollToSection(5)}
                className={`group px-10 py-5 rounded-2xl bg-gradient-to-r from-primary to-accent-teal hover:from-accent-teal hover:to-primary text-white font-bold text-lg transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-105 flex items-center gap-3 mx-auto ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
              >
                <span>{lang === 'ar' ? 'استكشف خدماتنا' : 'Explore Our Services'}</span>
                <svg className={`w-6 h-6 transition-transform group-hover:translate-x-1 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* Section 6: SERVICES - Modern Grid with Icons */}
        <section
          ref={servicesRef}
          id="services"
          className="min-h-screen snap-start flex items-center justify-center px-4 md:px-8 lg:px-16 bg-gradient-to-br from-light-blue/10 via-white to-light-blue/10 relative overflow-hidden py-20"
        >
          {/* Dot Pattern Background */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, #1D5FE4 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }} />
          </div>

          {/* Floating Orbs */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-32 h-32 ${i % 3 === 0 ? 'bg-primary/5' : i % 3 === 1 ? 'bg-accent-teal/5' : 'bg-primary/3'} rounded-full blur-2xl`}
              style={{
                top: `${10 + Math.random() * 80}%`,
                left: `${5 + Math.random() * 90}%`,
                animation: `float ${12 + Math.random() * 8}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}

          <div className="max-w-7xl mx-auto w-full relative z-10">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 px-6 py-3 mb-6 bg-gradient-to-r from-primary/10 to-accent-teal/10 rounded-full border border-primary/20">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className={`text-sm font-bold text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'حلول متكاملة' : 'Integrated Solutions'}
                </span>
              </div>
              
              <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                <span className="bg-gradient-to-r from-dark-blue via-primary to-accent-teal bg-clip-text text-transparent">
                  {t.services.title}
                </span>
              </h2>
              <p className={`text-lg md:text-xl text-neutral-gray max-w-3xl mx-auto ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.services.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {t.services.items.map((service, idx) => {
                const colors = ['primary', 'accent-teal', 'primary', 'accent-teal', 'primary', 'accent-teal'];
                const svgIcons = [
                  // Training
                  <svg key={idx} className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>,
                  // Platform Development
                  <svg key={idx} className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <path d="M9 9L15 15M15 9L9 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="2" fill="currentColor"/>
                  </svg>,
                  // AI Initiatives
                  <svg key={idx} className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 2V4M12 20V22M4 12H2M22 12H20M6.34 6.34L4.93 4.93M19.07 19.07L17.66 17.66M6.34 17.66L4.93 19.07M19.07 4.93L17.66 6.34" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>,
                  // Data Analysis
                  <svg key={idx} className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3V21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M7 16L11 12L15 16L21 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="7" cy="16" r="2" fill="currentColor"/>
                    <circle cx="11" cy="12" r="2" fill="currentColor"/>
                    <circle cx="15" cy="16" r="2" fill="currentColor"/>
                  </svg>,
                  // Project Incubation
                  <svg key={idx} className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 3L2 12H5V20H10V14H14V20H19V12H22L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>,
                  // Consulting
                  <svg key={idx} className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.663 17H13.673M12 3V4M18.364 5.636L17.657 6.343M21 12H20M4 12H3M6.343 6.343L5.636 5.636M7.05 14.05C7.05 14.05 9 12 12 12C15 12 16.95 14.05 16.95 14.05" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M12 17V19C12 20.1046 11.1046 21 10 21H14C12.8954 21 12 20.1046 12 19V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>,
                ];
                
                return (
                  <div key={idx} className="group relative">
                    {/* Glow Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-${colors[idx]}/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    {/* Main Card */}
                    <div className="relative p-6 md:p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-primary/10 shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 overflow-hidden">
                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br from-${colors[idx]}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      
                      {/* Icon with Animation */}
                      <div className="relative mb-6">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${colors[idx]}/20 to-${colors[idx]}/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 text-${colors[idx]}`}>
                          {svgIcons[idx]}
                        </div>
                        {/* Pulse Ring */}
                        <div className={`absolute inset-0 bg-${colors[idx]} rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                      </div>

                      {/* Content */}
                      <div className="relative z-10">
                        <h3 className={`text-lg md:text-xl font-bold text-dark-blue mb-3 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                          {service.title}
                        </h3>
                        <p className={`text-sm md:text-base text-neutral-gray leading-relaxed mb-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                          {service.description}
                        </p>
                        
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {service.tags.map((tag, i) => (
                            <span 
                              key={i} 
                              className={`px-3 py-1.5 rounded-full bg-${colors[idx]}/10 text-${colors[idx]} text-xs font-semibold border border-${colors[idx]}/20 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Number Badge */}
                      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary font-english">
                        {String(idx + 1).padStart(2, '0')}
                      </div>

                      {/* Hover Arrow */}
                      <div className={`absolute bottom-6 ${lang === 'ar' ? 'left-6' : 'right-6'} opacity-0 group-hover:opacity-100 transform ${lang === 'ar' ? '-translate-x-4 group-hover:translate-x-0' : 'translate-x-4 group-hover:translate-x-0'} transition-all duration-500`}>
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-${colors[idx]} to-${colors[idx]}/70 flex items-center justify-center shadow-lg`}>
                          <svg className={`w-5 h-5 text-white ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 7: INITIATIVES - Futuristic Design */}
        <section
          ref={initiativesRef}
          id="initiatives"
          className="min-h-screen snap-start flex items-center justify-center px-4 md:px-8 lg:px-16 bg-gradient-to-br from-dark-blue via-primary/90 to-dark-blue relative overflow-hidden"
        >
          {/* Animated Tech Grid */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="tech-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <rect width="50" height="50" fill="none" stroke="white" strokeWidth="0.5" />
                  <circle cx="0" cy="0" r="1.5" fill="white" />
                  <circle cx="50" cy="0" r="1.5" fill="white" />
                  <circle cx="0" cy="50" r="1.5" fill="white" />
                  <circle cx="50" cy="50" r="1.5" fill="white" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#tech-grid)" />
            </svg>
          </div>

          {/* Floating Data Streams */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 bg-gradient-to-b from-transparent via-accent-teal to-transparent opacity-30"
              style={{
                left: `${5 + i * 8}%`,
                height: `${100 + Math.random() * 200}px`,
                animation: `float ${3 + Math.random() * 4}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}

          <div className="max-w-6xl mx-auto w-full relative z-10">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 px-6 py-3 mb-6 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
                <div className="relative">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-teal to-primary flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-accent-teal rounded-lg blur animate-pulse" />
                </div>
                <span className={`text-sm font-bold text-white ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'المستقبل يبدأ هنا' : 'The Future Starts Here'}
                </span>
              </div>
              
              <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.initiatives.title}
              </h2>
              <p className={`text-lg md:text-xl text-white/80 max-w-3xl mx-auto ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.initiatives.subtitle}
              </p>
            </div>

            <div className="space-y-8">
              {t.initiatives.items.map((initiative, idx) => {
                const svgIcons = [
                  // AI Intelligence
                  <svg key={idx} className="w-14 h-14 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 3C12 3 16 7 16 12C16 17 12 21 12 21" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 3C12 3 8 7 8 12C8 17 12 21 12 21" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="3" fill="currentColor"/>
                  </svg>,
                  // Vision Dashboard
                  <svg key={idx} className="w-14 h-14 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <path d="M3 9H21" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 14H16M8 17H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="7" cy="7" r="1" fill="currentColor"/>
                    <circle cx="10" cy="7" r="1" fill="currentColor"/>
                  </svg>,
                  // Tech Camp
                  <svg key={idx} className="w-14 h-14 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="currentColor" opacity="0.2"/>
                  </svg>,
                ];
                
                return (
                  <div key={idx} className="group relative">
                    {/* Holographic Glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-teal/30 via-primary/30 to-accent-teal/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    
                    {/* Main Card */}
                    <div className="relative p-8 md:p-10 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-700 group-hover:scale-105 overflow-hidden">
                      {/* Animated Grid Overlay */}
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0" style={{
                          backgroundImage: 'linear-gradient(90deg, white 1px, transparent 1px), linear-gradient(0deg, white 1px, transparent 1px)',
                          backgroundSize: '20px 20px',
                        }} />
                      </div>

                      {/* Scan Line Effect */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-teal/10 to-transparent h-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" style={{
                        animation: 'scan 3s linear infinite',
                      }} />

                      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
                        {/* Icon with Futuristic Design */}
                        <div className="relative flex-shrink-0">
                          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-accent-teal via-primary to-accent-teal flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                            {svgIcons[idx]}
                          </div>
                          {/* Orbiting Rings */}
                          {[0, 120, 240].map((angle, i) => (
                            <div
                              key={i}
                              className="absolute top-1/2 left-1/2 w-32 h-32 border-2 border-accent-teal/30 rounded-full"
                              style={{
                                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                                animation: `orbit 8s linear infinite`,
                                animationDelay: `${i * 2.67}s`,
                              }}
                            />
                          ))}
                          {/* Pulse Effect */}
                          <div className="absolute inset-0 bg-accent-teal rounded-3xl blur-2xl opacity-50 animate-pulse" />
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-4">
                            <h3 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-white ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                              {initiative.title}
                            </h3>
                            <div className="flex-1 h-px bg-gradient-to-r from-white/40 to-transparent" />
                          </div>
                          <p className={`text-lg md:text-xl text-white/90 leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                            {initiative.description}
                          </p>

                          {/* Progress Indicator */}
                          <div className="mt-6 flex items-center gap-4">
                            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-accent-teal to-primary rounded-full transition-all duration-1000"
                                style={{ width: `${(idx + 1) * 30}%` }}
                              />
                            </div>
                            <span className="text-sm font-bold text-accent-teal font-english">{(idx + 1) * 30}%</span>
                          </div>
                        </div>

                        {/* Launch Button - Navigate to Contact */}
                        <button 
                          onClick={() => scrollToSection(9)}
                          className="group/btn px-6 py-3 rounded-xl bg-gradient-to-r from-accent-teal to-primary hover:from-primary hover:to-accent-teal text-white font-bold transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 flex items-center gap-2"
                        >
                          <span className={lang === 'ar' ? 'font-arabic' : 'font-english'}>{lang === 'ar' ? 'اشترك الآن' : 'Join Now'}</span>
                          <svg className={`w-5 h-5 transition-transform group-hover/btn:translate-x-1 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </button>
                      </div>

                      {/* Number Badge */}
                      <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <span className="text-xl font-bold text-white font-english">{String(idx + 1).padStart(2, '0')}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <style>{`
            @keyframes scan {
              0% { transform: translateY(-100%); }
              100% { transform: translateY(100%); }
            }
          `}</style>
        </section>

        {/* Section 8: NEWS */}
        <section
          ref={newsRef}
          id="news"
          className="min-h-screen snap-start flex items-center justify-center px-4 md:px-8 lg:px-16 py-20 bg-white relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #1D5FE4 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }} />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <span className={`text-sm font-semibold text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'أحدث الأخبار' : 'Latest News'}
                </span>
              </div>
              <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-dark-blue mb-3 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.news.title}
              </h2>
              <p className={`text-lg md:text-xl text-neutral-gray max-w-3xl mx-auto ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.news.subtitle}
              </p>
            </div>

            {/* News Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {t.news.items.map((news, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white rounded-3xl overflow-hidden border border-neutral-gray/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Image */}
                  <div className="relative h-56 bg-gradient-to-br from-primary/20 to-accent-teal/20 overflow-hidden">
                    <img
                      src={news.image.startsWith('/') ? news.image : `/${news.image}`}
                      alt={lang === 'ar' ? `صورة ${news.title}` : `${news.title} image`}
                      className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-primary border border-primary/20 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                        {news.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Date */}
                    <div className="flex items-center gap-2 text-sm text-neutral-gray mb-3">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-english" dir="ltr">{news.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className={`text-xl font-bold text-dark-blue mb-3 line-clamp-2 group-hover:text-primary transition-colors ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {news.title}
                    </h3>

                    {/* Excerpt */}
                    <p className={`text-neutral-gray text-sm line-clamp-3 mb-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {news.excerpt}
                    </p>

                    {/* Read More Button */}
                    <button 
                      onClick={() => openNewsModal(idx)}
                      className={`group/btn inline-flex items-center gap-2 text-primary hover:text-primary/80 font-bold text-sm transition-all ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                    >
                      <span>{lang === 'ar' ? 'اقرأ المزيد' : 'Read More'}</span>
                      <svg className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-3xl transition-all duration-500 pointer-events-none" />
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Section 9: QUOTE */}
        <section
          ref={quoteRef}
          id="quote"
          className="min-h-screen snap-start flex items-center justify-center px-4 md:px-8 lg:px-16 relative overflow-hidden"
        >
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-primary to-dark-blue" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0QzMyLjY4NiAxNCAzMCAxNi42ODYgMzAgMjBzMi42ODYgNiA2IDYgNi0yLjY4NiA2LTYtMi42ODYtNi02LTZ6TTYgMzRjLTMuMzE0IDAtNiAyLjY4Ni02IDZzMi42ODYgNiA2IDYgNi0yLjY4NiA2LTYtMi42ODYtNi02LTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            {/* Quote Icon */}
            <div className="mb-8">
              <svg className="w-16 h-16 mx-auto text-white/30" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            {/* Main Quote */}
            <blockquote className={`text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-12 leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
              {t.quote.main}
            </blockquote>

            {/* Supporting Text */}
            <div className="space-y-6 text-lg md:text-xl text-white/90 leading-relaxed">
              <p className={`backdrop-blur-sm bg-white/5 p-6 rounded-2xl border border-white/10 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.quote.text1}
              </p>
              
              <p className={`backdrop-blur-sm bg-white/5 p-6 rounded-2xl border border-white/10 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t.quote.text2}
              </p>

              {/* CTA Buttons - Multiple Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <button 
                  onClick={() => scrollToSection(9)}
                  className={`group text-lg md:text-xl font-bold text-white backdrop-blur-sm bg-primary/30 hover:bg-primary/40 px-8 py-5 rounded-2xl border-2 border-white/30 hover:border-white/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-xl ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  <span>{lang === 'ar' ? 'انضم لفريقنا' : 'Join Our Team'}</span>
                  <svg className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                
                <button 
                  onClick={() => openModal('partnership')}
                  className={`group text-lg md:text-xl font-bold text-white backdrop-blur-sm bg-accent-teal/30 hover:bg-accent-teal/40 px-8 py-5 rounded-2xl border-2 border-white/30 hover:border-white/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-xl ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  <span>{lang === 'ar' ? 'كن شريكًا' : 'Be a Partner'}</span>
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 10: CONTACT */}
        <section
          ref={contactRef}
          id="contact"
          className="min-h-screen snap-start snap-always flex items-center justify-center px-4 md:px-8 lg:px-16 bg-gradient-to-br from-light-blue/30 to-white relative pt-24"
        >
          <div className="max-w-6xl mx-auto w-full py-12">
            <h2 className={`text-2xl md:text-3xl font-bold text-dark-blue mb-3 text-center ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
              {t.contact.title}
            </h2>
            <p className={`text-base text-neutral-gray text-center mb-10 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
              {t.contact.subtitle}
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {/* CTA 1 */}
              <div className="group p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold text-dark-blue mb-3 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{t.contact.cta1Title}</h3>
                <p className={`text-neutral-gray mb-6 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{t.contact.cta1Text}</p>
                <button 
                  onClick={() => openModal('partnership')}
                  className={`w-full px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-all duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  {t.contact.cta1Button}
                </button>
              </div>

              {/* CTA 2 - Training Programs */}
              <div className="group p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-accent-teal/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent-teal/20 to-accent-teal/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-accent-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold text-dark-blue mb-3 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{t.contact.cta2Title}</h3>
                <p className={`text-neutral-gray mb-6 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{t.contact.cta2Text}</p>
                <button 
                  onClick={() => openModal('training')}
                  className={`w-full px-6 py-3 rounded-xl bg-accent-teal hover:bg-accent-teal/90 text-white font-bold transition-all duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  {t.contact.cta2Button}
                </button>
              </div>

              {/* CTA 3 - Contact */}
              <div className="group p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold text-dark-blue mb-3 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{t.contact.cta3Title}</h3>
                <p className={`text-neutral-gray mb-6 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>{t.contact.cta3Text}</p>
                <button 
                  onClick={() => openModal('contact')}
                  className={`w-full px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-all duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  {t.contact.cta3Button}
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* Section 11: STRATEGIC PARTNERS */}
        <section ref={partnersRef} id="partners" className="min-h-screen snap-start snap-always flex items-center justify-center py-20 bg-gradient-to-br from-light-blue/20 via-white to-light-blue/20 relative overflow-hidden z-10">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #1D5FE4 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }} />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className={`text-sm font-semibold text-primary ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'شركاؤنا' : 'Our Partners'}
                </span>
              </div>
              <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-dark-blue mb-3 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'الشراكات الاستراتيجية' : 'Strategic Partnerships'}
              </h2>
              <p className={`text-base md:text-lg text-neutral-gray max-w-3xl mx-auto ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'نفخر بشراكاتنا مع أبرز المؤسسات والشركات الرائدة' : 'We are proud of our partnerships with leading institutions and companies'}
              </p>
            </div>

            {/* Partners Scrolling Container */}
            <div className="relative overflow-hidden py-8">
              {/* Gradient Overlays */}
              <div className="absolute left-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-r from-light-blue/20 via-white/50 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-l from-light-blue/20 via-white/50 to-transparent z-10 pointer-events-none" />
              
              {/* Scrolling Track */}
              <div className="flex animate-scroll-rtl hover:pause-animation">
                {/* First Set */}
                {[
                  { logo: 'path885.png', name: 'SDAIA' },
                  { logo: 'Group-112.png', name: 'MCIT' },
                  { logo: 'مجلد-1.png', name: 'Aramco Digital' },
                  { logo: 'IBM_logo.png', name: 'IBM' },
                  { logo: 'Symbols.png', name: 'Humain' },
                  { logo: 'Group-113.png', name: 'STC' },
                ].map((partner, idx) => (
                  <div
                    key={`first-${idx}`}
                    className="flex-shrink-0 w-56 h-36 mx-6 flex items-center justify-center bg-white rounded-3xl border-2 border-neutral-gray/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 group cursor-pointer"
                  >
                    <img
                      src={getImagePath(partner.logo)}
                      alt={lang === 'ar' ? `شعار ${partner.name}` : `${partner.name} logo`}
                      className="max-w-[75%] max-h-[75%] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      width="200"
                      height="120"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        const originalSrc = target.src;
                        const baseUrl = window.location.origin;
                        const cleanLogo = partner.logo.startsWith('/') ? partner.logo.slice(1) : partner.logo;
                        
                        // Try alternative paths
                        const alternativePaths = [
                          `/${cleanLogo}`, // Root path
                          cleanLogo, // Relative path
                          `${baseUrl}/${cleanLogo}`, // Full URL
                          `${baseUrl}/public/${cleanLogo}`, // Public folder
                        ];
                        
                        let currentIndex = alternativePaths.indexOf(originalSrc.replace(baseUrl, '')) + 1;
                        
                        if (currentIndex < alternativePaths.length) {
                          target.src = alternativePaths[currentIndex];
                        } else {
                          // All paths failed, show fallback
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent && !parent.querySelector('.fallback-text')) {
                            const fallback = document.createElement('div');
                            fallback.className = 'fallback-text text-primary font-bold text-sm text-center';
                            fallback.textContent = partner.name;
                            parent.appendChild(fallback);
                          }
                        }
                      }}
                    />
                  </div>
                ))}
                {/* Duplicate Set for Seamless Loop */}
                {[
                  { logo: 'path885.png', name: 'SDAIA' },
                  { logo: 'Group-112.png', name: 'MCIT' },
                  { logo: 'مجلد-1.png', name: 'Aramco Digital' },
                  { logo: 'IBM_logo.png', name: 'IBM' },
                  { logo: 'Symbols.png', name: 'Humain' },
                  { logo: 'Group-113.png', name: 'STC' },
                ].map((partner, idx) => (
                  <div
                    key={`second-${idx}`}
                    className="flex-shrink-0 w-56 h-36 mx-6 flex items-center justify-center bg-white rounded-3xl border-2 border-neutral-gray/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 group cursor-pointer"
                  >
                    <img
                      src={getImagePath(partner.logo)}
                      alt={lang === 'ar' ? `شعار ${partner.name}` : `${partner.name} logo`}
                      className="max-w-[75%] max-h-[75%] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      width="200"
                      height="120"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        const originalSrc = target.src;
                        const baseUrl = window.location.origin;
                        const cleanLogo = partner.logo.startsWith('/') ? partner.logo.slice(1) : partner.logo;
                        
                        // Try alternative paths
                        const alternativePaths = [
                          `/${cleanLogo}`, // Root path
                          cleanLogo, // Relative path
                          `${baseUrl}/${cleanLogo}`, // Full URL
                          `${baseUrl}/public/${cleanLogo}`, // Public folder
                        ];
                        
                        let currentIndex = alternativePaths.indexOf(originalSrc.replace(baseUrl, '')) + 1;
                        
                        if (currentIndex < alternativePaths.length) {
                          target.src = alternativePaths[currentIndex];
                        } else {
                          // All paths failed, show fallback
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent && !parent.querySelector('.fallback-text')) {
                            const fallback = document.createElement('div');
                            fallback.className = 'fallback-text text-primary font-bold text-sm text-center';
                            fallback.textContent = partner.name;
                            parent.appendChild(fallback);
                          }
                        }
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Partner Count Badge */}
            <div className="text-center mt-12">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border-2 border-primary/20 shadow-lg">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center">
                  <span className="text-white font-bold text-lg font-english">6+</span>
                </div>
                <span className={`text-lg font-bold text-dark-blue ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'شريك استراتيجي' : 'Strategic Partners'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 12: PRESENTATION - Professional Presentation Slides */}
        <section ref={presentationRef} id="presentation" className="min-h-screen snap-start flex items-center justify-center py-16 md:py-20 bg-gradient-to-br from-dark-blue via-primary/95 to-dark-blue relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(${lang === 'ar' ? '90deg' : '-90deg'}, transparent 98%, #1BBF9B 98%), linear-gradient(0deg, transparent 98%, #1BBF9B 98%)`,
              backgroundSize: '80px 80px',
            }} />
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-1.5 h-1.5 ${i % 3 === 0 ? 'bg-primary' : i % 3 === 1 ? 'bg-accent-teal' : 'bg-white'} rounded-full opacity-40`}
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animation: `float ${6 + Math.random() * 6}s infinite ease-in-out`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            ))}
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10 w-full">
            {/* Header */}
            <div className="text-center mb-10 md:mb-12">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 mb-6 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-xl">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-teal to-primary flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <span className={`text-base md:text-lg font-bold text-white ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'عرض تقديمي شامل' : 'Comprehensive Presentation'}
                </span>
              </div>
              <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'جمعية بُنية للذكاء الاصطناعي والبيانات' : 'Bunya Association for AI and Data'}
              </h2>
              <p className={`text-lg md:text-xl text-white/80 max-w-3xl mx-auto ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'نظرة شاملة على رؤيتنا ورسالتنا وإنجازاتنا' : 'A comprehensive overview of our vision, mission, and achievements'}
              </p>
            </div>

            {/* Presentation Link */}
            <div className="relative bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden p-12 md:p-16 text-center">
              <div className="max-w-2xl mx-auto">
                <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center shadow-2xl">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className={`text-2xl md:text-3xl font-bold text-dark-blue mb-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'عرض تقديمي تفاعلي' : 'Interactive Presentation'}
                </h3>
                <p className={`text-lg text-neutral-gray mb-8 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {lang === 'ar' ? 'شاهد عرضنا التقديمي الشامل الذي يتضمن جميع المعلومات والتفاصيل' : 'View our comprehensive presentation with all information and details'}
                </p>
                <a
                  href="/presentation.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-accent-teal text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  <span>{lang === 'ar' ? 'افتح العرض التقديمي' : 'Open Presentation'}</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Section - Prevent snap jumping */}
        <section className="snap-start relative z-20">
          <Footer 
            lang={lang} 
            scrollToSection={scrollToSection}
            onPrivacyClick={() => setIsPrivacyOpen(true)}
            onTermsClick={() => setIsTermsOpen(true)}
            newsletterEmail={newsletterEmail}
            onNewsletterChange={setNewsletterEmail}
            onNewsletterSubmit={handleNewsletterSubmit}
          />
        </section>
      </main>

      {/* Modal for Forms */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
        >
          <div 
            className={`relative w-full max-w-2xl mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-up ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
            onClick={(e) => e.stopPropagation()}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 left-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-neutral-gray/10 hover:bg-neutral-gray/20 transition-colors duration-200"
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            >
              <svg className="w-6 h-6 text-neutral-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header with gradient */}
            <div className="bg-gradient-to-r from-primary to-primary/80 text-white px-8 py-6">
              <h3 className="text-2xl md:text-3xl font-bold">
                {modalType === 'contact' && (lang === 'ar' ? 'تواصل معنا' : 'Contact Us')}
                {modalType === 'training' && (lang === 'ar' ? 'التسجيل في البرامج التدريبية' : 'Training Programs Registration')}
                {modalType === 'partnership' && (lang === 'ar' ? 'طلب شراكة' : 'Partnership Request')}
              </h3>
              <p className="text-white/90 mt-2">
                {modalType === 'contact' && (lang === 'ar' ? 'يسعدنا التواصل معك، يرجى ملء النموذج' : 'We are happy to hear from you, please fill the form')}
                {modalType === 'training' && (lang === 'ar' ? 'سجل الآن في برامجنا التدريبية المتميزة' : 'Register now for our distinguished training programs')}
                {modalType === 'partnership' && (lang === 'ar' ? 'نرحب بشراكاتكم وتعاونكم معنا' : 'We welcome your partnerships and collaborations')}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-5 max-h-[60vh] overflow-y-auto" noValidate>
              {/* Name */}
              <div>
                <label htmlFor="form-name" className="block text-sm font-semibold text-dark-blue mb-2">
                  {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'} <span className="text-red-500" aria-label="required">*</span>
                </label>
                <input
                  id="form-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  minLength={2}
                  maxLength={100}
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-gray/20 focus:border-primary focus:outline-none transition-colors duration-200"
                  placeholder={lang === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                  aria-required="true"
                  aria-describedby="name-error"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="form-email" className="block text-sm font-semibold text-dark-blue mb-2">
                  {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'} <span className="text-red-500" aria-label="required">*</span>
                </label>
                <input
                  id="form-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-gray/20 focus:border-primary focus:outline-none transition-colors duration-200"
                  placeholder={lang === 'ar' ? 'example@email.com' : 'example@email.com'}
                  aria-required="true"
                  aria-describedby="email-error"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="form-phone" className="block text-sm font-semibold text-dark-blue mb-2">
                  {lang === 'ar' ? 'رقم الجوال' : 'Phone Number'} <span className="text-red-500" aria-label="required">*</span>
                </label>
                <input
                  id="form-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  autoComplete="tel"
                  pattern="[0-9\s\-\+\(\)]+"
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-gray/20 focus:border-primary focus:outline-none transition-colors duration-200"
                  placeholder={lang === 'ar' ? '05xxxxxxxx' : '05xxxxxxxx'}
                  aria-required="true"
                  aria-describedby="phone-error"
                />
              </div>

              {/* Organization (for partnership) */}
              {modalType === 'partnership' && (
                <div>
                  <label className="block text-sm font-semibold text-dark-blue mb-2">
                    {lang === 'ar' ? 'اسم المؤسسة/الجهة' : 'Organization Name'}
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-neutral-gray/20 focus:border-primary focus:outline-none transition-colors duration-200"
                    placeholder={lang === 'ar' ? 'اسم المؤسسة' : 'Organization name'}
                  />
                </div>
              )}

              {/* Program Selection (for training) */}
              {modalType === 'training' && (
                <div>
                  <label className="block text-sm font-semibold text-dark-blue mb-2">
                    {lang === 'ar' ? 'البرنامج المراد التسجيل به' : 'Program to Register'} <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-neutral-gray/20 focus:border-primary focus:outline-none transition-colors duration-200"
                  >
                    <option value="">{lang === 'ar' ? 'اختر البرنامج' : 'Select Program'}</option>
                    <option value="ai-fundamentals">{lang === 'ar' ? 'أساسيات الذكاء الاصطناعي' : 'AI Fundamentals'}</option>
                    <option value="data-analysis">{lang === 'ar' ? 'تحليل البيانات' : 'Data Analysis'}</option>
                    <option value="machine-learning">{lang === 'ar' ? 'تعلم الآلة' : 'Machine Learning'}</option>
                    <option value="ai-ethics">{lang === 'ar' ? 'أخلاقيات الذكاء الاصطناعي' : 'AI Ethics'}</option>
                  </select>
                </div>
              )}

              {/* Message */}
              <div>
                <label htmlFor="form-message" className="block text-sm font-semibold text-dark-blue mb-2">
                  {lang === 'ar' ? 'الرسالة' : 'Message'}
                </label>
                <textarea
                  id="form-message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={1000}
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-gray/20 focus:border-primary focus:outline-none transition-colors duration-200 resize-none"
                  placeholder={lang === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                  aria-describedby="message-help"
                />
                <p id="message-help" className="text-xs text-neutral-gray mt-1">
                  {lang === 'ar' ? `عدد الأحرف: ${formData.message.length}/1000` : `Character count: ${formData.message.length}/1000`}
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  {lang === 'ar' ? 'إرسال' : 'Submit'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-4 rounded-xl bg-neutral-gray/10 hover:bg-neutral-gray/20 text-neutral-gray font-bold transition-all duration-300"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* News Modal */}
      {isNewsModalOpen && selectedNews !== null && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-md animate-fade-in p-4"
          onClick={closeNewsModal}
        >
          <div 
            className={`relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-up ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
            onClick={(e) => e.stopPropagation()}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
          >
            {/* Close Button */}
            <button
              onClick={closeNewsModal}
              className="absolute top-6 left-6 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-200 group"
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            >
              <svg className="w-6 h-6 text-neutral-gray group-hover:text-dark-blue transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header Image */}
            <div className="relative h-64 bg-gradient-to-br from-primary/10 to-accent-teal/10 overflow-hidden">
              <img
                src={t.news.items[selectedNews].image.startsWith('/') ? t.news.items[selectedNews].image : `/${t.news.items[selectedNews].image}`}
                alt={lang === 'ar' ? `صورة ${t.news.items[selectedNews].title}` : `${t.news.items[selectedNews].title} image`}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
                className="w-full h-full object-contain p-12"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              
              {/* Category Badge */}
              <div className="absolute top-6 right-6">
                <span className="px-4 py-2 rounded-full bg-white shadow-lg text-sm font-bold text-primary border-2 border-primary/20">
                  {t.news.items[selectedNews].category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12 overflow-y-auto max-h-[calc(90vh-16rem)]">
              {/* Date */}
              <div className="flex items-center gap-2 text-sm text-neutral-gray mb-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-english" dir="ltr">{t.news.items[selectedNews].date}</span>
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl font-bold text-dark-blue mb-6 leading-tight">
                {t.news.items[selectedNews].title}
              </h2>

              {/* Content */}
              <div className="prose prose-lg max-w-none">
                {t.news.items[selectedNews].content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="text-lg text-neutral-gray leading-relaxed mb-6">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Share & Actions */}
              <div className="mt-10 pt-8 border-t border-neutral-gray/20">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-dark-blue">
                      {lang === 'ar' ? 'شارك الخبر:' : 'Share:'}
                    </span>
                    <div className="flex gap-2">
                      {/* Twitter */}
                      <button className="w-10 h-10 rounded-full bg-neutral-gray/10 hover:bg-primary/10 flex items-center justify-center transition-colors group">
                        <svg className="w-5 h-5 text-neutral-gray group-hover:text-primary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                      </button>
                      {/* LinkedIn */}
                      <button className="w-10 h-10 rounded-full bg-neutral-gray/10 hover:bg-primary/10 flex items-center justify-center transition-colors group">
                        <svg className="w-5 h-5 text-neutral-gray group-hover:text-primary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </button>
                      {/* WhatsApp */}
                      <button className="w-10 h-10 rounded-full bg-neutral-gray/10 hover:bg-accent-teal/10 flex items-center justify-center transition-colors group">
                        <svg className="w-5 h-5 text-neutral-gray group-hover:text-accent-teal transition-colors" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={closeNewsModal}
                    className="px-6 py-3 rounded-xl bg-neutral-gray/10 hover:bg-neutral-gray/20 text-dark-blue font-bold transition-all duration-300"
                  >
                    {lang === 'ar' ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {isPrivacyOpen && (
        <PrivacyPolicy lang={lang} onClose={() => setIsPrivacyOpen(false)} />
      )}

      {/* Terms & Conditions Modal */}
      {isTermsOpen && (
        <TermsConditions lang={lang} onClose={() => setIsTermsOpen(false)} />
      )}
    </div>
  );
};

export default BuniahScrollPage;
