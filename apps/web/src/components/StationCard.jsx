import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Calendar } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const StationCard = ({ name, description, price, highlights, icon: Icon }) => {
  const { t } = useTranslation();
  return (
    <Card className="flex flex-col h-full rounded-2xl border-2 border-muted hover:border-secondary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-white overflow-hidden group">
      <CardHeader className="pb-4 pt-6 px-6 bg-gradient-to-b from-secondary/5 to-transparent">
        <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 text-secondary group-hover:scale-110 transition-transform duration-300 border border-secondary/10">
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-secondary mb-2">{name}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardHeader>
      
      <CardContent className="px-6 flex-grow">
        <div className="mb-6 p-4 bg-secondary/5 rounded-xl border border-secondary/10">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{t('station.estimated')}</span>
          <div className="text-3xl font-extrabold text-secondary mt-1">{price}</div>
          <p className="text-xs text-muted-foreground mt-1">{t('station.variable')}</p>
        </div>
        
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">{t('station.included')}</h4>
          {highlights.map((highlight, index) => (
            <div key={index} className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mr-3 mt-0.5" />
              <span className="text-foreground/80">{highlight}</span>
            </div>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="px-6 pb-6 pt-4 mt-auto">
        <a href="https://book.centraletaxiparis.fr/reservation" target="_blank" rel="noopener noreferrer" className="w-full">
          <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold py-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98]">
            <Calendar className="w-5 h-5 mr-2" />
            {t('station.book')}
          </Button>
        </a>
      </CardFooter>
    </Card>
  );
};

export default StationCard;
