import { useEffect } from 'react';

interface PrivacyPolicyProps {
  lang: 'ar' | 'en';
  onClose: () => void;
}

const PrivacyPolicy = ({ lang, onClose }: PrivacyPolicyProps) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const content = {
    ar: {
      title: 'سياسة الخصوصية',
      lastUpdated: 'آخر تحديث: نوفمبر 2025',
      sections: [
        {
          title: '1. المقدمة',
          content: 'نحن في جمعية بُنية للذكاء الاصطناعي والبيانات نلتزم بحماية خصوصيتك. توضح هذه السياسة كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك الشخصية.'
        },
        {
          title: '2. المعلومات التي نجمعها',
          content: 'نقوم بجمع المعلومات التي تقدمها لنا مباشرة مثل: الاسم، البريد الإلكتروني، رقم الجوال، المؤسسة، والرسائل التي ترسلها عبر نماذج التواصل.'
        },
        {
          title: '3. كيفية استخدام المعلومات',
          content: 'نستخدم معلوماتك للرد على استفساراتك، إرسال النشرات البريدية، تحسين خدماتنا، والتواصل معك بشأن البرامج والمبادرات.'
        },
        {
          title: '4. حماية المعلومات',
          content: 'نتخذ تدابير أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو الاستخدام أو الإفصاح.'
        },
        {
          title: '5. مشاركة المعلومات',
          content: 'لا نشارك معلوماتك الشخصية مع أطراف ثالثة إلا بموافقتك أو عندما يكون ذلك مطلوبًا قانونيًا.'
        },
        {
          title: '6. ملفات تعريف الارتباط (Cookies)',
          content: 'نستخدم ملفات تعريف الارتباط لتحسين تجربة المستخدم وتحليل استخدام الموقع.'
        },
        {
          title: '7. حقوقك',
          content: 'لك الحق في الوصول إلى معلوماتك الشخصية وتصحيحها أو حذفها. للقيام بذلك، يرجى التواصل معنا عبر info@buniah.org.sa'
        },
        {
          title: '8. التعديلات على السياسة',
          content: 'قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سيتم نشر أي تغييرات على هذه الصفحة.'
        },
        {
          title: '9. التواصل معنا',
          content: 'للأسئلة أو الاستفسارات حول سياسة الخصوصية، يرجى التواصل معنا عبر: info@buniah.org.sa'
        }
      ]
    },
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last Updated: November 2025',
      sections: [
        {
          title: '1. Introduction',
          content: 'At Bunya Association for AI and Data, we are committed to protecting your privacy. This policy explains how we collect, use, and protect your personal information.'
        },
        {
          title: '2. Information We Collect',
          content: 'We collect information you provide directly such as: name, email, phone number, organization, and messages sent through contact forms.'
        },
        {
          title: '3. How We Use Information',
          content: 'We use your information to respond to inquiries, send newsletters, improve our services, and communicate with you about programs and initiatives.'
        },
        {
          title: '4. Information Protection',
          content: 'We take appropriate security measures to protect your personal information from unauthorized access, use, or disclosure.'
        },
        {
          title: '5. Information Sharing',
          content: 'We do not share your personal information with third parties except with your consent or when legally required.'
        },
        {
          title: '6. Cookies',
          content: 'We use cookies to improve user experience and analyze website usage.'
        },
        {
          title: '7. Your Rights',
          content: 'You have the right to access, correct, or delete your personal information. To do so, please contact us at info@buniah.org.sa'
        },
        {
          title: '8. Policy Updates',
          content: 'We may update this privacy policy from time to time. Any changes will be posted on this page.'
        },
        {
          title: '9. Contact Us',
          content: 'For questions or inquiries about this privacy policy, please contact us at: info@buniah.org.sa'
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-dark-blue text-white px-6 md:px-8 py-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 end-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all duration-300 group"
            aria-label="Close"
          >
            <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className={`text-2xl md:text-3xl font-bold mb-2 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
            {t.title}
          </h2>
          <p className={`text-sm text-white/80 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
            {t.lastUpdated}
          </p>
        </div>

        {/* Content */}
        <div className="px-6 md:px-8 py-6 max-h-[60vh] overflow-y-auto">
          <div className="space-y-6">
            {t.sections.map((section, idx) => (
              <div key={idx} className="pb-4 border-b border-neutral-gray/10 last:border-0">
                <h3 className={`text-lg font-bold text-dark-blue mb-2 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {section.title}
                </h3>
                <p className={`text-sm text-neutral-gray leading-relaxed ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-light-blue/20 px-6 md:px-8 py-4 flex justify-end">
          <button
            onClick={onClose}
            className={`px-6 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold transition-all duration-300 ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
          >
            {lang === 'ar' ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;


