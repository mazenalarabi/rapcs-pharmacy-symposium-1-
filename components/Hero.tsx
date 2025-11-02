import React from 'react';
import { useTranslation } from 'react-i18next';
import { SiteContent } from '../types';

interface HeroProps {
  content: SiteContent;
  headerImage: string;
}

const Hero: React.FC<HeroProps> = ({ content, headerImage }) => {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language as 'en' | 'ar';

  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section id="hero" className="relative bg-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        {/* Animated Aurora Background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-teal-900 via-slate-900 to-indigo-900 animate-[aurora_20s_ease-in-out_infinite]"></div>
        <style>{`
          @keyframes aurora {
            0% { transform: scale(1) rotate(0deg); opacity: 0.5; }
            50% { transform: scale(1.5) rotate(20deg); opacity: 0.7; }
            100% { transform: scale(1) rotate(0deg); opacity: 0.5; }
          }
        `}</style>
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-12 pb-24 text-center flex flex-col items-center">
        
        <div className="w-full max-w-5xl mb-10 shadow-2xl rounded-lg">
             <img src={headerImage} alt={content.symposiumName[currentLang]} className="w-full h-auto object-contain rounded-lg" />
        </div>

        <div className="flex justify-center items-center space-x-4 sm:space-x-6 text-gray-300 mb-10 text-sm sm:text-base">
            <span className="font-semibold">{content.date[currentLang]}</span>
            <span className="h-4 border-l border-gray-500"></span>
            <span className="font-semibold">{content.time[currentLang]}</span>
        </div>
        <button 
          onClick={() => scrollToSection('#register')}
          className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-teal-600 transition-transform transform hover:scale-105"
        >
          {t('registerNow')}
        </button>
      </div>
    </section>
  );
};

export default Hero;
