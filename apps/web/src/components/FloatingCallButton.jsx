import React from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Calendar } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';
import LanguageSwitcher from '@/components/LanguageSwitcher.jsx';

const FloatingCallButton = () => {
  const location = useLocation();
  const { t } = useTranslation();

  // Hide the button on the reservation route
  if (location.pathname === '/reservation') {
    return null;
  }

  return (
    <div className="fixed z-50 bottom-6 right-4 sm:left-auto sm:right-6 flex flex-col sm:flex-row gap-3 items-end sm:items-center justify-end pointer-events-none">
      {/* Desktop Language Switcher */}
      <div className="pointer-events-auto hidden lg:block">
        <LanguageSwitcher variant="floating-desktop" />
      </div>

      <a
        href="tel:+33189703346"
        className="pointer-events-auto mobile-fab bg-blue-700 hover:bg-blue-800 text-white font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-white/20 flex items-center justify-center px-4 py-3 rounded-full"
        aria-label={t('floating.callTaxi')}
      >
        <Phone className="w-6 h-6 sm:w-5 sm:h-5 sm:mr-2 animate-pulse" />
        <span className="hidden sm:inline">{t('floating.callTaxi')}</span>
      </a>
      
      <a
        href="https://book.centraletaxivtcparis.fr/"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto mobile-fab bg-blue-500 hover:bg-blue-600 text-white font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-white/20 flex items-center justify-center px-4 py-3 rounded-full"
        aria-label={t('floating.bookOnline')}
      >
        <Calendar className="w-6 h-6 sm:w-5 sm:h-5 sm:mr-2" />
        <span className="hidden sm:inline">{t('floating.bookOnline')}</span>
      </a>
    </div>
  );
};

export default FloatingCallButton;
