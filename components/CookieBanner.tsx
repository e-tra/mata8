
'use client';

import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        try {
          const cookieConsent = localStorage.getItem('cookieConsent');
          if (!cookieConsent) {
            setShowBanner(true);
          }
        } catch (error) {
          setShowBanner(true);
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const acceptCookies = () => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('cookieConsent', 'accepted');
      } catch (error) {
        console.log('Error saving cookie preference');
      }
    }
    setShowBanner(false);
  };

  const rejectCookies = () => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('cookieConsent', 'rejected');
      } catch (error) {
        console.log('Error saving cookie preference');
      }
    }
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-stone-200 shadow-lg p-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-1 text-sm text-stone-600">
          <p>
            Utilizamos cookies para mejorar tu experiencia. Al continuar navegando, aceptas nuestra política de cookies.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={rejectCookies}
            type="button"
            className="px-4 py-2 text-sm text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap cursor-pointer"
          >
            Rechazar
          </button>
          <button
            onClick={acceptCookies}
            type="button"
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
