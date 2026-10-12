import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: t('footer.home'), href: '#home' },
    { name: t('footer.services'), href: '#services' },
    { name: t('footer.why'), href: '/pourquoi-nous-choisir' },
    { name: t('footer.contact'), href: '/contact' }
  ];

  const contactInfo = [
    { icon: Phone, text: '+33 1 89 70 33 46', href: 'tel:+33189703346' },
    { icon: Mail, text: 'contact@centraletaxivtcparis.fr', href: 'mailto:contact@centraletaxivtcparis.fr' }
  ];

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      if (window.location.pathname === '/') {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.location.href = `/${href}`;
      }
    }
  };

  return (
    <footer className="bg-white border-t border-border text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-[50px]">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <Link to="/" className="inline-block group">
                <img 
                  src="https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/2b9fc520e989e9e82971c8224408cc39.png" 
                  alt="Centrale Taxi VTC Paris Logo" 
                  className="h-[40px] w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
            </div>
            <p className="text-muted-foreground mb-6">
              {t('footer.desc')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-foreground">{t('footer.quickLinks')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('#') ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-muted-foreground hover:text-secondary transition-colors inline-block hover:translate-x-1 duration-300 font-medium"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-muted-foreground hover:text-secondary transition-colors inline-block hover:translate-x-1 duration-300 font-medium"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-foreground">{t('footer.contactTitle')}</h3>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <li key={index}>
                    <a
                      href={info.href}
                      className="flex items-start space-x-3 text-muted-foreground hover:text-secondary transition-colors group"
                    >
                      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform text-secondary" />
                      <span className="text-sm font-medium">{info.text}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © {currentYear} {t('footer.copyright')}
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/mentions-legales" className="text-muted-foreground hover:text-secondary transition-colors font-medium">
                {t('footer.legal')}
              </Link>
              <Link to="/conditions-generales" className="text-muted-foreground hover:text-secondary transition-colors font-medium">
                {t('footer.cgv')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
