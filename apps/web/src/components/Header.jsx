import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Phone, ChevronDown, Calendar } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';
import LanguageSwitcher from '@/components/LanguageSwitcher.jsx';

const Header = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), to: '/' },
    { 
      name: t('nav.services'), 
      to: '/services',
      subLinks: [
        { name: t('nav.taxiParis'), to: '/taxi-paris' },
        { name: t('nav.taxiAeroport'), to: '/taxi-aeroport' },
        { name: t('nav.taxiGare'), to: '/taxi-gare' },
        { name: t('nav.taxiBanlieue'), to: '/taxi-banlieue' }
      ]
    },
    { name: t('nav.fleet'), to: '/fleet' },
    { name: t('nav.drivers'), to: '/drivers' },
    { name: t('nav.contact'), to: '/contact' }
  ];

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md' 
          : 'bg-white shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24 lg:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center group touch-target py-2"
            onClick={() => setIsOpen(false)}
          >
            <img 
              src="https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/2b9fc520e989e9e82971c8224408cc39.png" 
              alt="Centrale Taxi VTC Paris Logo" 
              className="mobile-header-logo group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Mobile Language Switcher */}
          <div className="lg:hidden">
            <LanguageSwitcher variant="header-mobile" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to || (link.subLinks && link.subLinks.some(sub => location.pathname === sub.to));
              
              if (link.subLinks) {
                return (
                  <div key={link.name} className="relative group">
                    <Link
                      to={link.to}
                      className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                        isActive 
                          ? 'text-secondary bg-secondary/10' 
                          : 'text-foreground hover:text-secondary hover:bg-secondary/10'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>
                    <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="py-2">
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.to}
                            className={`block px-4 py-2 text-sm transition-colors ${
                              location.pathname === sub.to
                                ? 'text-secondary bg-secondary/5 font-medium'
                                : 'text-gray-700 hover:bg-secondary/10 hover:text-secondary'
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'text-secondary bg-secondary/10' 
                      : 'text-foreground hover:text-secondary hover:bg-secondary/10'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 lg:pr-36">
            <a href="tel:+33189703346">
              <Button 
                variant="outline" 
                className="border-secondary text-secondary hover:bg-secondary hover:text-white transition-all duration-300 font-semibold touch-target"
              >
                <Phone className="mr-2 h-4 w-4" />
                {t('nav.call')}
              </Button>
            </a>
            <a href="https://book.centraletaxivtcparis.fr/" target="_blank" rel="noopener noreferrer">
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 font-semibold touch-target"
              >
                <Calendar className="mr-2 h-4 w-4" />
                {t('nav.bookOnline')}
              </Button>
            </a>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={(open) => {
            setIsOpen(open);
            window.dispatchEvent(new CustomEvent('mobile-menu-toggle', { detail: { open } }));
          }}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="touch-target w-12 h-12">
                <Menu className="h-8 w-8 text-secondary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] sm:w-[400px] overflow-y-auto px-4 sm:px-6">
              <div className="flex flex-col space-y-8 mt-8">
                <div className="flex items-center pb-6 border-b border-border">
                  <img 
                    src="https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/2b9fc520e989e9e82971c8224408cc39.png" 
                    alt="Centrale Taxi VTC Paris Logo" 
                    className="mobile-header-logo"
                  />
                </div>

                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.to || (link.subLinks && link.subLinks.some(sub => location.pathname === sub.to));
                    
                    if (link.subLinks) {
                      return (
                        <div key={link.name} className="flex flex-col space-y-2">
                          <div className={`flex items-center justify-between rounded-xl transition-all duration-300 touch-target mobile-nav-item ${
                            isActive 
                              ? 'text-secondary bg-secondary/10' 
                              : 'text-foreground hover:text-secondary hover:bg-secondary/10'
                          }`}>
                            <Link 
                              to={link.to} 
                              onClick={() => setIsOpen(false)}
                              className="flex-grow flex items-center h-full"
                            >
                              {link.name}
                            </Link>
                            <button 
                              onClick={() => setExpandedMenu(!expandedMenu)} 
                              className="p-3 -mr-2 touch-target flex items-center justify-center"
                              aria-label="Toggle submenu"
                            >
                              <ChevronDown className={`h-6 w-6 transition-transform duration-200 ${expandedMenu ? 'rotate-180' : ''}`} />
                            </button>
                          </div>
                          
                          {expandedMenu && (
                            <div className="pl-6 flex flex-col space-y-2 mt-2 border-l-2 border-secondary/20 ml-4">
                              {link.subLinks.map((sub) => (
                                <Link
                                  key={sub.name}
                                  to={sub.to}
                                  onClick={() => setIsOpen(false)}
                                  className={`rounded-lg transition-colors touch-target flex items-center mobile-subnav-item ${
                                    location.pathname === sub.to
                                      ? 'text-secondary font-semibold bg-secondary/5'
                                      : 'text-muted-foreground hover:text-secondary hover:bg-secondary/5'
                                  }`}
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.name}
                        to={link.to}
                        onClick={() => setIsOpen(false)}
                        className={`rounded-xl transition-all duration-300 touch-target flex items-center mobile-nav-item ${
                          isActive 
                            ? 'text-secondary bg-secondary/10' 
                            : 'text-foreground hover:text-secondary hover:bg-secondary/10'
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>

                <div className="pt-8 border-t border-border flex flex-col gap-4">
                  <a href="tel:+33189703346" className="block">
                    <Button 
                      className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-7 text-lg rounded-xl touch-target shadow-md"
                    >
                      <Phone className="mr-3 h-6 w-6" />
                      {t('nav.call')}
                    </Button>
                  </a>
                  <a href="https://book.centraletaxivtcparis.fr/" target="_blank" rel="noopener noreferrer" className="block">
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 font-bold py-7 text-lg rounded-xl touch-target"
                    >
                      <Calendar className="mr-3 h-6 w-6" />
                      {t('nav.bookOnline')}
                    </Button>
                  </a>
                </div>

                <LanguageSwitcher variant="mobile" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
