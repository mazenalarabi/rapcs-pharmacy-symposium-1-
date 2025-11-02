import React from 'react';
import { useTranslation } from 'react-i18next';
import { SiteContent } from '../types';

interface FooterProps {
    content: SiteContent;
}

const Footer: React.FC<FooterProps> = ({ content }) => {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language as 'en' | 'ar';

  // Defensive access to contact info to prevent crashes
  const email = content.contactInfo?.email?.[currentLang] || '';
  const phone = content.contactInfo?.phone?.[currentLang] || '';

  return (
    <footer className="bg-slate-800 text-gray-400 py-10">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
            <p className="text-lg font-semibold text-gray-200">{t('organizedBy')}</p>
            <p>{content.organizedBy[currentLang]}</p>
        </div>
        
        <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">{t('contactUs')}</h3>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">
                {email && (
                    <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-teal-400 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        <span>{email}</span>
                    </a>
                )}
                {phone && (
                    <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-teal-400 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        <span>{phone}</span>
                    </a>
                )}
            </div>
        </div>

        <div className="border-t border-slate-700 pt-6 mt-6 text-sm">
          <p>&copy; {new Date().getFullYear()} {content.symposiumName[currentLang]}. {t('allRightsReserved')}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;