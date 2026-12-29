'use client';
import { useEffect } from 'react';

export default function WhatsAppLeadTracker() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest('a[href*="wa.me"]');
      // data-sin-lead: botones del buscador, cuyo Lead ya se contó al guardar los datos (no contar dos veces a la misma persona).
      if (el && !el.hasAttribute('data-sin-lead') && typeof (window as any).fbq === 'function') {
        (window as any).fbq('track', 'Lead');
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);
  return null;
}
