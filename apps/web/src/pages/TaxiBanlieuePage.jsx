import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Phone, Map, Calendar, Star, Users } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const TaxiBanlieuePage = () => {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - {t('nav.taxiBanlieue')}</title>
        <meta name="description" content={t('taxiBanlieue.desc')} />
      </Helmet>

      <main className="pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">{t('taxiBanlieue.title')}</h1>

          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (<Star key={i} className="w-6 h-6 fill-current" />))}
            </div>
            <span className="text-xl font-bold text-gray-800">4.9/5</span>
          </div>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">{t('taxiBanlieue.desc')}</p>

          <div className="bg-muted/20 p-8 rounded-2xl max-w-4xl mx-auto mb-12">
            <Map className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-4">{t('taxiBanlieue.coverageTitle')}</h2>
            <p className="text-lg text-gray-600 mb-8">{t('taxiBanlieue.coverageDesc')}</p>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 mb-10 max-w-md mx-auto transform transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-2xl font-bold text-secondary mb-3">{t('taxiBanlieue.vanTitle')}</h3>
              <div className="flex items-center justify-center text-gray-700 mb-4 bg-muted/30 py-2 px-4 rounded-lg inline-flex">
                <Users className="w-5 h-5 mr-2 text-primary" />
                <span className="font-medium">{t('taxiBanlieue.vanCapacity')}</span>
              </div>
              <p className="text-sm text-gray-500">{t('taxiBanlieue.vanDesc')}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+33189703346" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg px-8 py-6 transition-all duration-200 active:scale-[0.98]">
                  <Phone className="mr-2 h-5 w-5" />
                  {t('taxiBanlieue.call')}
                </Button>
              </a>
              <a href="https://book.centraletaxivtcparis.fr/" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-6 transition-all duration-200 active:scale-[0.98]">
                  <Calendar className="mr-2 h-5 w-5" />
                  {t('nav.bookOnline')}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default TaxiBanlieuePage;
