import React from 'react';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const ConditionsGenerales = () => {
  const { t } = useTranslation();
  const simple = ['s1', 's3', 's4', 's6', 's7', 's8', 's9', 's10'];
  const sections = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'];

  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - {t('cgv.title')}</title>
        <meta name="description" content={t('cgv.title')} />
      </Helmet>

      <main className="min-h-screen bg-white py-12 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-12 border-b-4 border-primary pb-4 inline-block">
            {t('cgv.title')}
          </h1>

          <div className="space-y-10 text-foreground/80 leading-relaxed">
            {sections.map((key) => (
              <section key={key}>
                <h2 className="text-2xl font-bold text-secondary mb-4">{t(`cgv.${key}.title`)}</h2>
                <p>{t(`cgv.${key}.desc`)}</p>
                {!simple.includes(key) && (
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    {['l1', 'l2', 'l3', 'l4'].map((li) => {
                      const val = t(`cgv.${key}.${li}`, '');
                      if (!val || val.startsWith('cgv.')) return null;
                      return <li key={li}>{val}</li>;
                    })}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default ConditionsGenerales;
