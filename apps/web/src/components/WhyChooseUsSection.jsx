import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserCheck, Clock, DollarSign, Shield, MapPin, Car } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const WhyChooseUsSection = () => {
  const { t } = useTranslation();
  const advantages = [
    { icon: UserCheck, title: t('why.a1.title'), description: t('why.a1.desc') },
    { icon: Clock, title: t('why.a2.title'), description: t('why.a2.desc') },
    { icon: DollarSign, title: t('why.a3.title'), description: t('why.a3.desc') },
    { icon: Shield, title: t('why.a4.title'), description: t('why.a4.desc') },
    { icon: MapPin, title: t('why.a5.title'), description: t('why.a5.desc') },
    { icon: Car, title: t('why.a6.title'), description: t('why.a6.desc') },
  ];

  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            {t('why.title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('why.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <Card 
                key={index}
                className="rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-border/50 hover:border-secondary/30 bg-white group"
              >
                <CardHeader className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-secondary/20 group-hover:to-secondary/10 transition-all duration-300">
                    <Icon className="h-10 w-10 text-secondary" />
                  </div>
                  <CardTitle className="text-xl md:text-2xl text-secondary mb-3">
                    {advantage.title}
                  </CardTitle>
                  <CardDescription className="text-base text-foreground/70">
                    {advantage.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-secondary/5 via-secondary/10 to-secondary/5 rounded-2xl p-8 md:p-12 text-center border-2 border-secondary/20">
          <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
            {t('why.expTitle')}
          </h3>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            {t('why.expDesc')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
