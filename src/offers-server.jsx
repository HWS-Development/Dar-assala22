import { renderToString } from 'react-dom/server';
import { Suspense } from 'react';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { createInstance } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import fr from './i18n/fr.json';
import en from './i18n/en.json';
import Offers from './pages/offers';
import DiscoverOffer from './pages/DiscoverOffer';
import { offerPaths } from './data/offersData';

export const offerRoutes = [
  { path: '/offers', locale: 'fr' },
  { path: '/en/offers', locale: 'en' },
  ...Object.values(offerPaths).flatMap(paths =>
    Object.entries(paths).map(([locale, path]) => ({ path, locale }))
  ),
];

export async function renderOfferRoute(path, locale) {
  const instance = createInstance();
  await instance.use(initReactI18next).init({
    resources: { fr: { translation: fr }, en: { translation: en } },
    lng: locale, fallbackLng: 'fr', interpolation: { escapeValue: false },
  });
  return renderToString(
    <I18nextProvider i18n={instance}>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <StaticRouter location={path}>
        <Routes>
          <Route path="/offers" element={<Offers />} />
          <Route path="/en/offers" element={<Offers />} />
          <Route path="/offers/:id" element={<DiscoverOffer />} />
          <Route path="/en/offers/:id" element={<DiscoverOffer />} />
        </Routes>
      </StaticRouter>
      </Suspense>
    </I18nextProvider>
  );
}
