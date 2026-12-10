import { useTranslation } from 'react-i18next';
import { useLocation, Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import BOOKINGBAR from '../components/BookingBar';
import accommodationData from '../data/accommodationData';
import experiencesHeroImages from "../data/experiencesHeroImages";
import offersData, { getOfferId, reveillonImageSet } from "../data/offersData";

const Hero = () => {
  const { t, i18n } = useTranslation();

  const lang = i18n.language.startsWith('fr') ? 'fr' : 'en';

  const MENU_PDFS = {
    leVerdoyant: {
      // The client supplied one English menu, shared by the patio and rooftop.
      fr: "/le-verdoyant-menu-en-2026-12.pdf",
      en: "/le-verdoyant-menu-en-2026-12.pdf",
    },
    LeVerdoyantCoffeeShop: {
      fr: "https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/PDF/LeVerdoyantCoffeeShop/Menu%20Drinks%20FR.pdf",
      en: "https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/PDF/LeVerdoyantCoffeeShop/Menu%20Drinks%20EN.pdf",
    },
  };

  const location = useLocation();

  // 🔹 Base config 
  const BASE_CONFIG = {
    height: 'min-h-[60vh] md:h-[70vh]',
    showTitle: false,
    showBookingBar: false,
  };

  // 🔹 Pages config
  const CONFIG = {
    '/accommodation': {
      bg: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop',
      cover: true,
    },
    '/dining/LeVerdoyant': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Restaurant/_DSC1982-HDR.png',
      cta: {
        label: t('leVerdoyant.cta'),
        link: MENU_PDFS.leVerdoyant[lang],
      },
      cover: true,
    },
    '/dining/LeVerdoyantRooftop': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Restaurant/_DSC1997-HDR.png',
      cta: {
        label: t('leVerdoyantRooftop.cta'),
        link: MENU_PDFS.leVerdoyant[lang],
      },
      cover: true,
    },
    '/dining/LeVerdoyantCoffeeShop': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Restaurant/Riad%20Alassala%20Fes%20-%20hotel%20photoshoot%20in%20morocco%204.jpg',
      cta: {
        label: t('leVerdoyantCoffeeShop.cta'),
        link: MENU_PDFS.LeVerdoyantCoffeeShop[lang],
      },
      cover: true,
    },
    '/experiences': {
      bg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop',
      cover: true,
    },
    '/meetings-events': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Hero/_DSC1982-HDR.jpg?w=1920&h=1080&fit=crop',
      cta: {
        label: t('meetingsEvents.hero.cta'),
        link: '/request-quote',
      },
      cover: true,
    },
    '/exploring-medina': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Exploring%20Medina/1530641f-8cbe-49eb-a2d8-3604d3e994f2.png',
      cover: true,
    },
    '/exploring-medina/medina': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Exploring%20Medina/f04dc945-f820-4c6b-b1c5-e58d15e06502.png',
      cover: true,
    },
    '/exploring-medina/monuments': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Exploring%20Medina/b3a6ae2d-4875-45be-90e9-d718fa544f47.png',
      cover: true,
    },
    '/exploring-medina/souks': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Exploring%20Medina/ef426d97-fece-49f6-b78e-7754b6af49e9.png',
      cover: true,
    },
    '/DiscoverOffer': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Offres/_DSC1964-HDR.png',
      cover: true,
    },
    '/gallery': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Gallery/riad%20alassal%20fes%20hotel%20family%203.png',
      cover: true,
    },
    '/contact': {
      bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Images%20of%20the%20pages/Contact/photo-1521791136064-7986c2920216.jpg',
      cover: true,
    },
  };

  // 🔹 Default (homepage)
  const defaultConfig = {
    title: t('hero.hotelName'),
    bg: 'https://nvskwcjdrrrcpyiadoxy.supabase.co/storage/v1/object/public/Riad%20Al%20Assala%20Fes/Gallery/_DSC1949-HDR.png?w=800',
    height: 'h-screen',
    showTitle: true,
    showBookingBar: true,
  };

  


// React Router accepts either case; match hero settings the same way, including
// legacy restaurant links and direct URLs with a trailing slash.
const pathname = location.pathname.replace(/\/+$/, '').toLowerCase();
let currentConfig = Object.entries(CONFIG).find(
  ([path]) => path.toLowerCase() === pathname
)?.[1];

// 👉 DYNAMIC ROOM BACKGROUND
if (!currentConfig && location.pathname.startsWith("/rooms/")) {
  const roomId = location.pathname.split("/rooms/")[1];

  const room = accommodationData.find(r => r.id === roomId);

  currentConfig = {
    bg: room?.images?.[0] || defaultConfig.bg,
    cover: true,
  };
}

// 👉 EXPERIENCES HERO 🔥
if (!currentConfig && location.pathname.startsWith("/experiences/")) {
  const expId = location.pathname.split("/experiences/")[1]?.split("?")[0];

  currentConfig = {
    bg: experiencesHeroImages[expId] || defaultConfig.bg,
    cover: true,
  };
}

// 👉 OFFERS DETAIL HERO
if (!currentConfig && /^\/(en\/)?offers\//.test(location.pathname)) {
  const offerId = getOfferId(location.pathname.replace(/\/+$/, '').split('/').pop());
  const offerDetail = offersData.details[offerId];
  currentConfig = {
    bg: offerDetail?.heroImage || '/images/herooffers.jpg',
    responsiveImage: offerDetail?.responsiveImage,
    imageAlt: offerDetail?.responsiveImage ? t('offers.newYear.imageAlt') : undefined,
    cover: true,
  };
}

// 🔹 Merge config 
const pageConfig = {
  ...BASE_CONFIG,
  ...(currentConfig || {}),
  ...(currentConfig ? {} : defaultConfig),
};

 
  return (
    <section className={`relative w-full overflow-hidden ${pageConfig.height}`}>
      
      {/* Background */}
      <div className="absolute inset-0">
         <img
          src={pageConfig.bg}
          srcSet={pageConfig.responsiveImage ? reveillonImageSet : undefined}
          sizes={pageConfig.responsiveImage ? '100vw' : undefined}
          width={pageConfig.responsiveImage ? 1672 : undefined}
          height={pageConfig.responsiveImage ? 941 : undefined}
          fetchPriority={pageConfig.responsiveImage ? 'high' : undefined}
          alt={pageConfig.imageAlt || "Hero background"}
          className={`w-full h-full ${pageConfig.cover ? "object-cover" : ""}`}
          loading="eager"
        />
        <div className="absolute inset-0" />
      </div>


     {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white">

        {/* Title + Stars */}
        {pageConfig.showTitle && (
          <>
            <h1 className="text-3xl sm:text-4xl md:text-6xl max-w-4xl mx-auto text-center px-4">
              {pageConfig.title}
            </h1>

            <div className="flex items-center space-x-1 mb-10 sm:mb-16">
              {[...Array(4)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 sm:w-6 sm:h-6 fill-white"
                />
              ))}
            </div>
          </>
        )}

        {/* CTA Button */}
        {pageConfig.cta && (
          <a
            href={pageConfig.cta.link} 
            target="_blank"
            rel="noopener noreferrer"
            className={`
              absolute 
              ${pageConfig.showBookingBar ? 'bottom-20' : 'bottom-10'}
              left-1/2 -translate-x-1/2
              bg-white backdrop-blur-lg
              text-[#1a1a1a]
              px-5 sm:px-6
              py-2.5 sm:py-3
              rounded-xl
              border border-white/20
              text-sm sm:text-base
              hover:bg-white/10
              hover:text-white
              hover:border-white/40
              hover:backdrop-blur-md
              transition-all duration-300
              shadow-lg
            `}
          >
            {pageConfig.cta.label}
          </a>
        )}

      </div>

      {/* Booking Bar */}
      {pageConfig.showBookingBar && <BOOKINGBAR />}

    </section>
  );
};

export default Hero;
