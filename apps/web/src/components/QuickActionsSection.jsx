import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Plane, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const QuickActionsSection = () => {
  const actions = [
    {
      title: 'Taxi immédiat',
      description: 'Un chauffeur chez vous en moins de 10 minutes',
      icon: Car,
      link: '/taxi-paris',
      isExternal: false,
      color: 'bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-400'
    },
    {
      title: 'Taxi Aéroport',
      description: 'Transferts vers CDG, Orly et Beauvais',
      icon: Plane,
      link: '/taxi-aeroport',
      isExternal: false,
      color: 'bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-400'
    },
    {
      title: 'Réservation à l\'avance',
      description: 'Planifiez votre trajet en toute sérénité',
      icon: Calendar,
      link: 'https://book.centraletaxivtcparis.fr/',
      isExternal: true,
      color: 'bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-400'
    }
  ];

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {actions.map((action, index) => {
            const Icon = action.icon;
            
            const CardContentWrapper = (
              <Card className={`h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border-2 ${action.color}`}>
                <CardContent className="p-5 sm:p-6 flex flex-col items-center text-center space-y-3 sm:space-y-4">
                  <div className="p-3 sm:p-4 bg-white rounded-full shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">{action.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{action.description}</p>
                </CardContent>
              </Card>
            );

            if (action.isExternal) {
              return (
                <a key={index} href={action.link} target="_blank" rel="noopener noreferrer" className="block group touch-target">
                  {CardContentWrapper}
                </a>
              );
            }

            return (
              <Link key={index} to={action.link} className="block group touch-target">
                {CardContentWrapper}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickActionsSection;