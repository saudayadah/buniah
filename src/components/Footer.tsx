import { content } from '../content';

interface FooterProps {
  lang: 'ar' | 'en';
  scrollToSection: (index: number) => void;
  onPrivacyClick?: () => void;
  onTermsClick?: () => void;
  newsletterEmail?: string;
  onNewsletterChange?: (email: string) => void;
  onNewsletterSubmit?: (e: React.FormEvent) => void;
}

const Footer = ({ 
  lang, 
  scrollToSection, 
  onPrivacyClick, 
  onTermsClick,
  newsletterEmail = '',
  onNewsletterChange,
  onNewsletterSubmit
}: FooterProps) => {
  const t = content[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-20 bg-gradient-to-br from-dark-blue via-primary to-dark-blue text-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* About Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <img
                  src="/cropped-Layer-2.png"
                  alt="Bunya Logo"
                  className="h-16 w-auto brightness-0 invert"
                />
              </div>
              <h3 className={`text-xl font-bold ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'جمعية بُنية' : 'Bunya Association'}
              </h3>
              <p className={`text-white/80 leading-relaxed text-sm ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' 
                  ? 'جمعية أهلية غير ربحية مرخصة تعنى بنشر ثقافة الذكاء الاصطناعي والبيانات لتحقيق رؤية السعودية 2030'
                  : 'A licensed non-profit organization focused on spreading AI and data culture to achieve Saudi Vision 2030'}
              </p>
              
              {/* Social Media */}
              <div className="flex gap-3">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="https://wa.me/966553994101" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className={`text-lg font-bold ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
              </h4>
              <ul className="space-y-3">
                {t.nav.links.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className={`text-white/80 hover:text-white transition-colors duration-200 text-sm ${lang === 'ar' ? 'font-arabic' : 'font-english'} hover:translate-x-1 inline-block`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className={`text-lg font-bold ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
              </h4>
              <ul className="space-y-3">
                {t.services.items.slice(0, 4).map((service, idx) => (
                  <li key={idx}>
                    <span className={`text-white/80 text-sm ${lang === 'ar' ? 'font-arabic' : 'font-english'} block`}>
                      {service.title.length > 40 ? service.title.substring(0, 40) + '...' : service.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className={`text-lg font-bold ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent-teal flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className={`text-white/80 text-sm ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia'}
                    </p>
                    <p className={`text-white/60 text-xs ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {lang === 'ar' ? 'الرياض - اشبيلية' : 'Riyadh - Ishbiliyah'}
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-accent-teal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@buniah.org.sa" className="text-white/80 hover:text-white text-sm font-english transition-colors">
                    info@buniah.org.sa
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-accent-teal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+966553994101" className="text-white/80 hover:text-white text-sm font-english transition-colors" dir="ltr">
                    +966 553 994 101
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="border-t border-white/10 pt-12 mb-12">
            <div className="max-w-2xl mx-auto text-center">
              <h4 className={`text-2xl font-bold mb-4 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' ? 'اشترك في نشرتنا البريدية' : 'Subscribe to Our Newsletter'}
              </h4>
              <p className={`text-white/80 mb-6 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' 
                  ? 'احصل على آخر الأخبار والتحديثات حول برامجنا ومبادراتنا'
                  : 'Get the latest news and updates about our programs and initiatives'}
              </p>
              <form 
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                onSubmit={onNewsletterSubmit}
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => onNewsletterChange?.(e.target.value)}
                  placeholder={lang === 'ar' ? 'بريدك الإلكتروني' : 'Your Email'}
                  required
                  className={`flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent-teal ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                />
                <button
                  type="submit"
                  className={`px-6 py-3 rounded-lg bg-accent-teal hover:bg-accent-teal/90 text-white font-bold transition-all duration-300 hover:scale-105 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  {lang === 'ar' ? 'اشترك' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className={`text-white/60 text-sm ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {lang === 'ar' 
                  ? `© ${currentYear} جمعية بُنية للذكاء الاصطناعي والبيانات. جميع الحقوق محفوظة`
                  : `© ${currentYear} Bunya Association for AI and Data. All Rights Reserved`}
              </p>
              <div className="flex gap-6">
                <button 
                  onClick={onPrivacyClick}
                  className={`text-white/60 hover:text-white text-sm transition-colors ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </button>
                <button 
                  onClick={onTermsClick}
                  className={`text-white/60 hover:text-white text-sm transition-colors ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
                >
                  {lang === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

