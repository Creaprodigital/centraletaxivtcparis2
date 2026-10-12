import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { LanguageProvider } from '@/i18n/LanguageContext.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import TopBanner from '@/components/TopBanner.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HomePage from '@/pages/HomePage.jsx';
import ReservationPage from '@/pages/ReservationPage.jsx';
import ServicesPage from '@/pages/ServicesPage.jsx';
import FleetPage from '@/pages/FleetPage.jsx';
import DriversPage from '@/pages/DriversPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import MentionsLegales from '@/pages/MentionsLegales.jsx';
import ConditionsGenerales from '@/pages/ConditionsGenerales.jsx';
import TaxiParisPage from '@/pages/TaxiParisPage.jsx';
import TaxiAeroportPage from '@/pages/TaxiAeroportPage.jsx';
import TaxiGarePage from '@/pages/TaxiGarePage.jsx';
import TaxiBanlieuePage from '@/pages/TaxiBanlieuePage.jsx';
import WhyChooseUsPage from '@/pages/WhyChooseUsPage.jsx';
import WpAdminRedirect from '@/pages/WpAdminRedirect.jsx';
import AdminRedirect from '@/pages/AdminRedirect.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import FloatingCallButton from '@/components/FloatingCallButton.jsx';
import { Toaster } from '@/components/ui/toaster.jsx';

const AppLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen relative">
      <TopBanner />
      <Header />
      
      <div className="flex-grow">
        {children}
      </div>
      
      <Footer />
      <FloatingCallButton />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
      <Router>
        <ScrollToTop />
        <AppLayout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/reservation" element={<ReservationPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/fleet" element={<FleetPage />} />
            <Route path="/drivers" element={<DriversPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/taxi-paris" element={<TaxiParisPage />} />
            <Route path="/taxi-aeroport" element={<TaxiAeroportPage />} />
            <Route path="/taxi-gare" element={<TaxiGarePage />} />
            <Route path="/taxi-banlieue" element={<TaxiBanlieuePage />} />
            <Route path="/pourquoi-nous-choisir" element={<WhyChooseUsPage />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/conditions-generales" element={<ConditionsGenerales />} />
            <Route path="/wp-admin" element={<WpAdminRedirect />} />
            <Route path="/admin" element={<AdminRedirect />} />
            
            {/* Catch-all Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppLayout>
        <Toaster />
      </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;