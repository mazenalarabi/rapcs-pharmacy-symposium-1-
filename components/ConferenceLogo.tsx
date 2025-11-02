import React from 'react';
import { useTranslation } from 'react-i18next';

const ConferenceLogo: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="flex items-center space-x-3">
      <div className="flex items-start">
        <span className="text-5xl font-bold text-teal-400 -mt-2">1</span>
        <span className="text-sm font-bold text-teal-400 mt-1">ST</span>
      </div>
      <div className="flex flex-col items-start leading-tight">
        <span className="font-bold text-white text-lg">RAPCS</span>
        <span className="text-gray-300 text-sm">{t('symposiumName').includes('Conference') ? 'Pharmacy Conference' : 'Pharmacy Symposium'}</span>
      </div>
    </div>
  );
};

export default ConferenceLogo;