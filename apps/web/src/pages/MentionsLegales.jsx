import React from 'react';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Globe, Mail, MapPin, FileText, Server, Shield, Scale } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const MentionsLegales = () => {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - {t('legal.title')}</title>
        <meta name="description" content={t('legal.desc')} />
      </Helmet>

      <main className="min-h-screen bg-muted/30 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
              {t('legal.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('legal.desc')}</p>
          </div>

          <div className="space-y-8">
            <Card className="shadow-sm border-border/50">
              <CardHeader className="pb-4 border-b border-border/50 bg-muted/10">
                <CardTitle className="flex items-center text-2xl text-foreground">
                  <Building2 className="w-6 h-6 mr-3 text-secondary" />
                  {t('legal.editor')}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t('legal.companyName')}</h3>
                      <p className="text-lg font-medium text-foreground">GoodCarsLuxury</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t('legal.siren')}</h3>
                      <p className="text-base text-foreground font-mono">918 630 906</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 flex items-center">
                        <MapPin className="w-4 h-4 mr-1.5" /> {t('legal.address')}
                      </h3>
                      <p className="text-base text-foreground">
                        3 RUE CHARLES BAUDELAIRE<br />
                        92240 MALAKOFF<br />
                        ILE DE FRANCE
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-8">
              <Card className="shadow-sm border-border/50">
                <CardHeader className="pb-4 border-b border-border/50 bg-muted/10">
                  <CardTitle className="flex items-center text-xl text-foreground">
                    <FileText className="w-5 h-5 mr-3 text-secondary" />
                    {t('legal.publication')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t('legal.director')}</h3>
                    <p className="text-base text-foreground">{t('legal.directorVal')}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 flex items-center">
                      <Globe className="w-4 h-4 mr-1.5" /> {t('legal.website')}
                    </h3>
                    <a href="https://centraletaxivtcparis.fr/" className="text-secondary hover:underline font-medium">
                      https://centraletaxivtcparis.fr/
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-border/50">
                <CardHeader className="pb-4 border-b border-border/50 bg-muted/10">
                  <CardTitle className="flex items-center text-xl text-foreground">
                    <Mail className="w-5 h-5 mr-3 text-secondary" />
                    {t('legal.contact')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t('legal.emailLabel')}</h3>
                    <a href="mailto:contact@centraletaxivtcparis.fr" className="text-secondary hover:underline font-medium text-base break-all">
                      contact@centraletaxivtcparis.fr
                    </a>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t('legal.phoneLabel')}</h3>
                    <a href="tel:+33189703346" className="text-foreground hover:text-secondary transition-colors font-medium text-base">
                      +(33) 1 89 70 33 46
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-sm border-border/50">
              <CardHeader className="pb-4 border-b border-border/50 bg-muted/10">
                <CardTitle className="flex items-center text-xl text-foreground">
                  <Server className="w-5 h-5 mr-3 text-secondary" />
                  {t('legal.hosting')}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-base text-foreground/80 leading-relaxed">
                  {t('legal.hostingDesc')} <strong>Hostinger International Ltd.</strong><br />
                  61 Lordou Vironos Street, 6023 Larnaca, Chypre<br />
                  <a href="https://www.hostinger.fr" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">https://www.hostinger.fr</a>
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-border/50">
              <CardHeader className="pb-4 border-b border-border/50 bg-muted/10">
                <CardTitle className="flex items-center text-xl text-foreground">
                  <Shield className="w-5 h-5 mr-3 text-secondary" />
                  {t('legal.ip')}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4 text-base text-foreground/80 leading-relaxed">
                <p>{t('legal.ipDesc1')}</p>
                <p>{t('legal.ipDesc2')}</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-border/50">
              <CardHeader className="pb-4 border-b border-border/50 bg-muted/10">
                <CardTitle className="flex items-center text-xl text-foreground">
                  <Scale className="w-5 h-5 mr-3 text-secondary" />
                  {t('legal.data')}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4 text-base text-foreground/80 leading-relaxed">
                <p>{t('legal.dataDesc1')}</p>
                <p>{t('legal.dataDesc2')}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
};

export default MentionsLegales;
