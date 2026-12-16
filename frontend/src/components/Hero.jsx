import React from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import profilePic from '../assets/Anshul.png';
import { PROFILE } from '../data/portfolioData';

const Hero = () => {
  return (
    <section id="top" className="border-b border-rule bg-paper">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Thesis */}
            <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
              <span className="px-2 py-0.5 border border-rule bg-elevated text-ink">
                00 // {PROFILE.role}
              </span>
              <span>{PROFILE.location}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-ink leading-[1.06]">
              {PROFILE.headline}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">
              I&apos;m <strong className="font-semibold text-ink">{PROFILE.name}</strong> —{' '}
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#workbench"
                className="inline-flex items-center gap-2 px-5 py-3 bg-ink text-paper font-mono text-sm font-medium hover:bg-cobalt transition-colors"
              >
                <span>Open Systems Workbench</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 border border-ink bg-elevated text-ink font-mono text-sm font-medium hover:bg-surface transition-colors"
              >
                <span>Start an Enquiry</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="pt-4 border-t border-rule flex flex-wrap items-center gap-6 text-sm">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary hover:text-cobalt transition-colors font-mono text-xs uppercase tracking-wider"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary hover:text-cobalt transition-colors font-mono text-xs uppercase tracking-wider"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-ink-secondary hover:text-cobalt transition-colors font-mono text-xs uppercase tracking-wider"
              >
                <Mail size={16} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Archival Portrait & Spec Sheet */}
          <div className="lg:col-span-5">
            <figure className="border border-rule bg-elevated p-3 sm:p-4">
              <div className="aspect-[4/4.3] overflow-hidden bg-surface border border-rule">
                <img
                  src={profilePic}
                  alt="Portrait of Anshul Sikarwar"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <figcaption className="mt-4 pt-3 border-t border-rule space-y-2 font-mono text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted uppercase">Engineer</span>
                  <span className="text-ink font-medium text-right">{PROFILE.name}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted uppercase">Education</span>
                  <span className="text-ink font-medium text-right">
                    B.Tech IT · Amity Univ. Gwalior (2024–2028)
                  </span>
                </div>
                <div className="flex justify-between gap-4 items-center">
                  <span className="text-ink-muted uppercase">Status</span>
                  <span className="inline-flex items-center gap-1.5 text-olive font-medium text-right">
                    <span className="w-2 h-2 bg-olive inline-block" aria-hidden="true" />
                    Available for Roles &amp; Builds
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
