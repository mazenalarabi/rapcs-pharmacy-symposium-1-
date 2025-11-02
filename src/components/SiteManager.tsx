import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SiteContent } from '../types';
import { toast } from 'react-hot-toast';

interface SiteManagerProps {
    siteContent: SiteContent;
    setSiteContent: React.Dispatch<React.SetStateAction<SiteContent>>;
    headerImage: string;
    setHeaderImage: React.Dispatch<React.SetStateAction<string>>;
}

const SiteManager: React.FC<SiteManagerProps> = ({ siteContent, setSiteContent, headerImage, setHeaderImage }) => {
  const { t } = useTranslation();
  const [content, setContent] = useState<SiteContent>(siteContent);
  const [imagePreview, setImagePreview] = useState<string>(headerImage);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const parts = name.split('.'); // e.g., 'symposiumName.en' or 'contactInfo.email.en'
    
    if (parts.length === 3) { // Nested object like contactInfo
        const [objKey, fieldKey, lang] = parts as [keyof SiteContent, string, 'en' | 'ar'];
        if (typeof content[objKey] === 'object' && content[objKey] !== null) {
            setContent(prev => ({
                ...prev,
                [objKey]: {
                    ...(prev[objKey] as object),
                    [fieldKey]: {
                        ...((prev[objKey] as any)[fieldKey]),
                        [lang]: value,
                    },
                },
            }));
        }
    } else { // Top-level object
        const [fieldKey, lang] = parts as [keyof SiteContent, 'en' | 'ar'];
         setContent(prev => ({
            ...prev,
            [fieldKey]: {
                ...(prev[fieldKey] as object),
                [lang]: value
            }
        }));
    }
  };
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImagePreview(result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSiteContent(content);
    setHeaderImage(imagePreview);
    toast.success(t('siteContentUpdated'));
  };

  const renderInputField = (fieldName: keyof Omit<SiteContent, 'contactInfo'>, label: string) => (
    <div key={fieldName} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">{label} (EN)</label>
            <input 
                type="text" 
                name={`${fieldName}.en`}
                value={content[fieldName].en} 
                onChange={handleChange} 
                className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">{label} (AR)</label>
            <input 
                type="text" 
                dir="rtl"
                name={`${fieldName}.ar`}
                value={content[fieldName].ar} 
                onChange={handleChange} 
                className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
        </div>
    </div>
  );
  
  const renderContactInputField = (fieldName: keyof SiteContent['contactInfo'], label: string) => (
    <div key={fieldName} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">{label} (EN)</label>
            <input 
                type="text" 
                name={`contactInfo.${fieldName}.en`}
                value={content.contactInfo[fieldName].en} 
                onChange={handleChange} 
                className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">{label} (AR)</label>
            <input 
                type="text" 
                dir="rtl"
                name={`contactInfo.${fieldName}.ar`}
                value={content.contactInfo[fieldName].ar} 
                onChange={handleChange} 
                className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
        </div>
    </div>
  );

  return (
    <div>
        <h2 className="text-2xl font-semibold mb-6">{t('manageSiteContent')}</h2>
        <form onSubmit={handleSave} className="space-y-8">
            <div className="bg-slate-700 p-6 rounded-lg">
                <h3 className="text-xl font-medium mb-4">{t('headerBanner')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">{t('uploadNewBanner')}</label>
                        <input 
                          type="file" 
                          onChange={handleImageChange} 
                          accept="image/*" 
                          className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-100 file:text-teal-700 hover:file:bg-teal-200"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">{t('currentBannerPreview')}</label>
                        {imagePreview && <img src={imagePreview} alt="Banner Preview" className="mt-2 rounded-lg max-h-40 w-auto object-contain border border-slate-600" />}
                    </div>
                </div>
            </div>

            <div className="bg-slate-700 p-6 rounded-lg space-y-6">
                 <h3 className="text-xl font-medium mb-4">{t('conferenceDetails')}</h3>
                {renderInputField('symposiumName', t('symposiumName'))}
                {renderInputField('date', t('eventDate'))}
                {renderInputField('time', t('eventTime'))}
                {renderInputField('organizedBy', t('organizedBy'))}
            </div>

            <div className="bg-slate-700 p-6 rounded-lg space-y-6">
                 <h3 className="text-xl font-medium mb-4">{t('contactInfo')}</h3>
                {renderContactInputField('email', t('email'))}
                {renderContactInputField('phone', t('phone'))}
            </div>
            
            <div className="pt-4">
                <button type="submit" className="bg-teal-500 text-white font-semibold py-2 px-6 rounded-md hover:bg-teal-600">
                    {t('saveChanges')}
                </button>
            </div>
        </form>
    </div>
  );
};

export default SiteManager;