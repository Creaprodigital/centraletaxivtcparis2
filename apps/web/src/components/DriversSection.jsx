import React from 'react';
import { ShieldCheck, Award, Map } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const DriversSection = () => {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl transform -translate-x-4 translate-y-4 -z-10" />
            <img 
              src="https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/e5960d529fd329aa9073a6a226bbfb13.webp" 
              alt={t('drivers.title')} 
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6 leading-tight">
                {t('drivers.title')}
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                {t('drivers.desc')}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <ShieldCheck className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-secondary mb-1">{t('drivers.f1.title')}</h4>
                  <p className="text-foreground/70">{t('drivers.f1.desc')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-secondary mb-1">{t('drivers.f2.title')}</h4>
                  <p className="text-foreground/70">{t('drivers.f2.desc')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Map className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-secondary mb-1">{t('drivers.f3.title')}</h4>
                  <p className="text-foreground/70">{t('drivers.f3.desc')}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DriversSection;
