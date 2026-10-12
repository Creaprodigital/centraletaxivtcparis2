import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Star, Phone } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const HeroSection = () => {
  const { t } = useTranslation();
  const phoneNumber = "+33 1 89 70 33 46";
  const phoneLink = "tel:+33189703346";
  return <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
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

        {/* CTA Buttons Container - Vertically Stacked */}
        <div className="flex flex-col items-center justify-center gap-4 w-full max-w-sm sm:max-w-none mx-auto mb-8 sm:mb-12">
          {/* Stylized Call Button */}
          <a href={phoneLink} className="group relative inline-flex items-center justify-center gap-3 sm:gap-4 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-700 rounded-3xl shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-all duration-300 hover:scale-105 border border-blue-400/50 w-full sm:w-auto">
            <div className="bg-white/20 p-2 sm:p-3 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white animate-pulse" />
            </div>
            <div className="flex flex-col items-start text-left max-w-[260px] sm:max-w-[340px]">
              <span className="text-white font-black text-lg sm:text-xl leading-none tracking-wide mb-1">{t('hero.callNow')}</span>
              <span className="text-white/90 text-xs sm:text-sm font-medium leading-tight">
                {t('hero.callSub')}
              </span>
            </div>
          </a>

          {/* Reservation Button */}
          <Button asChild size="lg" className="w-full sm:w-auto h-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-blue-600/20 transition-all duration-300 hover:scale-105 touch-target">
            <a href="https://book.centraletaxivtcparis.fr/" className="flex items-center justify-center">
              <span className="leading-tight">{t('hero.bookOnline')}</span>
            </a>
          </Button>
        </div>
        
        <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 sm:mb-12 max-w-2xl mx-auto text-balance">
          {t('hero.desc')}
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
    </section>;
};
export default HeroSection;
