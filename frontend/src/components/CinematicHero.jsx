import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Command } from 'lucide-react';
import profilePic from '../assets/Anshul.png';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

const CinematicHero = ({ onOpenPalette }) => {
  const rootRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 45 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-backdrop-word', {
        yPercent: 30,
        opacity: 0,
        duration: 1.1,
      })
        .from(
          '.hero-subject',
          {
            scale: 1.08,
            opacity: 0,
            duration: 1.1,
          },
          '-=0.8'
        )
        .from(
          '.hero-fg-reveal',
          {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          '-=0.7'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  return (
    <section
      id="top"
      ref={rootRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-screen flex flex-col justify-between border-b border-hairline bg-void overflow-hidden pt-20 pb-10 sm:pb-14"
    >
      {/* WebGL Shader Terrain */}
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      {/* Interactive Pointer Spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(92,225,230,0.14), rgba(255,176,0,0.06) 35%, rgba(7,9,13,0.9) 75%)`,
        }}
      />

      {/* Monumental Background Typography */}
      <div
        aria-hidden="true"
        className="hero-backdrop-word absolute inset-x-0 top-[14%] sm:top-[10%] flex justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-display font-extrabold tracking-tighter leading-none text-center whitespace-nowrap"
          style={{
            fontSize: 'clamp(4.2rem, 16vw, 15rem)',
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.14)',
            color: 'rgba(255, 255, 255, 0.025)',
          }}
        >
          ANSUL.EXE
        </span>
      </div>

      {/* Isolated Monochromatic Subject Portrait (No Rectangular Card) */}
      <div
        aria-hidden="true"
        className="hero-subject absolute inset-0 flex items-end justify-center pointer-events-none"
      >
        <div className="relative w-[340px] sm:w-[440px] lg:w-[520px] h-[72vh] max-h-[680px]">
          <img
            src={profilePic}
            alt=""
            className="w-full h-full object-cover object-top grayscale contrast-125 brightness-90"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 76% at 50% 42%, #000 45%, rgba(0,0,0,0.5) 70%, transparent 96%)',
              maskImage:
                'radial-gradient(ellipse 68% 76% at 50% 42%, #000 45%, rgba(0,0,0,0.5) 70%, transparent 96%)',
            }}
            loading="eager"
          />
        </div>
      </div>

      {/* Top Spacer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="hero-fg-reveal flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-text-muted">
          <span>EXHIBITION // GWALIOR, IN</span>
          <span className="text-signal-amber">B.TECH IT · 2024–2028</span>
        </div>
      </div>

      {/* Foreground Identity & Concise Controls */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="hero-fg-reveal font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-signal-cyan">
              Full Stack Developer
            </p>
            <h1 className="hero-fg-reveal font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl text-text-primary leading-[0.94] tracking-tight">
              ANSUL
              <span className="text-signal-amber">.EXE</span>
            </h1>
            <p className="hero-fg-reveal text-base sm:text-xl text-text-secondary font-light max-w-lg">
              Web applications. Connected systems. Applied AI.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
            <a
              href="#exhibition"
              className="hero-fg-reveal inline-flex items-center gap-2 px-5 py-3 bg-signal-amber text-void font-mono text-xs sm:text-sm font-semibold hover:bg-signal-cyan transition-colors"
            >
              <span>Selected Work</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#workbench"
              className="hero-fg-reveal inline-flex items-center gap-2 px-5 py-3 border border-hairline-strong bg-void/75 backdrop-blur-sm text-text-primary hover:border-signal-cyan hover:text-signal-cyan font-mono text-xs sm:text-sm transition-colors"
            >
              <span>Workbench</span>
            </a>
            <a
              href="#contact"
              className="hero-fg-reveal inline-flex items-center gap-1.5 px-4 py-3 border border-hairline bg-void/75 text-text-secondary hover:text-text-primary font-mono text-xs sm:text-sm transition-colors"
            >
              <span>Contact</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hero-fg-reveal inline-flex items-center gap-1.5 px-3.5 py-3 border border-hairline bg-void/75 text-text-muted hover:text-signal-cyan font-mono text-xs transition-colors"
            >
              <Command size={14} aria-hidden="true" />
              <span>⌘K</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicHero;
