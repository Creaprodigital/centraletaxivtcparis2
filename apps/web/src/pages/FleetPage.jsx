import React from 'react';
import { Helmet } from 'react-helmet';
import FleetSection from '@/components/FleetSection.jsx';
import CitiesServiceSection from '@/components/CitiesServiceSection.jsx';

const FleetPage = () => {
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - Notre Flotte</title>
        <meta 
          name="description" 
          content="Découvrez notre flotte de véhicules haut de gamme : berlines standard, business et vans. Confort, sécurité et élégance pour tous vos trajets à Paris." 
        />
      </Helmet>
      
      <main className="pt-10 pb-20">
        <FleetSection />
        <CitiesServiceSection />
      </main>
    </>
  );
};

export default FleetPage;