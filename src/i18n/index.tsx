import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';

i18n
  .use(HttpApi) // Use the HTTP backend to load translations
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: process.env.NODE_ENV === 'development',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    react: {
      useSuspense: true, // Use suspense for loading translations
    },
    // Configuration for the HTTP backend
    backend: {
      // Path to the translation files, {{lng}} is a placeholder for the language
      loadPath: '/i18n/locales/{{lng}}.json',
    },
  });

export default i18n;