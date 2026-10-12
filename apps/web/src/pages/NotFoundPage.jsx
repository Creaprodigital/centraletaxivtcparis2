import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, MapPinOff } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const NotFoundPage = () => {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - Page non trouvée</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <main className="min-h-[70vh] flex flex-col items-center justify-center bg-gradient-to-b from-muted/20 to-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-primary/10 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <div className="relative bg-white p-6 rounded-full shadow-sm border border-border/50">
              <MapPinOff className="w-16 h-16 text-primary" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-7xl md:text-9xl font-extrabold text-secondary/10 tracking-tighter select-none">404</h1>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary tracking-tight">{t('notFound.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">{t('notFound.desc')}</p>
          </div>

          <div className="pt-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <Link to="/">
                <Home className="mr-2 h-5 w-5" />
                {t('notFound.back')}
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFoundPage;
