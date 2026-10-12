import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, Clock, Shield, Calendar } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const TaxiParisPage = () => {
  const { t } = useTranslation();
  const features = [
    { icon: Clock, title: t('taxiParis.f1.title'), desc: t('taxiParis.f1.desc') },
    { icon: MapPin, title: t('taxiParis.f2.title'), desc: t('taxiParis.f2.desc') },
    { icon: Shield, title: t('taxiParis.f3.title'), desc: t('taxiParis.f3.desc') },
  ];
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - {t('nav.taxiParis')}</title>
        <meta name="description" content={t('taxiParis.desc')} />
      </Helmet>

      <main className="pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">{t('taxiParis.title')}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">{t('taxiParis.desc')}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+33189703346">
                <Button size="lg" className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg px-8 py-6">
                  <Phone className="mr-2 h-5 w-5" />
                  {t('taxiParis.order')}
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

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
};

export default TaxiParisPage;
