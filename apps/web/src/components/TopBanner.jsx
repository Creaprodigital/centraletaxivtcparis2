import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const TopBanner = () => {
  const { t } = useTranslation();
  const features = [t('banner.f1'), t('banner.f2'), t('banner.f3')];

  return (
    <div className="bg-blue-950 text-white py-2 sm:py-3 px-2 sm:px-6 lg:px-8 border-b border-blue-900/50">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 md:gap-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2 flex-shrink-0">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
            <span className="text-xs sm:text-sm md:text-base font-medium tracking-wide text-blue-50">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopBanner;
