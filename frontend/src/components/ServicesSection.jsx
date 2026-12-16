import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ServicesSection = ({ onSelectService }) => {
  const handleSelect = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="border-b border-rule bg-surface/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-vermilion mb-2">
              05 // Services &amp; Collaboration
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink">
              What I Can Build With You
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md">
            Available for software engineering roles, internships, and scoped freelance builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="border border-rule bg-elevated p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted mb-3">
                  <span>0{idx + 1}</span>
                  <span className="text-cobalt">{service.scope}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-ink mb-2">{service.title}</h3>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-rule">
                <button
                  type="button"
                  onClick={() => handleSelect(service.title)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink hover:text-cobalt transition-colors"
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
