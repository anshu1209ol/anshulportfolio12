import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, RotateCcw } from 'lucide-react';
import profilePic from '../assets/Anshul.png';

const ProcessSculpture = lazy(() => import('./ProcessSculpture'));

const Hero = ({ replayTrigger = 0 }) => {
  const rootRef = useRef(null);
  const wordmarkRef = useRef(null);

  const shouldPlayOnMount = () => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return false;
    return !sessionStorage.getItem('ansul_intro_seen');
  };

  const [introPlaying, setIntroPlaying] = useState(shouldPlayOnMount);
  const [phase, setPhase] = useState(() => (shouldPlayOnMount() ? 'spark' : 'resting'));
  const timelineRef = useRef(null);

  const runChoreography = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('resting');
      setIntroPlaying(false);
      return;
    }

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    setIntroPlaying(true);
    setPhase('spark');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setPhase('resting');
          setIntroPlaying(false);
          sessionStorage.setItem('ansul_intro_seen', '1');
        },
      });

      // Reset states cleanly for replay
      gsap.set('.hero-mantra', { opacity: 0, y: 12 });
      gsap.set('.hero-wordmark', { opacity: 0, yPercent: 25 });
      gsap.set('.hero-photo-layer', { opacity: 0, clipPath: 'inset(18% 0% 18% 0%)' });
      gsap.set('.hero-controls', { opacity: 0, y: 16 });

      // 0.0 - 0.5s: spark -> 0.5 - 1.5s: assemble
      tl.call(() => setPhase('assemble'), null, 0.45)
        // 1.5 - 2.1s: dissolve sculpture into Ansul.exe wordmark + mantra
        .call(() => setPhase('dissolve'), null, 1.45)
        .to(
          '.hero-wordmark',
          { opacity: 1, yPercent: 0, duration: 0.65, ease: 'power4.out' },
          1.45
        )
        .to(
          '.hero-mantra',
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          1.6
        )
        // 2.1 - 2.5s: reveal portrait + homepage controls continuously
        .call(() => setPhase('resting'), null, 2.05)
        .to(
          '.hero-photo-layer',
          {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.75,
            ease: 'power3.out',
          },
          2.05
        )
        .to(
          '.hero-controls',
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
          },
          2.12
        );

      timelineRef.current = tl;
    }, rootRef);

    return ctx;
  };

  useEffect(() => {
    let ctx;
    if (shouldPlayOnMount()) {
      ctx = runChoreography();
    }
    return () => {
      if (timelineRef.current) timelineRef.current.kill();
      if (ctx) ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (replayTrigger > 0) {
      runChoreography();
    }
  }, [replayTrigger]);

  // Subtle pointer responsiveness on wordmark
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !wordmarkRef.current) return;

    const xTo = gsap.quickTo(wordmarkRef.current, 'x', { duration: 0.7, ease: 'power3.out' });
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      xTo(nx * -18);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const skipIntro = () => {
    if (timelineRef.current) timelineRef.current.kill();
    setPhase('resting');
    setIntroPlaying(false);
    sessionStorage.setItem('ansul_intro_seen', '1');
    gsap.set('.hero-wordmark, .hero-mantra, .hero-photo-layer, .hero-controls', {
      clearProps: 'all',
      opacity: 1,
    });
  };

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-screen flex items-center bg-void pt-20 pb-16 overflow-hidden border-b border-hairline"
    >
      {/* Procedural Folded-Surface Three.js Sculpture */}
      <Suspense fallback={null}>
        <ProcessSculpture phase={phase} />
      </Suspense>

      {/* Skip Intro Control (visible during 2.5s opening) */}
      {introPlaying && (
        <button
          type="button"
          onClick={skipIntro}
          className="fixed bottom-6 right-6 z-50 px-4 py-2 border border-hairline-strong bg-void/90 text-text-secondary hover:text-text-primary text-xs tracking-wider uppercase transition-colors"
        >
          Skip Intro
        </button>
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Original Photograph (Intentional Vertical Crop, Masked Integration) */}
          <div className="lg:col-start-7 lg:col-span-5 order-1 lg:order-2">
            <div className="hero-photo-layer relative aspect-[3/3.8] overflow-hidden bg-obsidian">
              <img
                src={profilePic}
                alt="Ansul — Full Stack Developer"
                className="w-full h-full object-cover object-top grayscale contrast-[1.08] brightness-90"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/30"
              />
            </div>
          </div>

          {/* Foreground Wordmark & Concise Identity */}
          <div className="lg:col-start-1 lg:col-span-7 lg:row-start-1 order-2 lg:order-1 relative z-20">
            <div ref={wordmarkRef} className="mix-blend-difference select-none">
              <h1 className="hero-wordmark font-display font-extrabold text-[3.5rem] sm:text-[5.75rem] lg:text-[7.5rem] leading-[0.88] tracking-tighter text-text-primary">
                Ansul
                <span className="inline-block text-[1.5rem] sm:text-[2.4rem] lg:text-[3rem] font-sans font-normal italic text-silver ml-1.5">
                  .exe
                </span>
              </h1>
            </div>

            <p className="hero-mantra mt-5 text-xs sm:text-sm tracking-[0.28em] uppercase text-silver">
              DESIGN. DEVELOP. EXPERIMENT.
            </p>

            <div className="mt-8 max-w-md space-y-5">
              <div className="hero-controls text-sm uppercase tracking-[0.16em] text-text-primary font-medium">
                Full Stack Developer
              </div>

              <p className="hero-controls text-base sm:text-lg text-text-secondary font-light leading-relaxed">
                I build web applications, connected systems and AI-powered tools.
              </p>

              <div className="hero-controls pt-2 flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-text-primary text-void text-sm font-medium hover:bg-silver transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => runChoreography()}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Replay Intro</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
