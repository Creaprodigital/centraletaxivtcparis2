import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Briefcase } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const FleetSection = () => {
  const { t } = useTranslation();
  const vehicles = [
    {
      title: t('fleet.standard'),
      description: t('fleet.standardDesc'),
      image: 'https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/d887284a21ede7aba521c3c16a8a0fb2.jpg',
      capacity: '1-4 ' + t('fleet.passengers'),
      luggage: '3 ' + t('fleet.bags')
    },
    {
      title: t('fleet.break'),
      description: t('fleet.breakDesc'),
      image: 'https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/38bab8145c7a819451909dfdcf91767e.webp',
      alt: 'Black Mercedes Break/Estate car - spacious family vehicle',
      capacity: '1-4 ' + t('fleet.passengers'),
      luggage: '4 ' + t('fleet.bags')
    },
    {
      title: t('fleet.business'),
      description: t('fleet.businessDesc'),
      image: 'https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/6b74e0eb0a70c2abaca2e1c839c5e975.png',
      capacity: '1-4 ' + t('fleet.passengers'),
      luggage: '3 ' + t('fleet.bags')
    },
    {
      title: t('fleet.van'),
      description: t('fleet.vanDesc'),
      image: 'https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/f0af5344070fa362801dc9f325eebd91.png',
      capacity: '1-8 ' + t('fleet.passengers'),
      luggage: '7 ' + t('fleet.bags')
    }
  ];

  return (
    <section id="fleet" className="py-20 bg-gradient-to-b from-white to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            {t('fleet.title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('fleet.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {vehicles.map((vehicle, index) => (
            <Card 
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-border/50 hover:border-secondary/30 bg-white flex flex-col"
            >
              <div className="relative h-[200px] md:h-[250px] overflow-hidden group p-4">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.alt || `${t('fleet.title')} ${vehicle.title}`} 
                  className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              
              <CardHeader>
                <CardTitle className="text-2xl text-secondary">{vehicle.title}</CardTitle>
                <CardDescription className="text-base">{vehicle.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="flex-grow">
                <div className="flex items-center justify-between text-sm text-foreground/80">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-secondary" />
                    {vehicle.capacity}
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-2 text-secondary" />
                    {vehicle.luggage}
                  </div>
                </div>
              </CardContent>
              
              <CardFooter>
                <Button 
                  asChild
                  className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold py-6 rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  <a href="https://book.centraletaxivtcparis.fr/reservation" target="_blank" rel="noopener noreferrer">
                    {t('fleet.bookNow')}
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
