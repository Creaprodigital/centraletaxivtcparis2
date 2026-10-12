import React from 'react';
import { Clock, Calendar, CreditCard } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const FeaturesSection = () => {
  const features = [
    {
      title: 'Chauffeur disponible 24/24',
      description: 'Un service continu de jour comme de nuit pour répondre à toutes vos urgences de déplacement dans la capitale et ses environs.',
      icon: Clock,
      // Primary highlighted card
      className: 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 md:col-span-2 lg:col-span-1',
      iconClassName: 'bg-white/20 text-white',
      titleClassName: 'text-white',
      descClassName: 'text-blue-50'
    },
    {
      title: "Réservation immédiate ou à l'avance",
      description: 'Commandez votre chauffeur pour un départ dans les minutes qui suivent ou planifiez votre trajet plusieurs jours à l\'avance.',
      icon: Calendar,
      // Secondary soft card
      className: 'bg-blue-50 border-none shadow-sm',
      iconClassName: 'bg-blue-100 text-blue-600',
      titleClassName: 'text-blue-950',
      descClassName: 'text-blue-800/80'
    },
    {
      title: 'Paiement CB ou espèces',
      description: 'Réglez votre course en toute simplicité à bord du véhicule. Nous acceptons les cartes bancaires et les espèces.',
      icon: CreditCard,
      // Tertiary outline card
      className: 'bg-white border border-gray-100 shadow-sm md:col-span-2 lg:col-span-1',
      iconClassName: 'bg-gray-50 text-gray-700 border border-gray-100',
      titleClassName: 'text-gray-900',
      descClassName: 'text-gray-600'
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 tracking-tight text-balance" style={{ letterSpacing: '-0.02em' }}>
            Pourquoi choisir notre service ?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 text-balance">
            Des prestations haut de gamme pensées pour votre confort et votre tranquillité d'esprit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className={`overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${feature.className}`}
              >
                <CardContent className="p-6 sm:p-8 flex flex-col h-full">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-4 sm:mb-6 transition-transform duration-300 hover:scale-110 ${feature.iconClassName}`}>
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className={`text-lg sm:text-xl font-bold mb-2 sm:mb-3 ${feature.titleClassName}`}>
                    {feature.title}
                  </h3>
                  <p className={`text-sm sm:text-base leading-relaxed flex-grow ${feature.descClassName}`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;