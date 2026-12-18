const directBookingImageSet = [480, 768, 1024]
  .map(width => `/images/direct-booking-salon-${width}.webp ${width}w`).join(', ');

const offersData = {
  // Featured "Offer of the Moment" on the list page
  featured: {
    id: "new-years-eve",
    listImage: "/images/reveillon-2026-card-480.webp",
    imageSet: "/images/reveillon-2026-card-480.webp 480w, /images/reveillon-2026-card-705.webp 705w",
    responsiveImage: true,
  },

  // Two-column grid cards on the list page
  cards: [
    {
      id: "summer-offer",
      listImage: "/images/offre_summer1.jpg",
    },
    {
      id: "direct-booking",
      listImage: "/images/direct-booking-salon-768.webp",
      imageSet: directBookingImageSet,
      imageWidth: 1587,
      imageHeight: 886,
      imageAltKey: "offers.direct.imageAlt",
    },
  ],

  // Detail pages config
  details: {
    "new-years-eve": {
      heroImage: "/images/reveillon-2026-1672.webp",
      cardImage: "/images/reveillon-2026-768.webp",
      responsiveImage: true,
      hasDiscoverHotel: false,
      i18nKey: "newYear",
      reservationEmail: "reservations@riadalassalafes.com",
      reservationPhone: "+212608039658",
      reservationPhoneLabel: "+212 608 039 658",
    },
    "summer-offer": {
      heroImage: "/images/offre_summer1.jpg",
      cardImage: "/images/offrre_summer2.jpg",
      hasDiscoverHotel: false,
      i18nKey: "summer",
    },
    "direct-booking": {
      heroImage: "/images/HEROPHOTO.jpg",
      cardImage: "/images/direct-booking-salon-768.webp",
      cardImageSet: directBookingImageSet,
      cardImageWidth: 1587,
      cardImageHeight: 886,
      hasDiscoverHotel: true,
      i18nKey: "direct",
    },
  },
};

export default offersData;

export const offerPaths = {
  "new-years-eve": { fr: "/offers/soiree-reveillon", en: "/en/offers/new-years-eve" },
  "summer-offer": { fr: "/offers/summer-offer", en: "/en/offers/summer-escape" },
  "direct-booking": { fr: "/offers/direct-booking", en: "/en/offers/direct-booking" },
};

export function getOfferId(slug) {
  return Object.keys(offerPaths).find(id =>
    id === slug || Object.values(offerPaths[id]).some(path => path.split('/').pop() === slug)
  );
}

export function getOffersLocalePath(pathname, locale) {
  const path = pathname.replace(/\/+$/, '');
  if (path === '/offers' || path === '/en/offers') return locale === 'en' ? '/en/offers' : '/offers';
  if (!/^\/(en\/)?offers\//.test(path)) return null;
  const id = getOfferId(path.split('/').pop());
  return id ? offerPaths[id][locale] : null;
}

export const reveillonImageSet = [480, 768, 1024, 1440, 1672]
  .map(width => `/images/reveillon-2026-${width}.webp ${width}w`).join(', ');
