import React from 'react';
import { Helmet } from 'react-helmet';
import ContactSection from '@/components/ContactSection.jsx';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - Contact</title>
        <meta 
          name="description" 
          content="Contactez Centrale Taxi VTC Paris pour toute demande de réservation, devis ou information. Notre service client est disponible 24h/24 et 7j/7." 
        />
      </Helmet>
      
      <main className="pt-10 pb-20">
        <ContactSection />
      </main>
    </>
  );
};

export default ContactPage;