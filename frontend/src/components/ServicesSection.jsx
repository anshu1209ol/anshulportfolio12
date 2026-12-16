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
    <section id="services" className="border-b border-hairline bg-obsidian py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl space-y-3 mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
            How I can help.
          </h2>
        </div>

        <div className="border-t border-hairline divide-y divide-hairline">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center group"
            >
              <div className="lg:col-span-1 text-xs text-text-muted">0{idx + 1}</div>
              <div className="lg:col-span-4">
                <h3 className="text-xl font-display font-bold text-text-primary group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <div className="text-xs text-text-muted mt-1">{service.scope}</div>
              </div>
              <p className="lg:col-span-5 text-sm text-text-secondary leading-relaxed">
                {service.description}
              </p>
              <div className="lg:col-span-2 lg:text-right">
                <button
                  type="button"
                  onClick={() => handleSelect(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs text-text-primary border-b border-hairline-strong hover:border-accent pb-0.5 transition-colors"
                >
                  <span>Enquire</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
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
