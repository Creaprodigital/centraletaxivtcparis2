import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import WhyChooseUsSection from '@/components/WhyChooseUsSection.jsx';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const WhyChooseUsPage = () => {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t('whyPage.heroTitle')} | Centrale Taxi VTC Paris</title>
        <meta name="description" content={t('whyPage.heroDesc')} />
      </Helmet>

      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight" style={{ letterSpacing: '-0.02em' }}>
            {t('whyPage.heroTitle')}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {t('whyPage.heroDesc')}
          </p>
        </div>
      </section>

      <WhyChooseUsSection />

      <section className="py-20 bg-muted/30 border-t border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6 tracking-tight">{t('whyPage.ctaTitle')}</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">{t('whyPage.ctaDesc')}</p>
          <Button asChild size="lg" className="text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
            <Link to="/#booking">
              {t('whyPage.bookNow')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUsPage;
