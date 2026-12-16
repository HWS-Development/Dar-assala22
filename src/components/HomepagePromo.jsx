import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Copy, Plus } from 'lucide-react';
import { ready as consentReady } from '@hws/cookie-consent';
import './HomepagePromo.css';

const PROMO_CODE = 'PROMO2027';
const DISMISSED_KEY = 'alassala_promo2027_dismissed';

function initiallyExpanded() {
  try { return sessionStorage.getItem(DISMISSED_KEY) !== '1'; }
  catch { return true; }
}

function Divider() {
  return <div className="home-promo-divider" aria-hidden="true"><i /><b /><i /></div>;
}

export default function HomepagePromo() {
  const { t } = useTranslation();
  const dialog = useRef(null);
  const reopenButton = useRef(null);
  const shouldRestoreFocus = useRef(false);
  const [expanded, setExpanded] = useState(initiallyExpanded);
  const [cookiesClear, setCookiesClear] = useState(false);
  const [copyState, setCopyState] = useState('idle');
  const titleId = useId();
  const descriptionId = useId();
  const visible = expanded && cookiesClear;

  useEffect(() => {
    let cancelled = false;
    let timer;
    let observer;
    consentReady.then(() => {
      if (cancelled) return;
      const sync = () => {
        clearTimeout(timer);
        const root = document.documentElement;
        const busy = root.classList.contains('show--consent') || root.classList.contains('show--preferences')
          || root.dataset.bookingOverlay === 'open' || root.dataset.mobileNav === 'open';
        if (busy) setCookiesClear(false);
        // Allow the consent panel's exit transition to finish. Rejecting optional
        // cookies permits the promotion just as accepting them does.
        else timer = setTimeout(() => { if (!cancelled) setCookiesClear(true); }, 250);
      };
      observer = new MutationObserver(sync);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-booking-overlay', 'data-mobile-nav'] });
      sync();
    });
    return () => { cancelled = true; clearTimeout(timer); observer?.disconnect(); };
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (visible && !element.open) {
      element.showModal();
      element.querySelector('.home-promo-close')?.focus({ preventScroll: true });
    } else if (!visible && element.open) {
      element.close();
    }
    if (!expanded && cookiesClear && shouldRestoreFocus.current) {
      reopenButton.current?.focus({ preventScroll: true });
      shouldRestoreFocus.current = false;
    }
  }, [visible, expanded, cookiesClear]);

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = previous; };
  }, [visible]);

  function close() {
    shouldRestoreFocus.current = true;
    setExpanded(false);
    try { sessionStorage.setItem(DISMISSED_KEY, '1'); } catch { /* Current-page controls still work. */ }
  }

  function reopen() {
    setCopyState('idle');
    setExpanded(true);
    try { sessionStorage.removeItem(DISMISSED_KEY); } catch { /* No storage is required. */ }
  }

  async function copyCode() {
    if (copyState === 'copying') return;
    setCopyState('copying');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopyState('success');
    } catch {
      setCopyState('error');
    }
  }

  if (typeof document === 'undefined') return null;
  return createPortal(
    <>
      {!expanded && cookiesClear && (
        <button ref={reopenButton} className="home-promo-reopen" type="button" onClick={reopen}
          aria-label={t('homePromo.reopen')} title={t('homePromo.reopen')} aria-haspopup="dialog" aria-expanded="false" aria-controls="home-direct-offer">
          <Plus size={25} strokeWidth={1.8} aria-hidden="true" />
        </button>
      )}
      <dialog ref={dialog} id="home-direct-offer" className="home-promo" aria-labelledby={titleId} aria-describedby={descriptionId}
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
        }}>
        <div className="home-promo-sheet">
          <button className="home-promo-close" type="button" onClick={close} aria-label={t('homePromo.close')}>×</button>
          <h2 id={titleId}>Riad Alassala Fès</h2>
          <Divider />
          <p className="home-promo-band">{t('homePromo.badge')}</p>
          <p className="home-promo-enjoy">{t('homePromo.enjoy')}</p>
          <p className="home-promo-discount">{t('homePromo.discount')}</p>
          <Divider />
          <p className="home-promo-description" id={descriptionId}>
            {t('homePromo.descriptionStart')}<strong>{t('homePromo.percentage')}</strong>{t('homePromo.descriptionEnd')}
          </p>
          <div className="home-promo-code"><em>{t('homePromo.codeLabel')}</em><strong>{PROMO_CODE}</strong></div>
          <button className="home-promo-copy" type="button" onClick={copyCode} disabled={copyState === 'copying'}>
            <Copy size={13} aria-hidden="true" />{t(copyState === 'copying' ? 'homePromo.copying' : 'homePromo.copy')}
          </button>
          <p className="home-promo-copy-status" role="status" aria-live="polite" aria-atomic="true">
            {copyState === 'success' ? t('homePromo.copied') : copyState === 'error' ? t('homePromo.copyError') : ''}
          </p>
          <p className="home-promo-tagline">{t('homePromo.tagline')}</p>
        </div>
      </dialog>
    </>, document.body
  );
}
