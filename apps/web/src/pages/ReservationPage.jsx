import React from 'react';
import { Helmet } from 'react-helmet';
import ReservationHeroSection from '@/components/ReservationHeroSection.jsx';
import BookingIframe from '@/components/BookingIframe.jsx';
import FleetSection from '@/components/FleetSection.jsx';
import AirportPricingSection from '@/components/AirportPricingSection.jsx';
import GoogleReviewsSection from '@/components/GoogleReviewsSection.jsx';
import WhyChooseUsSection from '@/components/WhyChooseUsSection.jsx';
import ServicesSection from '@/components/ServicesSection.jsx';
import CitiesServiceSection from '@/components/CitiesServiceSection.jsx';

const ReservationPage = () => {
  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - Service de Transport Premium 24/7</title>
        <meta 
          name="description" 
          content="Service de taxi et VTC professionnel à Paris. Disponible 24h/24 et 7j/7. Chauffeurs expérimentés, tarifs compétitifs, véhicules confortables. Réservez maintenant !" 
        />
      </Helmet>
      
      <main>
        <ReservationHeroSection />
        <BookingIframe />
        <FleetSection />
        <AirportPricingSection />
        <GoogleReviewsSection />
        <WhyChooseUsSection />
        <ServicesSection />
        <CitiesServiceSection />
      </main>
    </>
  );
};

export default ReservationPage;