import React from 'react';
import { MapPin } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const CitiesServiceSection = () => {
  const { t } = useTranslation();
  const cities = [
    'Paris', 'Boulogne-Billancourt', 'Neuilly-sur-Seine', 'Levallois-Perret', 
    'Courbevoie', 'Puteaux', 'La Défense', 'Issy-les-Moulineaux', 
    'Vanves', 'Malakoff', 'Montrouge', 'Châtillon', 
    'Clamart', 'Meudon', 'Sèvres', 'Versailles', 
    'Saint-Cloud', 'Garches', 'Vaucresson', 'Marnes-la-Coquette'
  ];

  return (
    <section className="py-16 bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            {t('cities.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('cities.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cities.map((city, index) => (
            <div 
              key={index}
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-secondary/30 flex items-center space-x-3 group cursor-default"
            >
              <div className="bg-secondary/10 p-2 rounded-lg group-hover:bg-secondary/20 transition-colors">
                <MapPin className="w-5 h-5 text-secondary" />
              </div>
              <span className="font-medium text-foreground/80 group-hover:text-secondary transition-colors">
                {t('cities.taxi')} {city}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CitiesServiceSection;
