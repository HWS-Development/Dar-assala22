import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from 'react-i18next';

const RootLayout = () => {
  const { pathname, hash } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (/^\/(en\/)?offers(?:\/|$)/.test(pathname)) {
      i18n.changeLanguage(pathname.startsWith('/en/') ? 'en' : 'fr');
    } else if (!document.querySelector('title')) {
      const title = document.createElement('title');
      title.id = 'default-page-title';
      title.textContent = 'Riad Alassala Fes';
      document.head.append(title);
    }
  }, [pathname, i18n]);

  useEffect(() => {
    if (hash) {
      let target;
      try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { target = null; }
      if (target) { target.scrollIntoView({ behavior: 'instant' }); return; }
    }
    window.scrollTo({
      top: 0,
      behavior: "instant", // ou "smooth"
    });
  }, [pathname, hash]);

  return <Outlet />;
};

export default RootLayout;
