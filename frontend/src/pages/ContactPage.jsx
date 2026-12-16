import React, { useState } from 'react';
import ServicesSection from '../components/ServicesSection';
import Contact from '../components/Contact';
import { useRouteMeta } from '../lib/useRouteMeta';

const ContactPage = () => {
  useRouteMeta(
    'Contact & Collaboration',
    'Career opportunities, freelance websites, custom web applications, and collaboration with Ansul.'
  );

  const [selectedServiceTopic, setSelectedServiceTopic] = useState('');

  return (
    <div className="min-h-screen bg-void pt-16">
      <ServicesSection onSelectService={setSelectedServiceTopic} />
      <Contact selectedTopic={selectedServiceTopic} />
    </div>
  );
};

export default ContactPage;
