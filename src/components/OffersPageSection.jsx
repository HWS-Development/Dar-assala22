import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import offersData, { offerPaths } from "../data/offersData";

const OffersPageSection = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language.startsWith('en') ? 'en' : 'fr';

  const featured = t("offers.featured", { returnObjects: true });
  const cards = t("offers.cards", { returnObjects: true });

  return (
    <section className="bg-mainBg pb-20">
      <div className="max-w-[820px] mx-auto px-6">

        {/* ================= BREADCRUMB ================= */}
        <div className="pt-8 md:pt-16 pb-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#1a1a1a] transition-colors">
              {t("offers.breadcrumbs.home")}
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#1a1a1a]">{t("offers.breadcrumbs.offers")}</span>
          </nav>
        </div>

        {/* ================= TITLE + INTRO ================= */}
        <div className="text-center pt-6 pb-14">
          <h1
            className="mb-8 text-[28px] md:text-[32px] lg:text-[36px] text-[#1a1a1a] font-normal"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {t("offers.intro.title")}
          </h1>

          <div className="text-sm text-[#555] leading-7 space-y-0.5 max-w-[600px] mx-auto">
            {t("offers.intro.description")
              .split("\n")
              .map((line, i) => (
                <p key={i}>{line}</p>
              ))}
          </div>
        </div>

        {/* ================= FEATURED – OFFER OF THE MOMENT ================= */}
        <article className="flex flex-col md:flex-row bg-white rounded-lg overflow-hidden mb-14 shadow-[0_1px_6px_rgba(0,0,0,0.08)]">

          {/* Image */}
          <div className="md:w-[48%] flex-shrink-0">
            <img
              src={offersData.featured.listImage}
              srcSet={offersData.featured.imageSet}
              sizes="(min-width: 820px) 371px, (min-width: 768px) 48vw, calc(100vw - 48px)"
              width="705"
              height="940"
              fetchPriority="high"
              alt={featured.imageAlt}
              className="w-full h-[280px] md:h-full object-cover md:min-h-[320px]"
            />
          </div>

          {/* Content */}
          <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
            <h2
              className="font-bold text-[18px] text-[#1a1a1a] mb-4 leading-snug"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {featured.badge}
            </h2>

            <div className="w-full h-px bg-[#e0e0e0] mb-5" />

            <p className="text-[#333] text-[15px] mb-5 leading-relaxed">
              {featured.title}
            </p>

            <p className="text-sm text-[#555] mb-5 leading-relaxed">
              {featured.description}
            </p>

            {featured.validity && (
              <p className="mb-5 rounded-full border border-[#cda73c] bg-[#fbf3dd] px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7a5a16]">
                {featured.validity}
              </p>
            )}

            <ul className="space-y-2 mb-7">
              {featured.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#444] leading-snug">
                  <span className="mt-1 flex-shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-center">
              <Link
                to={offerPaths[offersData.featured.id][locale]}
                className="inline-flex min-h-11 items-center justify-center px-7 py-2 text-sm border border-[#cda73c] rounded-full text-[#1a1a1a] hover:bg-[#fdf9ef] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {featured.cta}
              </Link>
            </div>
          </div>
        </article>

        {/* ================= TWO-COLUMN GRID ================= */}
        <div className={`grid grid-cols-1 gap-10 ${cards.length > 1 ? "md:grid-cols-2" : "md:max-w-[390px] md:mx-auto"}`}>
          {cards.map((card) => {
            const offerItem = offersData.cards.find((o) => o.id === card.id);
            return (
              <article key={card.id} className="flex flex-col">

                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={offerItem?.listImage}
                    srcSet={offerItem?.imageSet}
                    sizes="(min-width: 820px) 366px, (min-width: 768px) calc((100vw - 88px) / 2), calc(100vw - 48px)"
                    alt={offerItem?.imageAltKey ? t(offerItem.imageAltKey) : card.title}
                    loading="lazy"
                    decoding="async"
                    width={offerItem?.imageWidth || 800}
                    height={offerItem?.imageHeight || 600}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>

                {/* Text */}
                <div className="pt-5 flex flex-col flex-1">
                  <h2
                    className="text-[#666] font-bold text-[17px] mb-4 leading-snug"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {card.title}
                  </h2>

                  <ul className="space-y-2 mb-7 flex-1">
                    {card.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[#444] leading-snug">
                        <span className="mt-1 flex-shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={offerPaths[card.id][locale]}
                    className="w-full min-h-11 text-center px-4 py-2.5 text-sm border border-[#ccc] rounded-full text-[#1a1a1a] hover:bg-gray-50 transition-colors block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {card.cta}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default OffersPageSection;
