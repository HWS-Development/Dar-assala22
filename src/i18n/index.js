import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './fr.json';
import en from './en.json';

function savedLanguage() {
  if (typeof window !== 'undefined' && /^\/(en\/)?offers(?:\/|$)/.test(window.location.pathname)) {
    return window.location.pathname.startsWith('/en/') ? 'en' : 'fr';
  }
  try {
    return localStorage.getItem('alassala_language') === 'en' ? 'en' : 'fr';
  } catch {
    return 'fr';
  }
}

function syncLanguage(language) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = language.startsWith('en') ? 'en' : 'fr';
  try {
    localStorage.setItem('alassala_language', document.documentElement.lang);
  } catch {
    // The language switch still works when browser storage is unavailable.
  }
}

i18n.on('languageChanged', syncLanguage);

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: {
        translation: fr
      },
      en: {
        translation: en
      }
    },
    lng: savedLanguage(),
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
