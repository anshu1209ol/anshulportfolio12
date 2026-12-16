import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Command } from 'lucide-react';
import profilePic from '../assets/Anshul-isolated.jpg';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

const CinematicHero = ({ onOpenPalette }) => {
  const rootRef = useRef(null);
  const [spot, setSpot] = useState({ x: 52, y: 40 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-backdrop-word', {
        yPercent: 25,
        opacity: 0,
        duration: 1.0,
      })
        .from(
          '.hero-subject',
          {
            y: 30,
            scale: 1.04,
            opacity: 0,
            duration: 1.1,
            clearProps: 'transform,opacity',
          },
          '-=0.75'
        )
        .from(
          '.hero-fg-reveal',
          {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.65'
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
          background: `radial-gradient(560px circle at ${spot.x}% ${spot.y}%, rgba(255,176,0,0.14), rgba(92,225,230,0.06) 35%, rgba(7,9,13,0.92) 76%)`,
        }}
      />

      {/* Monumental Background Wordmark (Layer 1 — Behind Subject) */}
      <div
        aria-hidden="true"
        className="hero-backdrop-word absolute inset-x-0 top-[13%] sm:top-[11%] flex justify-center pointer-events-none select-none overflow-hidden z-[2]"
      >
        <span
          className="font-display font-extrabold tracking-tighter leading-none text-center whitespace-nowrap"
          style={{
            fontSize: 'clamp(4.4rem, 16.5vw, 15.5rem)',
            WebkitTextStroke: '1px rgba(255, 176, 0, 0.28)',
            color: 'rgba(255, 255, 255, 0.03)',
          }}
        >
          ANSUL.EXE
        </span>
      </div>

      {/* Isolated Monochromatic Subject (Layer 2 — Middle Depth) */}
      <div
        aria-hidden="true"
        className="hero-subject absolute inset-x-0 bottom-0 flex justify-center pointer-events-none z-[5]"
      >
        <div className="relative w-[330px] sm:w-[430px] lg:w-[490px] h-[76vh] max-h-[720px]">
          <img
            src={profilePic}
            alt=""
            className="w-full h-full object-contain object-bottom grayscale contrast-125 mix-blend-lighten"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, #000 68%, rgba(0,0,0,0.65) 84%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, #000 68%, rgba(0,0,0,0.65) 84%, transparent 100%)',
            }}
            loading="eager"
          />
        </div>
      </div>

      {/* Top Metadata Strip */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="hero-fg-reveal flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-text-muted">
          <span>EXHIBITION // GWALIOR, IN</span>
          <span className="text-signal-amber">B.TECH IT · 2024–2028</span>
        </div>
      </div>

      {/* Foreground Typography & Controls (Layer 3 — Front Depth) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-auto pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="hero-fg-reveal font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-signal-amber">
              Full Stack Developer
            </p>
            <h1 className="hero-fg-reveal font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl text-text-primary leading-[0.92] tracking-tight">
              ANSUL<span className="text-signal-amber">.EXE</span>
            </h1>
            <p className="hero-fg-reveal text-base sm:text-xl text-text-secondary font-light max-w-md pt-1">
              Web applications. Connected systems. Applied AI.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
            <a
              href="#exhibition"
              className="hero-fg-reveal inline-flex items-center gap-2 px-5 py-3 bg-signal-amber text-void font-mono text-xs sm:text-sm font-semibold hover:bg-text-primary transition-colors"
            >
              <span>Selected Work</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#workbench"
              className="hero-fg-reveal inline-flex items-center gap-2 px-5 py-3 border border-hairline-strong bg-void/80 backdrop-blur-sm text-text-primary hover:border-signal-amber hover:text-signal-amber font-mono text-xs sm:text-sm transition-colors"
            >
              <span>Systems Workbench</span>
            </a>
            <a
              href="#contact"
              className="hero-fg-reveal inline-flex items-center gap-1.5 px-4 py-3 border border-hairline bg-void/80 text-text-secondary hover:text-text-primary font-mono text-xs sm:text-sm transition-colors"
            >
              <span>Contact</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hero-fg-reveal inline-flex items-center gap-1.5 px-3.5 py-3 border border-hairline bg-void/80 text-text-muted hover:text-signal-amber font-mono text-xs transition-colors"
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
