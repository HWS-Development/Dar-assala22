import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import PhoneReservation from './PhoneReservation';
import offersData, { reveillonImageSet } from '../data/offersData';
import './NewYearsEvePage.css';

function MenuItems({ items }) {
  return <ul className="nye-dishes">{items.map(item => (
    <li key={item.text}>
      <h4>{item.text}</h4>
      {item.desc && <p>{item.desc}</p>}
    </li>
  ))}</ul>;
}

function GalaOrnament() {
  return (
    <svg className="nye-ornament" width="208" height="32" viewBox="0 0 208 32" fill="none" aria-hidden="true">
      <path d="M0 16h65m78 0h65" stroke="currentColor" strokeWidth=".65" />
      <path d="M69 16c13 0 14-12 25-12 7 0 10 5 10 12 0-7 3-12 10-12 11 0 12 12 25 12M69 16c13 0 14 12 25 12 7 0 10-5 10-12 0 7 3 12 10 12 11 0 12-12 25-12" stroke="currentColor" strokeWidth=".8" />
      <path d="M81 16c5 0 7-5 12-5 4 0 6 2 6 5s-2 5-6 5c-5 0-7-5-12-5Zm46 0c-5 0-7-5-12-5-4 0-6 2-6 5s2 5 6 5c5 0 7-5 12-5Z" stroke="currentColor" strokeWidth=".65" />
    </svg>
  );
}

export default function NewYearsEvePage() {
  const { t, i18n } = useTranslation();
  const offer = t('offers.newYear', { returnObjects: true });
  const copy = offer.presentation;
  const config = offersData.details['new-years-eve'];
  const [welcome, bites, starters, mains, desserts, midnight] = offer.sections;
  const emailLink = `mailto:${config.reservationEmail}?subject=${encodeURIComponent(copy.emailSubject)}`;
  const hero = useRef(null);
  const booking = useRef(null);
  const [showQuickBooking, setShowQuickBooking] = useState(false);

  useEffect(() => {
    const visibility = { hero: true, booking: false };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { visibility[entry.target === hero.current ? 'hero' : 'booking'] = entry.isIntersecting; });
      setShowQuickBooking(!visibility.hero && !visibility.booking);
    }, { threshold: 0 });
    [hero.current, booking.current].forEach(element => element && observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="nye-page">
      <section className="nye-hero" ref={hero} aria-labelledby="nye-title">
        <img className="nye-hero-photo" src={config.heroImage} srcSet={reveillonImageSet} sizes="100vw" width="1672" height="941" alt={offer.imageAlt} fetchPriority="high" />
        <div className="nye-hero-shade" />
        <div className="nye-hero-content nye-wrap">
          <p className="nye-eyebrow">{copy.heroEyebrow}</p>
          <h1 id="nye-title">{copy.heroTitle}{' '}<br /><em>{copy.heroAccent}</em></h1>
          <p className="nye-hero-lead">{t('offers.featured.title')}.<br />{copy.heroLead}</p>
          <PhoneReservation number={config.reservationPhone} label={config.reservationPhoneLabel} callLabel={offer.callCta} copyLabels={copy.phoneCopy} variant="hero" />
          <a className="nye-menu-link" href="#nye-menu">{copy.exploreMenu}<ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <p className="nye-hero-signature" aria-hidden="true">RIAD ALASSALA FÈS</p>
      </section>

      <div className="nye-reservation-bar nye-wrap" aria-label={offer.reservationLabel}>
        <div><span className="nye-label">{copy.dateLabel}</span><p><time dateTime="2026-12-31">{offer.validity}</time></p></div>
        <div><span className="nye-label">{copy.hoursLabel}</span><p>{offer.hours}</p></div>
        <div className="nye-bar-price"><strong>{offer.price}</strong><span>{offer.priceUnit}</span></div>
        <a className="nye-button" href={emailLink}>{offer.reserveCta}<ArrowUpRight size={19} aria-hidden="true" /></a>
      </div>

      <div className="nye-wrap">
        <nav className="nye-breadcrumb" aria-label={copy.breadcrumbLabel}>
          <Link to="/">{t('offers.breadcrumbs.home')}</Link><span aria-hidden="true">/</span>
          <Link to={i18n.language.startsWith('en') ? '/en/offers' : '/offers'}>{t('offers.breadcrumbs.offers')}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{t('offers.featured.badge')}</span>
        </nav>
        <section className="nye-intro" aria-labelledby="nye-invitation-title">
          <div><p className="nye-eyebrow">{copy.invitationEyebrow}</p><h2 id="nye-invitation-title">{copy.invitationTitle}<em>{copy.invitationAccent}</em></h2></div>
          <div className="nye-intro-copy"><p>{t('offers.featured.description')}</p><p>{offer.intro}</p><span className="nye-intro-note">{offer.subtitle}</span></div>
        </section>

        <section className="nye-menu" id="nye-menu" aria-labelledby="nye-menu-title">
          <header className="nye-menu-heading"><p className="nye-eyebrow">{copy.menuEyebrow}</p><h2 id="nye-menu-title">{offer.title}</h2><p>{copy.menuLead}</p><GalaOrnament /></header>
          <div className="nye-opening">
            <section className="nye-welcome" aria-labelledby="nye-welcome-title">
              <span className="nye-course-number" aria-hidden="true">1</span>
              <span className="nye-welcome-rule" aria-hidden="true" />
              <h3 id="nye-welcome-title" className="nye-course-title">{welcome.title}</h3>
              <MenuItems items={welcome.items} />
            </section>
            <section className="nye-bites" aria-labelledby="nye-bites-title">
              <span className="nye-course-number" aria-hidden="true">2</span>
              <h3 id="nye-bites-title" className="nye-course-title">{bites.title}</h3>
              <MenuItems items={bites.items} />
            </section>
          </div>
          <div className="nye-courses">
            {[starters, mains].map((course, index) => (
              <section key={course.title} className="nye-course">
                <span className="nye-course-number" aria-hidden="true">{index + 3}</span>
                <h3 className="nye-course-title">{course.title.split(' — ')[0]}</h3>
                <p className="nye-choice">{copy.yourChoice}</p>
                <MenuItems items={course.items} />
              </section>
            ))}
          </div>
          <section className="nye-desserts" aria-labelledby="nye-desserts-title">
            <div className="nye-dessert-heading"><span className="nye-course-number" aria-hidden="true">5</span><h3 id="nye-desserts-title" className="nye-course-title">{desserts.title.split(' — ')[0]}</h3><p className="nye-choice">{copy.yourChoice}</p></div>
            <MenuItems items={desserts.items} />
          </section>
        </section>
      </div>

      <section className="nye-midnight" aria-labelledby="nye-midnight-title">
        <div className="nye-midnight-image"><img src={config.heroImage} srcSet={reveillonImageSet} sizes="(min-width: 900px) 50vw, 100vw" width="1672" height="941" loading="lazy" decoding="async" alt={t('offers.featured.imageAlt')} /></div>
        <div className="nye-midnight-content"><span className="nye-course-number" aria-hidden="true">6</span><p className="nye-eyebrow">{copy.midnightEyebrow}</p><h2 id="nye-midnight-title">{midnight.title}</h2><ul>{midnight.items.map(item => <li key={item.text}><span className="nye-midnight-dash" aria-hidden="true" />{item.text}</li>)}</ul></div>
      </section>

      <section className="nye-booking nye-wrap" id="nye-reservation" ref={booking} aria-labelledby="nye-booking-title">
        <div><p className="nye-eyebrow">{copy.reservationEyebrow}</p><h2 id="nye-booking-title">{copy.reservationTitle}<em>{copy.reservationAccent}</em></h2><p className="nye-booking-welcome">{offer.welcome}</p></div>
        <div className="nye-booking-panel">
          <div className="nye-booking-price"><strong>{offer.price}</strong><span>{offer.priceUnit}</span></div>
          <p className="nye-booking-date">{offer.validity} <span aria-hidden="true">·</span> {offer.hours}</p>
          <p className="nye-booking-terms">{offer.conditions}</p>
          <a className="nye-button" href={emailLink}>{offer.reserveCta}<ArrowUpRight size={19} aria-hidden="true" /></a>
          <PhoneReservation number={config.reservationPhone} label={config.reservationPhoneLabel} callLabel={offer.callCta} copyLabels={copy.phoneCopy} variant="booking" />
          <a className="nye-email-link" href={emailLink}>{config.reservationEmail}</a>
          <p className="nye-mail-note">{copy.emailNote}</p>
        </div>
      </section>
      <div className={`nye-quick-booking ${showQuickBooking ? 'is-visible' : ''}`} inert={!showQuickBooking} aria-hidden={!showQuickBooking}>
        <p><strong>{offer.price}</strong><span>{offer.priceUnit}</span></p><a className="nye-button" href={emailLink}>{copy.quickReserve}<ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </main>
  );
}
