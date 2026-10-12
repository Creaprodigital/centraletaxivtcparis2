import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const ServicesSection = () => {
  const { t } = useTranslation();
  const services = [
    {
      title: t('services.s1.title'),
      description: t('services.s1.desc'),
      image: 'https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/a9681053db3359ccede78f7d7310aed7.jpg'
    },
    {
      title: t('services.s2.title'),
      description: t('services.s2.desc'),
      image: 'https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/1d1d3c7428ca27573e997834d74f9fac.jpg'
    },
    {
      title: t('services.s3.title'),
      description: t('services.s3.desc'),
      image: 'https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/0b61d25f6e4c2dd0c228f884e692e8be.jpg'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            {t('services.title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('services.desc')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-border/50 hover:border-secondary/30 bg-white flex flex-col group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white drop-shadow-md">{service.title}</h3>
                </div>
              </div>
              
              <CardContent className="pt-6 flex-grow">
                <p className="text-foreground/80 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
              
              <CardFooter>
                <Button 
                  asChild
                  variant="outline"
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white font-semibold py-6 rounded-xl transition-all"
                >
                  <a href="https://book.centraletaxivtcparis.fr/reservation" target="_blank" rel="noopener noreferrer">
                    {t('services.bookOnline')}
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

export default ServicesSection;
