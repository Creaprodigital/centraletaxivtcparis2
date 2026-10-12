import React from 'react';
import { Helmet } from 'react-helmet';
import ServicesSection from '@/components/ServicesSection.jsx';

const ServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - Nos Services</title>
        <meta 
          name="description" 
          content="Découvrez nos services de transport premium à Paris : service chauffeur, transfert aéroport, réservation à l'heure. Des solutions sur mesure pour tous vos déplacements." 
        />
      </Helmet>
      
      <main className="pt-10 pb-20">
        <ServicesSection />
      </main>
    </>
  );
};

export default ServicesPage;