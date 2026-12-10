import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import offersData, { offerPaths } from '../data/offersData';

export const siteOrigin = 'https://www.riadalassalafes.com';

export default function OffersSeo({ offerId }) {
  const { t, i18n } = useTranslation();
  useEffect(() => {
    // Remove the SPA shell's fallback title on client-side entry from another
    // page. Hydrated offer documents already contain only their own title.
    document.getElementById('default-page-title')?.remove();
  }, []);
  const locale = i18n.language.startsWith('en') ? 'en' : 'fr';
  const config = offersData.details[offerId];
  const offer = config ? t(`offers.${config.i18nKey}`, { returnObjects: true }) : null;
  const paths = offerId ? offerPaths[offerId] : { fr: '/offers', en: '/en/offers' };
  if (!paths) return null;
  const title = `${offer ? offer.title : t('offers.intro.title')} | Riad Alassala Fès`;
  const description = offer?.intro || t('offers.intro.description').split('\n')[0];
  const image = siteOrigin + (config?.heroImage || offersData.details[offersData.featured.id].heroImage);
  const crumbs = [
    { name: t('offers.breadcrumbs.home'), item: siteOrigin + '/' },
    { name: t('offers.breadcrumbs.offers'), item: siteOrigin + (locale === 'en' ? '/en/offers' : '/offers') },
    ...(offer ? [{ name: offer.title, item: siteOrigin + paths[locale] }] : []),
  ];

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={siteOrigin + paths[locale]} />
      <link rel="alternate" hrefLang="fr" href={siteOrigin + paths.fr} />
      <link rel="alternate" hrefLang="en" href={siteOrigin + paths.en} />
      <link rel="alternate" hrefLang="x-default" href={siteOrigin + paths.fr} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={siteOrigin + paths[locale]} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content={locale === 'fr' ? 'fr_FR' : 'en_GB'} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
      }).replace(/</g, '\\u003c') }} />
    </>
  );
}
