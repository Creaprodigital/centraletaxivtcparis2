import React from 'react';
import { Star, Calendar } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const ReservationHeroSection = () => {
  const { t } = useTranslation();
  return (
    <>
      <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1614918616986-d88642582e9b)'
        }} />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />
        
        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 md:px-8 md:py-16 lg:px-8 text-center flex flex-col items-center">
          
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 sm:mb-8 shadow-xl">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />)}
            </div>
            <span className="text-white font-medium text-sm sm:text-base tracking-wide">
              {t('hero.rating')}
            </span>
          </div>

          {/* CTA Button Container */}
          <div className="flex flex-col items-center justify-center w-full max-w-sm sm:max-w-none mx-auto mb-8 sm:mb-12">
            {/* Reservation Button with Subtitle */}
            <a 
              href="https://book.centraletaxivtcparis.fr" 
              className="inline-flex flex-col items-center justify-center px-6 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-blue-500 to-blue-700 rounded-3xl shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-all duration-300 hover:scale-105 border border-blue-400/50 w-full sm:w-auto gap-2"
            >
              <span className="text-white font-black text-lg sm:text-xl leading-none tracking-wide">
                {t('hero.bookOnline')}
              </span>
              <span className="text-xs sm:text-sm text-blue-100 font-medium text-center max-w-[280px] sm:max-w-none">
                {t('resHero.subtitle')}
              </span>
            </a>
          </div>
          
          <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 sm:mb-12 max-w-2xl mx-auto text-balance">
            {t('resHero.desc')}
          </p>

          {/* Statistics Section */}
          <div className="w-full max-w-4xl mx-auto grid grid-cols-3 gap-2 sm:gap-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-8 shadow-2xl">
            <div className="flex flex-col items-center justify-center px-2">
              <span className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#D4AF37] mb-1 sm:mb-2 tracking-tight">+2500</span>
              <span className="text-xs sm:text-sm md:text-base text-gray-300 font-medium text-center uppercase tracking-wider">{t('hero.courses')}</span>
            </div>
            
            <div className="flex flex-col items-center justify-center px-2 border-l border-white/10">
              <span className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#D4AF37] mb-1 sm:mb-2 tracking-tight">4.9/5</span>
              <span className="text-xs sm:text-sm md:text-base text-gray-300 font-medium text-center uppercase tracking-wider">{t('hero.satisfaction')}</span>
            </div>
            
            <div className="flex flex-col items-center justify-center px-2 border-l border-white/10">
              <div className="flex items-baseline gap-1 mb-1 sm:mb-2">
                <span className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#D4AF37] tracking-tight">&lt;10</span>
                <span className="text-lg sm:text-2xl md:text-3xl font-bold text-[#D4AF37]">min</span>
              </div>
              <span className="text-xs sm:text-sm md:text-base text-gray-300 font-medium text-center uppercase tracking-wider">{t('hero.arrival')}</span>
            </div>
          </div>

        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden sm:block">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Fixed Booking Button - Visible on all screens at bottom right */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] pointer-events-none flex flex-col items-end">
        <a
          href="https://book.centraletaxivtcparis.fr"
          className="pointer-events-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold shadow-2xl hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] border border-white/20 flex items-center justify-center px-5 py-4 sm:px-6 sm:py-4 rounded-full touch-target active:scale-[0.98] transition-all duration-300 hover:-translate-y-1"
        >
          <Calendar className="w-5 h-5 mr-2" />
          <span>{t('hero.bookOnline')}</span>
        </a>
      </div>
    </>
  );
};

export default ReservationHeroSection;
