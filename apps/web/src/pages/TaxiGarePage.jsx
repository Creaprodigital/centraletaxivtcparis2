import React from 'react';
import { Helmet } from 'react-helmet';
import { Train, MapPin, Clock, ShieldCheck, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StationCard from '@/components/StationCard.jsx';
import BookingIframe from '@/components/BookingIframe.jsx';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const TaxiGarePage = () => {
  const { t } = useTranslation();
  const stations = [
    {
      name: t('taxiGare.st1.name'),
      description: t('taxiGare.st1.desc'),
      price: `${t('station.from')} 25€`,
      icon: Train,
      highlights: [t('taxiGare.h1'), t('taxiGare.h2'), t('taxiGare.h3'), t('taxiGare.h4')]
    },
    {
      name: t('taxiGare.st2.name'),
      description: t('taxiGare.st2.desc'),
      price: `${t('station.from')} 25€`,
      icon: Train,
      highlights: [t('taxiGare.h5'), t('taxiGare.h6'), t('taxiGare.h7'), t('taxiGare.h8')]
    },
    {
      name: t('taxiGare.st3.name'),
      description: t('taxiGare.st3.desc'),
      price: `${t('station.from')} 25€`,
      icon: Train,
      highlights: [t('taxiGare.h9'), t('taxiGare.h10'), t('taxiGare.h11'), t('taxiGare.h12')]
    },
    {
      name: t('taxiGare.st4.name'),
      description: t('taxiGare.st4.desc'),
      price: `${t('station.from')} 25€`,
      icon: Train,
      highlights: [t('taxiGare.h13'), t('taxiGare.h14'), t('taxiGare.h15'), t('taxiGare.h16')]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - {t('nav.taxiGare')}</title>
        <meta name="description" content={t('taxiGare.desc')} />
      </Helmet>
      
      <main className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-20 pb-24 lg:pt-28 lg:pb-32 overflow-hidden bg-gradient-to-b from-secondary/5 to-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543363950-c78545037afc?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-multiply pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-medium text-sm tracking-wide">
              <Train className="w-4 h-4 mr-2" />
              {t('taxiGare.badge')}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-secondary mb-6 tracking-tight text-balance">
              {t('taxiGare.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed text-balance">
              {t('taxiGare.desc')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+33189703346" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <Phone className="mr-2 h-5 w-5" />
                  {t('taxiGare.call')}
                </Button>
              </a>
              <a href="https://book.centraletaxivtcparis.fr/" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <Calendar className="mr-2 h-5 w-5" />
                  {t('nav.bookOnline')}
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Features Banner */}
        <section className="py-12 bg-secondary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
              <div className="flex flex-col items-center pt-4 md:pt-0 px-4">
                <Clock className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{t('taxiGare.f1.title')}</h3>
                <p className="text-white/80">{t('taxiGare.f1.desc')}</p>
              </div>
              <div className="flex flex-col items-center pt-8 md:pt-0 px-4">
                <MapPin className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{t('taxiGare.f2.title')}</h3>
                <p className="text-white/80">{t('taxiGare.f2.desc')}</p>
              </div>
              <div className="flex flex-col items-center pt-8 md:pt-0 px-4">
                <ShieldCheck className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{t('taxiGare.f3.title')}</h3>
                <p className="text-white/80">{t('taxiGare.f3.desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stations Grid Section */}
        <section className="py-20 lg:py-24 bg-muted/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                {t('taxiGare.destTitle')}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('taxiGare.destDesc')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {stations.map((station, index) => (
                <StationCard key={index} {...station} />
              ))}
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <BookingIframe />
      </main>
    </>
  );
};

export default TaxiGarePage;
