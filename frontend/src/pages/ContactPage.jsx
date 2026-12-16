import React, { useState } from 'react';
import ServicesSection from '../components/ServicesSection';
import ProjectConfigurator from '../components/ProjectConfigurator';
import Contact from '../components/Contact';
import { useRouteMeta } from '../lib/useRouteMeta';

const ContactPage = () => {
  useRouteMeta(
    'Contact & Configurator',
    'Project requirements configurator, freelance services, and direct enquiries with Ansul.'
  );

  const [selectedServiceTopic, setSelectedServiceTopic] = useState('');

  return (
    <div className="min-h-screen bg-void pt-16">
      <ServicesSection onSelectService={setSelectedServiceTopic} />
      <ProjectConfigurator onTransferBrief={setSelectedServiceTopic} />
      <Contact selectedTopic={selectedServiceTopic} />
    </div>
  );
};

export default ContactPage;
