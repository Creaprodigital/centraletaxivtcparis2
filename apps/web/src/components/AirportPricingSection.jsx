import React from 'react';
import { Plane, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const AirportPricingSection = () => {
  const { t } = useTranslation();
  const prices = [
    { destination: t('airport.cdg'), price: '63€', type: t('airport.rightBank'), icon: Plane },
    { destination: t('airport.cdg'), price: '68€', type: t('airport.leftBank'), icon: Plane },
    { destination: t('airport.orly'), price: '52€', type: t('airport.leftBank'), icon: Plane },
    { destination: t('airport.orly'), price: '55€', type: t('airport.rightBank'), icon: Plane },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            {t('airport.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
            {t('airport.desc')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {prices.map((item, index) => (
            <Card key={index} className="border-2 border-muted hover:border-secondary/50 transition-colors">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4 text-secondary">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">{t('airport.paris')} {item.type}</h3>
                <ArrowRight className="w-4 h-4 text-muted-foreground my-2" />
                <p className="text-gray-600 mb-4">{item.destination}</p>
                <div className="mt-auto">
                  <span className="text-sm text-muted-foreground">{t('airport.from')}</span>
                  <div className="text-3xl font-bold text-secondary">{item.price}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AirportPricingSection;
