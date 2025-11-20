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
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-primary/10'
          : 'bg-white/80 backdrop-blur-md'
      }`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <div
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => scrollToSection(0)}
          >
            <div className="relative">
              <img
                src="/cropped-Layer-2.png"
                alt="جمعية بُنية"
                className="h-12 md:h-14 lg:h-16 w-auto transition-all duration-300 group-hover:scale-105 drop-shadow-md"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-lg md:text-xl lg:text-2xl font-bold text-dark-blue group-hover:text-primary transition-colors duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'جمعية بُنية' : 'Bunya Association'}
              </h1>
              <p className={`text-xs md:text-sm text-neutral-gray ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'للذكاء الاصطناعي والبيانات' : 'For AI and Data'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {t.nav.links.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  scrollToSection(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`relative px-3 py-2 font-semibold text-sm xl:text-base transition-all duration-300 group ${lang === 'ar' ? 'font-arabic' : 'font-english'} ${
                  activeSection === link.id
                    ? 'text-primary'
                    : 'text-neutral-gray hover:text-primary'
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                    activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary font-bold text-sm transition-all duration-300 border border-primary/20 hover:border-primary/40"
            >
              {lang === 'ar' ? 'EN' : 'ع'}
            </button>

            {/* CTA Button - Desktop */}
            <button
              onClick={() => scrollToSection(8)}
              className={`hidden md:flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm xl:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
            >
              <span>{t.nav.cta}</span>
              <svg className={`w-4 h-4 ${lang === 'ar' ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-gray hover:text-primary transition-colors rounded-lg hover:bg-primary/5"
              aria-label="Toggle menu"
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
          <div className="lg:hidden border-t border-primary/10 bg-white/95 backdrop-blur-xl animate-fade-in">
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

