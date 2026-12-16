import React, { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Command, Cpu, Github, Linkedin, Mail } from 'lucide-react';
import profilePic from '../assets/Anshul.png';
import { PROFILE } from '../data/portfolioData';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

const CinematicHero = ({ onOpenPalette }) => {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-portrait', {
        clipPath: 'inset(12% 0% 12% 0%)',
        opacity: 0,
        duration: 1.1,
        delay: 0.25,
        ease: 'power4.out',
        clearProps: 'clipPath,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-[92vh] flex items-center border-b border-hairline bg-void overflow-hidden pt-20 pb-16"
    >
      {/* WebGL Shader Terrain */}
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      {/* Ambient radial vignette for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(7,9,13,0.35),rgba(7,9,13,0.92)_75%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Kinetic Typography & Entry Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest">
              <span className="inline-flex items-center gap-2 px-3 py-1 border border-signal-amber/40 bg-signal-amber/10 text-signal-amber">
                <Cpu size={13} aria-hidden="true" />
                <span>ANSUL.EXE // SYSTEMS EXHIBITION</span>
              </span>
              <span className="text-text-muted">{PROFILE.location}</span>
            </div>

            <h1 className="hero-stagger text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-text-primary leading-[0.98] tracking-tight">
              Architecting{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-signal-cyan via-text-primary to-signal-amber">
                full-stack
              </span>{' '}
              &amp; AI systems.
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              I&apos;m <strong className="text-text-primary font-semibold">{PROFILE.name}</strong> —{' '}
              {PROFILE.summary}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#workbench"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-signal-amber text-void font-mono text-xs sm:text-sm font-semibold hover:bg-signal-cyan transition-colors"
              >
                <span>Enter Systems Workbench</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>

              <a
                href="#exhibition"
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-hairline-strong bg-panel/80 text-text-primary font-mono text-xs sm:text-sm hover:border-signal-cyan hover:text-signal-cyan transition-colors"
              >
                <span>Explore Exhibits</span>
              </a>

              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex items-center gap-2 px-4 py-3.5 border border-hairline bg-obsidian/80 text-text-secondary hover:text-text-primary hover:border-hairline-strong font-mono text-xs transition-colors"
              >
                <Command size={14} aria-hidden="true" />
                <span>⌘K</span>
              </button>
            </div>

            <div className="hero-stagger pt-4 border-t border-hairline flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-wider">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary hover:text-signal-cyan transition-colors"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary hover:text-signal-cyan transition-colors"
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-text-secondary hover:text-signal-amber transition-colors"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right: Framed Holographic Telemetry Dossier */}
          <div className="lg:col-span-5">
            <figure className="hero-portrait relative border border-hairline-strong bg-obsidian/90 p-3 sm:p-4">
              <div className="flex items-center justify-between font-mono text-[11px] text-text-muted pb-2.5 mb-2.5 border-b border-hairline">
                <span>ID // ANSUL-2024-2028</span>
                <span className="inline-flex items-center gap-1.5 text-signal-emerald">
                  <span className="w-2 h-2 rounded-full bg-signal-emerald animate-pulse" />
                  ONLINE
                </span>
              </div>

              <div className="relative aspect-[4/4.2] overflow-hidden bg-panel border border-hairline">
                <img
                  src={profilePic}
                  alt="Portrait of Ansul"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent"
                />
              </div>

              <figcaption className="mt-3 pt-3 border-t border-hairline grid grid-cols-2 gap-3 font-mono text-xs">
                <div>
                  <div className="text-text-muted text-[10px] uppercase">Role</div>
                  <div className="text-text-primary font-medium">{PROFILE.role}</div>
                </div>
                <div>
                  <div className="text-text-muted text-[10px] uppercase">Degree</div>
                  <div className="text-text-primary font-medium">B.Tech IT (2024–2028)</div>
                </div>
                <div>
                  <div className="text-text-muted text-[10px] uppercase">University</div>
                  <div className="text-signal-cyan font-medium">Amity Univ. Gwalior</div>
                </div>
                <div>
                  <div className="text-text-muted text-[10px] uppercase">Coordinates</div>
                  <div className="text-signal-amber font-medium">26.22° N, 78.18° E</div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicHero;
