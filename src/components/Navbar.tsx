import { useState, useEffect } from 'react';
import { content } from '../content';

interface NavbarProps {
  activeSection: number;
  scrollToSection: (index: number) => void;
  lang: 'ar' | 'en';
  toggleLang: () => void;
}

const Navbar = ({ activeSection, scrollToSection, lang, toggleLang }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = content[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-xl shadow-lg border-b border-primary/20'
          : 'bg-white/95 backdrop-blur-lg border-b border-primary/5'
      }`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      role="navigation"
      aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation'}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18 lg:h-20">
          {/* Logo - Professional & Compact */}
          <a
            href="#hero"
            className="flex items-center gap-2 md:gap-2.5 group cursor-pointer relative"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(0);
            }}
            aria-label={lang === 'ar' ? 'الرجوع إلى الصفحة الرئيسية' : 'Go to homepage'}
          >
            {/* Logo Container with Background */}
            <div className="relative">
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-accent-teal/15 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              
              {/* Logo Image with Professional Styling */}
              <div className="relative bg-white/95 backdrop-blur-sm rounded-lg p-1.5 md:p-2 border border-primary/15 group-hover:border-primary/30 transition-all duration-300 shadow-sm group-hover:shadow-md group-hover:scale-105">
                <img
                  src="/cropped-Layer-2.png"
                  alt={lang === 'ar' ? 'شعار جمعية بُنية للذكاء الاصطناعي والبيانات' : 'Bunya Association for AI and Data Logo'}
                  className="h-8 md:h-10 lg:h-11 w-auto transition-all duration-300 group-hover:scale-110"
                  loading="eager"
                  width="44"
                  height="44"
                />
              </div>
            </div>
            
            {/* Text Content - Compact & Professional */}
            <div className="hidden sm:block">
              <h1 className={`text-sm md:text-base lg:text-lg font-bold text-dark-blue group-hover:text-primary transition-colors duration-300 leading-tight ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'جمعية بُنية' : 'Bunya Association'}
              </h1>
              <p className={`text-[10px] md:text-xs text-neutral-gray font-medium ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'للذكاء الاصطناعي والبيانات' : 'For AI and Data'}
              </p>
            </div>
          </a>

          {/* Desktop Navigation - Professional & Compact */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {t.nav.links.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  scrollToSection(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`relative px-3 py-2 font-medium text-xs xl:text-sm transition-all duration-300 group rounded-md ${lang === 'ar' ? 'font-arabic' : 'font-english'} ${
                  activeSection === link.id
                    ? 'text-primary bg-primary/5'
                    : 'text-neutral-gray hover:text-primary hover:bg-primary/5'
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {/* Active Indicator */}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-primary to-accent-teal rounded-full" />
                )}
                {/* Hover Indicator */}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-accent-teal rounded-full transition-all duration-300 ${
                    activeSection === link.id ? 'w-6' : 'group-hover:w-6'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Actions - Professional & Compact */}
          <div className="flex items-center gap-2">
            {/* Language Toggle - Compact */}
            <button
              onClick={toggleLang}
              className="relative px-3 py-1.5 rounded-md bg-gradient-to-br from-primary/10 to-accent-teal/10 hover:from-primary/20 hover:to-accent-teal/20 text-primary font-semibold text-xs transition-all duration-300 border border-primary/20 hover:border-primary/40 hover:scale-105 shadow-sm hover:shadow-md group overflow-hidden"
              aria-label={lang === 'ar' ? 'تغيير اللغة إلى الإنجليزية' : 'Change language to Arabic'}
            >
              <span className="relative z-10">{lang === 'ar' ? 'EN' : 'ع'}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </button>

            {/* CTA Button - Desktop Compact */}
            <button
              onClick={() => scrollToSection(8)}
              className={`hidden md:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-semibold text-xs xl:text-sm transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 group relative overflow-hidden ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <span className="relative z-10">{t.nav.cta}</span>
              <svg className={`relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-gray hover:text-primary transition-colors rounded-lg hover:bg-primary/5"
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div 
            id="mobile-menu"
            className="lg:hidden border-t border-primary/10 bg-white/95 backdrop-blur-xl animate-fade-in"
            role="menu"
            aria-label={lang === 'ar' ? 'القائمة الجانبية' : 'Mobile menu'}
          >
            <div className="flex flex-col py-4 gap-1">
              {t.nav.links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    scrollToSection(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`${lang === 'ar' ? 'text-right' : 'text-left'} px-6 py-3 font-semibold transition-all duration-200 ${lang === 'ar' ? 'font-arabic' : 'font-english'} ${
                    activeSection === link.id
                      ? 'text-primary bg-primary/5'
                      : 'text-neutral-gray hover:text-primary hover:bg-primary/5'
                  }`}
                  role="menuitem"
                  aria-current={activeSection === link.id ? 'page' : undefined}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  scrollToSection(8);
                  setMobileMenuOpen(false);
                }}
                className={`mt-2 mx-6 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-center transition-all duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
              >
                {t.nav.cta}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

