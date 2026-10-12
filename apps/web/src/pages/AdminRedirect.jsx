import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';

const AdminRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://book.centraletaxivtcparis.fr/wp-admin';
  }, []);

  return (
    <>
      <Helmet>
        <title>Redirection en cours...</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
    </>
  );
};

export default AdminRedirect;