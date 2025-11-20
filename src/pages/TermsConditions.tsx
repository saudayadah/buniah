import { useEffect } from 'react';

interface TermsConditionsProps {
  lang: 'ar' | 'en';
  onClose: () => void;
}

const TermsConditions = ({ lang, onClose }: TermsConditionsProps) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const content = {
    ar: {
      title: 'الشروط والأحكام',
      lastUpdated: 'آخر تحديث: نوفمبر 2025',
      sections: [
        {
          title: '1. قبول الشروط',
          content: 'باستخدامك لموقع جمعية بُنية، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام الموقع.'
        },
        {
          title: '2. استخدام الموقع',
          content: 'يُمنح لك حق وصول محدود وغير حصري لاستخدام هذا الموقع للأغراض الشخصية وغير التجارية فقط. لا يجوز لك نسخ أو تعديل أو توزيع أي محتوى من الموقع دون إذن كتابي مسبق.'
        },
        {
          title: '3. الملكية الفكرية',
          content: 'جميع المحتويات الموجودة على الموقع، بما في ذلك النصوص والصور والشعارات والتصميمات، هي ملك لجمعية بُنية ومحمية بموجب قوانين حقوق النشر والملكية الفكرية.'
        },
        {
          title: '4. البرامج والخدمات',
          content: 'تخضع المشاركة في برامجنا وخدماتنا لشروط وأحكام إضافية قد يتم توفيرها عند التسجيل. نحتفظ بالحق في تعديل أو إيقاف أي برنامج أو خدمة في أي وقت.'
        },
        {
          title: '5. مسؤولية المستخدم',
          content: 'أنت مسؤول عن أي محتوى ترسله أو تنشره عبر الموقع. يجب أن يكون المحتوى قانونيًا ومحترمًا ولا ينتهك حقوق الآخرين.'
        },
        {
          title: '6. إخلاء المسؤولية',
          content: 'يتم توفير الموقع "كما هو" دون أي ضمانات. لا نضمن دقة أو اكتمال المعلومات المقدمة ولا نتحمل المسؤولية عن أي أخطاء أو سهو.'
        },
        {
          title: '7. حدود المسؤولية',
          content: 'لن نكون مسؤولين عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية تنشأ عن استخدامك للموقع.'
        },
        {
          title: '8. الروابط الخارجية',
          content: 'قد يحتوي الموقع على روابط لمواقع خارجية. نحن لسنا مسؤولين عن محتوى أو سياسات الخصوصية لهذه المواقع.'
        },
        {
          title: '9. التعديلات',
          content: 'نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. ستدخل التعديلات حيز التنفيذ فور نشرها على الموقع.'
        },
        {
          title: '10. القانون المطبق',
          content: 'تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية ويتم تفسيرها وفقًا لها.'
        },
        {
          title: '11. التواصل',
          content: 'للأسئلة أو الاستفسارات حول هذه الشروط، يرجى التواصل معنا عبر: info@buniah.org.sa'
        }
      ]
    },
    en: {
      title: 'Terms & Conditions',
      lastUpdated: 'Last Updated: November 2025',
      sections: [
        {
          title: '1. Acceptance of Terms',
          content: 'By using the Bunya Association website, you agree to comply with these Terms and Conditions. If you do not agree to any of these terms, please do not use the site.'
        },
        {
          title: '2. Use of Website',
          content: 'You are granted limited, non-exclusive access to use this website for personal and non-commercial purposes only. You may not copy, modify, or distribute any content from the site without prior written permission.'
        },
        {
          title: '3. Intellectual Property',
          content: 'All content on the site, including text, images, logos, and designs, is owned by Bunya Association and protected under copyright and intellectual property laws.'
        },
        {
          title: '4. Programs and Services',
          content: 'Participation in our programs and services is subject to additional terms and conditions that may be provided upon registration. We reserve the right to modify or discontinue any program or service at any time.'
        },
        {
          title: '5. User Responsibility',
          content: 'You are responsible for any content you submit or post through the site. Content must be lawful, respectful, and not infringe on the rights of others.'
        },
        {
          title: '6. Disclaimer',
          content: 'The site is provided "as is" without any warranties. We do not guarantee the accuracy or completeness of the information provided and are not responsible for any errors or omissions.'
        },
        {
          title: '7. Limitation of Liability',
          content: 'We shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of the site.'
        },
        {
          title: '8. External Links',
          content: 'The site may contain links to external websites. We are not responsible for the content or privacy policies of these sites.'
        },
        {
          title: '9. Modifications',
          content: 'We reserve the right to modify these Terms and Conditions at any time. Modifications will take effect immediately upon posting on the site.'
        },
        {
          title: '10. Governing Law',
          content: 'These Terms and Conditions are governed by and construed in accordance with the laws of the Kingdom of Saudi Arabia.'
        },
        {
          title: '11. Contact',
          content: 'For questions or inquiries about these terms, please contact us at: info@buniah.org.sa'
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
        <div className="bg-gradient-to-r from-dark-blue to-primary text-white px-6 md:px-8 py-6 relative">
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

export default TermsConditions;


