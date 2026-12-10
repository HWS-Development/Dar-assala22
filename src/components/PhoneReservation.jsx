import { useEffect, useState } from 'react';
import { Copy, Phone } from 'lucide-react';

export default function PhoneReservation({ number, label, callLabel, copyLabels, variant }) {
  const [copyState, setCopyState] = useState('idle');
  const [interactive, setInteractive] = useState(false);
  useEffect(() => { setInteractive(true); }, []);

  async function copyNumber() {
    if (copyState === 'copying') return;
    setCopyState('copying');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(label);
      setCopyState('success');
    } catch {
      setCopyState('error');
    }
  }

  return (
    <div className={`nye-phone-actions nye-phone-actions--${variant}`}>
      <a className={`nye-button ${variant === 'hero' ? 'nye-hero-call' : 'nye-booking-call'}`} href={`tel:${number}`}>
        <Phone size={17} aria-hidden="true" />{callLabel}
      </a>
      <div className="nye-phone-copy-panel">
        <a className="nye-phone-number" href={`tel:${number}`}>{label}</a>
        <button className="nye-copy-number" type="button" onClick={copyNumber} disabled={!interactive || copyState === 'copying'}>
          <Copy size={13} aria-hidden="true" />{copyState === 'copying' ? copyLabels.pending : copyLabels.action}
        </button>
      </div>
      <span className="nye-copy-feedback" role="status" aria-live="polite" aria-atomic="true">
        {copyState === 'success' ? copyLabels.success : copyState === 'error' ? copyLabels.error : ''}
      </span>
      <noscript>{copyLabels.error}</noscript>
    </div>
  );
}
