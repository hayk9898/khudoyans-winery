
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import hy from './locales/hy.json';
import en from './locales/en.json';
import ru from './locales/ru.json';

i18n.use(initReactI18next).init({
  resources: {
    hy: { translation: hy },
    en: { translation: en },
    ru: { translation: ru }
  },
  lng: localStorage.getItem('site-language') || 'hy',
  fallbackLng: 'hy',
  interpolation: {
    escapeValue: false
  }
});

i18n.on('languageChanged', (lang) => {
  localStorage.setItem('site-language', lang);
});

export default i18n;
