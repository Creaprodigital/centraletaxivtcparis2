import React from 'react';
import { Helmet } from 'react-helmet';
import DriversSection from '@/components/DriversSection.jsx';

const DriversPage = () => {
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - Nos Chauffeurs</title>
        <meta 
          name="description" 
          content="Faites connaissance avec nos chauffeurs professionnels. Rigueur, discrétion et parfaite connaissance de Paris pour un service VTC d'excellence." 
        />
      </Helmet>
      
      <main className="pt-10 pb-20">
        <DriversSection />
      </main>
    </>
  );
};

export default DriversPage;