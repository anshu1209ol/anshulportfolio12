import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Compass, FileText, FlaskConical, Layers, RotateCcw } from 'lucide-react';
import profilePic from '../assets/Anshul.png';

const ProcessSculpture = lazy(() => import('./ProcessSculpture'));

const PORTAL_CARDS = [
  {
    id: 'portal-agrolink',
    title: 'AgroLink AI',
    meta: 'Case Study →',
    to: '/projects/agrolink-ai',
    icon: Layers,
    accent: 'text-warm',
    pos: 'lg:top-[16%] lg:right-[3%]',
    depth: 18,
    delay: '0s',
  },
  {
    id: 'portal-lab',
    title: 'Innovation Lab',
    meta: 'Experiments →',
    to: '/lab',
    icon: FlaskConical,
    accent: 'text-cool',
    pos: 'lg:bottom-[21%] lg:right-[4%]',
    depth: 26,
    delay: '1.5s',
  },
  {
    id: 'portal-playground',
    title: 'Playground',
    meta: '3D, Sort & Motion →',
    to: '/playground',
    icon: Compass,
    accent: 'text-text-primary',
    pos: 'lg:top-[13%] lg:left-[38%]',
    depth: 14,
    delay: '0.8s',
  },
  {
    id: 'portal-about',
    title: 'About & Résumé',
    meta: 'B.Tech IT · 2024–2028 →',
    to: '/about',
    icon: FileText,
    accent: 'text-warm',
    pos: 'lg:bottom-[10%] lg:left-[34%]',
    depth: 22,
    delay: '2.2s',
  },
];

const Hero = ({ onReplayIntro }) => {
  const rootRef = useRef(null);
  const wordmarkRef = useRef(null);
  const cardsContainerRef = useRef(null);

  const shouldPlayOnMount = () => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return false;
    return !sessionStorage.getItem('ansul_intro_seen');
  };

  const [introPlaying, setIntroPlaying] = useState(shouldPlayOnMount);
  const [phase, setPhase] = useState(() => (shouldPlayOnMount() ? 'spark' : 'resting'));
  const [spot, setSpot] = useState({ x: 50, y: 45 });
  const timelineRef = useRef(null);

  const startTimeline = () => {
    if (timelineRef.current) timelineRef.current.kill();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setPhase('resting');
          setIntroPlaying(false);
          sessionStorage.setItem('ansul_intro_seen', '1');
        },
      });

      gsap.set('.hero-mantra', { opacity: 0, y: 12 });
      gsap.set('.hero-wordmark', { opacity: 0, yPercent: 25 });
      gsap.set('.hero-photo-layer', { opacity: 0, clipPath: 'inset(16% 0% 16% 0%)' });
      gsap.set('.hero-controls', { opacity: 0, y: 16 });
      gsap.set('.hero-glass-card', { opacity: 0, scale: 0.92, y: 16 });

      tl.call(() => setPhase('assemble'), null, 0.45)
        .call(() => setPhase('dissolve'), null, 1.45)
        .to('.hero-wordmark', { opacity: 1, yPercent: 0, duration: 0.65, ease: 'power4.out' }, 1.45)
        .to('.hero-mantra', { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 1.6)
        .call(() => setPhase('resting'), null, 2.05)
        .to(
          '.hero-photo-layer',
          { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power3.out' },
          2.05
        )
        .to(
          '.hero-controls',
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out' },
          2.12
        )
        .to(
          '.hero-glass-card',
          { opacity: 1, scale: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
          2.2
        );

      timelineRef.current = tl;
    }, rootRef);

    return ctx;
  };

  useEffect(() => {
    let ctx;
    if (shouldPlayOnMount()) {
      ctx = startTimeline();
    }
    return () => {
      if (timelineRef.current) timelineRef.current.kill();
      if (ctx) ctx.revert();
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || isTouch) return;

    const xToWord = wordmarkRef.current
      ? gsap.quickTo(wordmarkRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
      : null;

    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      if (xToWord) xToWord(nx * -18);

      if (cardsContainerRef.current) {
        const cards = cardsContainerRef.current.querySelectorAll('.hero-glass-parallax');
        cards.forEach((card) => {
          const d = Number(card.getAttribute('data-depth') || 15);
          gsap.to(card, {
            x: nx * d,
            y: ny * d,
            duration: 0.8,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        });
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const handleSectionPointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const skipIntro = () => {
    if (timelineRef.current) timelineRef.current.kill();
    setPhase('resting');
    setIntroPlaying(false);
    sessionStorage.setItem('ansul_intro_seen', '1');
    gsap.set('.hero-wordmark, .hero-mantra, .hero-photo-layer, .hero-controls, .hero-glass-card', {
      clearProps: 'all',
      opacity: 1,
    });
  };

  return (
    <section
      id="top"
      ref={rootRef}
      onPointerMove={handleSectionPointer}
      className="relative min-h-screen flex items-center bg-void pt-20 pb-16 overflow-hidden border-b border-hairline"
    >
      <Suspense fallback={null}>
        <ProcessSculpture phase={phase} />
      </Suspense>

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(540px circle at ${spot.x}% ${spot.y}%, rgba(232,106,66,0.12), rgba(45,212,191,0.08) 40%, rgba(11,11,13,0.82) 78%)`,
        }}
      />

      {introPlaying && (
        <button
          type="button"
          onClick={skipIntro}
          className="fixed bottom-6 right-6 z-50 px-4 py-2 border border-hairline-strong bg-void/90 text-text-secondary hover:text-text-primary text-xs tracking-wider uppercase transition-colors"
        >
          Skip Intro
        </button>
      )}

      <div ref={cardsContainerRef} className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-start-6 lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="hero-photo-layer relative w-full max-w-[400px] aspect-[3/3.8] overflow-hidden">
              <img
                src={profilePic}
                alt="Ansul — Full Stack Developer"
                className="w-full h-full object-cover object-top contrast-[1.04] saturate-[1.06]"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 72% 80% at 50% 42%, #000 50%, rgba(0,0,0,0.45) 75%, transparent 98%)',
                  maskImage:
                    'radial-gradient(ellipse 72% 80% at 50% 42%, #000 50%, rgba(0,0,0,0.45) 75%, transparent 98%)',
                }}
                loading="eager"
              />
            </div>
          </div>

          <div className="lg:col-start-1 lg:col-span-6 lg:row-start-1 order-2 lg:order-1 relative z-20">
            <div ref={wordmarkRef} className="select-none">
              <h1 className="hero-wordmark font-display font-extrabold text-[3.4rem] sm:text-[5.5rem] lg:text-[7rem] leading-[0.88] tracking-tighter">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e86a42] via-[#f4f2ed] to-[#2dd4bf]">
                  Ansul
                </span>
                <span className="inline-block text-[1.45rem] sm:text-[2.3rem] lg:text-[2.8rem] font-sans font-medium italic text-cool ml-1.5">
                  .exe
                </span>
              </h1>
            </div>

            <p className="hero-mantra mt-4 text-xs sm:text-sm tracking-[0.26em] uppercase text-text-secondary">
              DESIGN. DEVELOP. EXPERIMENT.
            </p>

            <div className="mt-7 max-w-md space-y-4">
              <div className="hero-controls text-sm uppercase tracking-[0.16em] text-warm font-medium">
                Full Stack Developer
              </div>

              <p className="hero-controls text-base sm:text-lg text-text-secondary font-light leading-relaxed">
                I build web applications, connected systems and AI-powered tools.
              </p>

              <div className="hero-controls pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-warm to-[#d9532f] text-void text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </Link>

                <Link
                  to="/workbench"
                  className="text-sm text-text-secondary hover:text-cool border-b border-hairline-strong pb-1 transition-colors"
                >
                  Open Workbench
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    if (onReplayIntro) onReplayIntro();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-muted hover:text-cool transition-colors"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          </div>

          {/* Floating Glass Portal Cards */}
          <div className="order-3 lg:contents grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 lg:pt-0">
            {PORTAL_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.id}
                  to={card.to}
                  data-depth={card.depth}
                  style={{ animationDelay: card.delay }}
                  className={`hero-glass-card hero-glass-parallax lg:absolute ${card.pos} z-20 animate-float-slow group px-4 py-3 rounded-xl bg-white/[0.045] backdrop-blur-md border border-white/[0.12] hover:border-cool/50 transition-colors flex items-center justify-between gap-4 min-w-[205px] shadow-xl`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-white/[0.05] ${card.accent}`}>
                      <Icon size={15} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-text-primary group-hover:text-cool transition-colors">
                        {card.title}
                      </div>
                      <div className="text-[11px] text-text-muted">{card.meta}</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-text-muted group-hover:text-text-primary transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
