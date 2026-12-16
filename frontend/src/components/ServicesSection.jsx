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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-amber mb-2">
              05 // Collaboration &amp; Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Ways We Can Work Together
            </h2>
          </div>
          <p className="text-sm sm:text-base text-text-secondary max-w-md">
            Open to software engineering internships, full-stack roles, and scoped freelance builds.
          </p>
        </div>

        <div className="border-t border-hairline divide-y divide-hairline">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center group"
            >
              <div className="lg:col-span-1 font-mono text-xs text-signal-amber">
                0{idx + 1}
              </div>
              <div className="lg:col-span-4">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-text-primary group-hover:text-signal-amber transition-colors">
                  {service.title}
                </h3>
                <div className="font-mono text-xs text-text-muted mt-1">{service.scope}</div>
              </div>
              <p className="lg:col-span-5 text-sm text-text-secondary leading-relaxed">
                {service.description}
              </p>
              <div className="lg:col-span-2 lg:text-right">
                <button
                  type="button"
                  onClick={() => handleSelect(service.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-hairline bg-void text-text-primary hover:border-signal-amber hover:text-signal-amber font-mono text-xs transition-colors"
                >
                  <span>Enquire</span>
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
