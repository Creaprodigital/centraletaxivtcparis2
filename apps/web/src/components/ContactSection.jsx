import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Phone, Mail, Send, Loader2 } from 'lucide-react';
import apiServerClient from '@/lib/apiServerClient.js';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const ContactSection = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast({
        variant: "destructive",
        title: t('contact.errorTitle'),
        description: t('contact.errorEmpty'),
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiServerClient.fetch('/contact/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || t('contact.errorSendDesc'));
      }

      toast({
        title: t('contact.successTitle'),
        description: t('contact.successDesc'),
        duration: 5000,
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('Contact form error:', error);
      toast({
        variant: "destructive",
        title: t('contact.errorSend'),
        description: error.message || t('contact.errorSendDesc'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      label: t('contact.phoneLabel'),
      value: '+(33) 1 89 70 33 46',
      link: 'tel:+33189703346'
    },
    {
      icon: Mail,
      label: t('contact.emailLabel'),
      value: 'contact@centraletaxivtcparis.fr',
      link: 'mailto:contact@centraletaxivtcparis.fr'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-muted/20 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('contact.desc')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="rounded-2xl shadow-xl border-2 border-border/50">
            <CardHeader className="bg-secondary/5 rounded-t-2xl pb-8">
              <CardTitle className="text-2xl text-secondary">{t('contact.formTitle')}</CardTitle>
              <CardDescription className="text-base">{t('contact.formDesc')}</CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">{t('contact.name')}</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder={t('contact.namePh')}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-border focus:border-secondary focus:ring-secondary text-foreground bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground font-medium">{t('contact.email')}</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={t('contact.emailPh')}
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-border focus:border-secondary focus:ring-secondary text-foreground bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-foreground font-medium">{t('contact.phone')}</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder={t('contact.phonePh')}
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="border-border focus:border-secondary focus:ring-secondary text-foreground bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground font-medium">{t('contact.message')}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={t('contact.messagePh')}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="border-border focus:border-secondary focus:ring-secondary resize-none text-foreground bg-white"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      {t('contact.sending')}
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      {t('contact.send')}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="rounded-2xl shadow-xl border-2 border-border/50 bg-white">
              <CardHeader className="bg-secondary/5 rounded-t-2xl pb-8">
                <CardTitle className="text-2xl text-secondary">{t('contact.infoTitle')}</CardTitle>
                <CardDescription className="text-base">{t('contact.infoDesc')}</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-start space-x-4 p-4 rounded-xl hover:bg-secondary/5 transition-all duration-300 group border border-transparent hover:border-secondary/20"
                    >
                      <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                        <Icon className="h-7 w-7 text-secondary group-hover:text-white transition-colors" />
                      </div>
                      <div className="pt-1">
                        <p className="font-bold text-secondary mb-1">{info.label}</p>
                        <p className="text-foreground/80 text-lg">{info.value}</p>
                      </div>
                    </a>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-xl border-none bg-gradient-to-br from-secondary to-secondary/90 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl transform translate-x-10 -translate-y-10" />
              <CardContent className="p-8 text-white relative z-10">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  <Phone className="mr-3 h-6 w-6 text-primary" />
                  {t('contact.availTitle')}
                </h3>
                <div className="space-y-3">
                  <p className="flex justify-between items-center border-b border-white/20 pb-3">
                    <span className="font-medium text-white/90">{t('contact.days')}</span>
                    <span className="font-bold text-primary bg-white/10 px-3 py-1 rounded-lg">{t('contact.hours')}</span>
                  </p>
                  <p className="text-white/80 mt-4 leading-relaxed">
                    {t('contact.availDesc')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
