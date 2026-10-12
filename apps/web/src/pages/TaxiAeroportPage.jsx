import React from 'react';
import { Helmet } from 'react-helmet';
import AirportPricingSection from '@/components/AirportPricingSection.jsx';
import { Button } from '@/components/ui/button';
import { Phone, Calendar } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const TaxiAeroportPage = () => {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - {t('nav.taxiAeroport')}</title>
        <meta name="description" content={t('taxiAeroport.desc')} />
      </Helmet>

      <main className="pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">{t('taxiAeroport.title')}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">{t('taxiAeroport.desc')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+33189703346">
              <Button size="lg" className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg px-8 py-6">
                <Phone className="mr-2 h-5 w-5" />
                {t('taxiAeroport.call')}
              </Button>
            </a>
            <a href="https://book.centraletaxivtcparis.fr/" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-6">
                <Calendar className="mr-2 h-5 w-5" />
                {t('nav.bookOnline')}
              </Button>
            </a>
          </div>
        </div>

        <AirportPricingSection />
      </main>
    </>
  );
};

export default TaxiAeroportPage;
