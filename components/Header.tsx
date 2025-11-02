import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ConferenceLogo from './ConferenceLogo';
import LoginModal from './LoginModal';

interface HeaderProps {
  onAdminLogin: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAdminLogin }) => {
  const { t, i18n } = useTranslation();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const changeLanguage = (lng: 'en' | 'ar') => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng;
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  };
  
  const currentLang = i18n.language;

  const handleLoginSuccess = () => {
    setIsLoginModalOpen(false);
    onAdminLogin();
  };
  
  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 bg-slate-900/70 backdrop-blur-lg z-30 shadow-md shadow-slate-900/20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <ConferenceLogo />
            <nav className="flex items-center space-x-4 sm:space-x-6 text-sm sm:text-base">
              <button onClick={() => scrollToSection('#speakers')} className="text-gray-300 hover:text-teal-400 transition-colors">{t('speakers')}</button>
              <button onClick={() => scrollToSection('#register')} className="text-gray-300 hover:text-teal-400 transition-colors">{t('register')}</button>
              <div className="h-5 border-l border-slate-600"></div>
              {currentLang === 'ar' ? (
                <button onClick={() => changeLanguage('en')} className="font-semibold text-gray-300 hover:text-white">EN</button>
              ) : (
                <button onClick={() => changeLanguage('ar')} className="font-semibold text-gray-300 hover:text-white">AR</button>
              )}
               <button onClick={() => setIsLoginModalOpen(true)} className="bg-slate-700 text-white text-xs px-3 py-1.5 rounded-md hover:bg-slate-600 transition-colors">
                {t('adminLogin')}
              </button>
            </nav>
          </div>
        </div>
      </header>
      {isLoginModalOpen && (
        <LoginModal 
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
};

export default Header;
