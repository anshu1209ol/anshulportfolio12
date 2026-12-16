import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Maximize2,
  RotateCw,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const MotionDiv = motion.div;

const DECK_ACCENTS = {
  'agrolink-ai': { bg: '#0e1713', border: '#22c55e', label: 'EX-01' },
  'floodguard-ai': { bg: '#0c151b', border: '#38bdf8', label: 'EX-02' },
  'taskflow-ai': { bg: '#13111c', border: '#a78bfa', label: 'EX-03' },
  'ansul-exe': { bg: '#18120e', border: '#e86a42', label: 'EX-04' },
};

const FeaturedWork = ({ onInspectArchitecture }) => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 50 });
  const [expandedId, setExpandedId] = useState(null);

  const currentProject = PROJECTS[activeIndex];
  const currentAccent = DECK_ACCENTS[currentProject.id] || DECK_ACCENTS['ansul-exe'];
  const expandedProject = PROJECTS.find((p) => p.id === expandedId) || null;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.deck-stage', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.deck-stage',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && expandedId) {
        setExpandedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedId]);

  const selectCard = (idx) => {
    setFlipped(false);
    setActiveIndex((idx + PROJECTS.length) % PROJECTS.length);
  };

  const handleCardPointerMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 10,
      ry: (nx - 0.5) * 12,
      lx: nx * 100,
      ly: ny * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, lx: 50, ly: 50 });

  const handleCardKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectCard(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectCard(activeIndex - 1);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      setFlipped((p) => !p);
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-b border-hairline py-24 sm:py-32 transition-colors duration-700"
      style={{ backgroundColor: currentAccent.bg }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Header & Deck Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-warm font-medium">
              Collectible Project Deck
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Interactive 3D Flash Cards.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => selectCard(activeIndex - 1)}
              aria-label="Previous project card"
              className="p-2.5 border border-hairline-strong bg-void/60 text-text-primary hover:border-cool transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="font-mono text-xs text-text-secondary px-2">
              0{activeIndex + 1} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => selectCard(activeIndex + 1)}
              aria-label="Next project card"
              className="p-2.5 border border-hairline-strong bg-void/60 text-text-primary hover:border-cool transition-colors"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Deck Selector Pills */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select project card">
          {PROJECTS.map((proj, idx) => {
            const active = idx === activeIndex;
            const acc = DECK_ACCENTS[proj.id] || DECK_ACCENTS['ansul-exe'];
            return (
              <button
                key={proj.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => selectCard(idx)}
                className={`px-3.5 py-2 text-xs font-mono border transition-all ${
                  active
                    ? 'bg-void text-text-primary border-hairline-strong'
                    : 'bg-void/40 text-text-muted border-hairline hover:text-text-primary'
                }`}
                style={active ? { borderColor: acc.border } : undefined}
              >
                <span className="mr-2 opacity-60">{acc.label}</span>
                <span>{proj.title.split(' — ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Collectible Card Stage */}
        <div className="deck-stage grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 perspective-1200">
            <MotionDiv
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) selectCard(activeIndex + 1);
                else if (info.offset.x > 60) selectCard(activeIndex - 1);
              }}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={resetTilt}
              onKeyDown={handleCardKeyDown}
              tabIndex={0}
              role="button"
              aria-label={`${currentProject.title} flash card. Press Space or Enter to flip, or left/right arrows to switch cards.`}
              onClick={() => setFlipped((p) => !p)}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${flipped ? 180 + tilt.ry : tilt.ry}deg)`,
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="preserve-3d relative w-full min-h-[430px] sm:min-h-[460px] cursor-grab active:cursor-grabbing select-none"
            >
              {/* FRONT FACE */}
              <div
                className="backface-hidden absolute inset-0 border border-hairline-strong bg-obsidian p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
                style={{ borderColor: `${currentAccent.border}55` }}
              >
                {/* Dynamic pointer sheen */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(360px circle at ${tilt.lx}% ${tilt.ly}%, rgba(255,255,255,0.09), transparent 65%)`,
                  }}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span style={{ color: currentAccent.border }}>{currentAccent.label}</span>
                    <span className="text-text-muted">{currentProject.year}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-primary">
                    {currentProject.title}
                  </h3>

                  {currentProject.id === 'floodguard-ai' ? (
                    <div className="border border-hairline bg-void p-2 overflow-hidden">
                      <img
                        src="/projects/floodguard-feature-importance.png"
                        alt="FloodGuard AI XGBoost feature importance chart"
                        className="w-full h-40 object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="border border-hairline bg-void/70 p-4 space-y-2">
                      <div className="text-[11px] font-mono uppercase text-text-muted">
                        Verified Architecture
                      </div>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {currentProject.architecture}
                      </p>
                    </div>
                  )}

                  <p className="text-sm text-text-secondary leading-relaxed">
                    {currentProject.tagline}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-hairline flex items-center justify-between text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-text-secondary">
                    <RotateCw size={13} aria-hidden="true" />
                    <span>Click or Space to flip card</span>
                  </span>
                  <span style={{ color: currentAccent.border }}>{currentProject.status}</span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="backface-hidden rotate-y-180 absolute inset-0 border border-hairline-strong bg-panel p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
                style={{ borderColor: `${currentAccent.border}80` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span style={{ color: currentAccent.border }}>
                      {currentAccent.label} // SPEC SHEET
                    </span>
                    <span className="text-text-muted">{currentProject.status}</span>
                  </div>

                  <div>
                    <div className="text-[11px] font-mono uppercase text-text-muted mb-1">
                      Contribution
                    </div>
                    <p className="text-sm text-text-primary leading-relaxed">
                      {currentProject.contribution}
                    </p>
                  </div>

                  <div>
                    <div className="text-[11px] font-mono uppercase text-text-muted mb-2">
                      Verified Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-void border border-hairline font-mono text-xs text-text-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-3">
                    {currentProject.github && (
                      <a
                        href={currentProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-void border border-hairline hover:border-cool text-xs text-text-primary"
                      >
                        <Github size={13} />
                        <span>Repository</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setExpandedId(currentProject.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-text-primary text-void hover:bg-warm hover:text-text-primary text-xs font-medium transition-colors"
                    >
                      <Maximize2 size={13} />
                      <span>Full Case Study</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="font-mono text-xs text-text-muted hover:text-text-primary"
                  >
                    Flip Back
                  </button>
                </div>
              </div>
            </MotionDiv>
          </div>

          {/* Right Column: Contextual Deck Summary & Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="font-mono text-xs text-text-muted">
                Swipe, drag, or use ← / → keys to cycle deck
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary">
                {currentProject.title.split(' — ')[0]}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {currentProject.problem}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setFlipped((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong bg-void/60 text-text-primary hover:border-cool text-xs font-mono transition-colors"
              >
                <RotateCw size={13} />
                <span>{flipped ? 'Show Front' : 'Flip Card'}</span>
              </button>

              <button
                type="button"
                onClick={() => setExpandedId(currentProject.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void hover:bg-warm hover:text-text-primary text-xs font-medium transition-colors"
              >
                <span>Expand Case Study</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Case Study Modal */}
      <AnimatePresence>
        {expandedProject && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-void/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setExpandedId(null)}
          >
            <MotionDiv
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              className="w-full max-w-3xl bg-obsidian border border-hairline-strong p-6 sm:p-10 my-auto max-h-[88vh] overflow-y-auto space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <div className="text-xs font-mono text-warm uppercase mb-1">
                    {expandedProject.status} · {expandedProject.year}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-primary">
                    {expandedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedId(null)}
                  aria-label="Close case study"
                  className="p-2 text-text-secondary hover:text-text-primary"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <div>
                  <h4 className="text-xs font-mono uppercase text-text-muted mb-1">Problem</h4>
                  <p className="text-text-secondary">{expandedProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-text-muted mb-1">Contribution</h4>
                  <p className="text-text-primary">{expandedProject.contribution}</p>
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-text-muted mb-1">Architecture</h4>
                  <p className="text-text-secondary">{expandedProject.architecture}</p>
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-text-muted mb-1">Challenges</h4>
                  <p className="text-text-secondary">{expandedProject.challenges}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-wrap gap-3">
                {expandedProject.github && (
                  <a
                    href={expandedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void text-xs font-medium hover:bg-cool transition-colors"
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                  </a>
                )}
                {expandedProject.live && (
                  <a
                    href={expandedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-text-primary hover:border-warm text-xs"
                  >
                    <span>Live Site</span>
                    <ExternalLink size={13} />
                  </a>
                )}
                {['agrolink-ai', 'floodguard-ai', 'ansul-exe'].includes(expandedProject.id) && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId =
                        expandedProject.id === 'ansul-exe'
                          ? 'ansul-exe-platform'
                          : expandedProject.id;
                      setExpandedId(null);
                      if (onInspectArchitecture) onInspectArchitecture(targetId);
                      document
                        .getElementById('architecture')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-cool text-cool hover:bg-cool hover:text-void text-xs font-mono transition-colors"
                  >
                    <span>Trace in Architecture Stage</span>
                    <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedWork;
