import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ServicesSection = ({ onSelectService }) => {
  const handleSelect = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="border-b border-hairline bg-obsidian py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-cyan mb-2">
              05 // Collaboration &amp; Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
              Engineering Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-text-secondary max-w-md">
            Available for internships, full-stack engineering roles, and scoped freelance builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="border border-hairline bg-panel/70 p-6 flex flex-col justify-between gap-5 hover:border-hairline-strong transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-text-muted mb-3">
                  <span>0{idx + 1}</span>
                  <span className="text-signal-amber">{service.scope}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => handleSelect(service.title)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-signal-cyan hover:text-signal-amber transition-colors"
                >
                  <span>Discuss This Scope</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
