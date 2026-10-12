import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';

const WpAdminRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://book.centraletaxivtcparis.fr/wp-admin';
  }, []);

  return (
    <>
      <Helmet>
        <title>Centrale Taxi VTC Paris - Redirection</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-[50vh] flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground font-medium">Redirection en cours...</p>
        </div>
      </div>
    </>
  );
};

export default WpAdminRedirect;