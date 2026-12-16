import React from 'react';
import CredentialsSection from '../components/CredentialsSection';
import { useRouteMeta } from '../lib/useRouteMeta';

const CredentialsPage = () => {
  useRouteMeta(
    'Credentials & Résumé',
    'Verified certificates from MongoDB/archive, awards, and engineering résumé.'
  );

  return (
    <div className="min-h-screen bg-void pt-16">
      <CredentialsSection />
    </div>
  );
};

export default CredentialsPage;
