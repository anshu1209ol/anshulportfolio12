import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';

const MotionArticle = motion.article;
const MotionDiv = motion.div;
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Maximize2,
  Sprout,
  Waves,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const EXHIBIT_THEMES = {
  'agrolink-ai': {
    accent: '#22c55e',
    tag: 'AGRICULTURE // MARKET INTELLIGENCE',
    icon: Sprout,
  },
  'floodguard-ai': {
    accent: '#38bdf8',
    tag: 'DISASTER TECH // 20-FACTOR ML',
    icon: Waves,
  },
  'taskflow-ai': {
    accent: '#a78bfa',
    tag: 'CLOUD SYNC // PRODUCTIVITY',
    icon: CheckCircle2,
  },
  'ansul-exe': {
    accent: '#ffb000',
    tag: 'EXHIBITION // FULL-STACK',
    icon: Cpu,
  },
};

const AGRO_CROPS = [
  { name: 'Tomato', avg: '₹40/kg', trend: 'Upward Demand', nearby: '₹38 – ₹45' },
  { name: 'Onion', avg: '₹30/kg', trend: 'Stable Supply', nearby: '₹28 – ₹32' },
  { name: 'Potato', avg: '₹25/kg', trend: 'High Volume', nearby: '₹22 – ₹26' },
];

const ProjectExhibition = ({ onInspectInWorkbench }) => {
  const sectionRef = useRef(null);
  const [activeExhibitId, setActiveExhibitId] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState(AGRO_CROPS[0]);
  const [floodProb, setFloodProb] = useState(0.76);
  const [syncTasks, setSyncTasks] = useState([
    { id: 1, title: 'Firebase Auth & User Scoping', done: true },
    { id: 2, title: 'Firestore Multi-Device Sync', done: true },
    { id: 3, title: 'System Architecture Report', done: false },
  ]);

  const activeProject = PROJECTS.find((p) => p.id === activeExhibitId) || null;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.universe-card', {
        y: 50,
        rotateX: 8,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.universe-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveExhibitId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const severity =
    floodProb < 0.4
      ? { label: 'LOW RISK', color: '#22c55e', alert: false }
      : floodProb <= 0.7
      ? { label: 'MODERATE RISK', color: '#ffb000', alert: false }
      : { label: 'HIGH RISK — ALERT QUEUED', color: '#f43f5e', alert: true };

  const toggleTask = (id) => {
    setSyncTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <section
      id="exhibition"
      ref={sectionRef}
      className="relative border-b border-hairline bg-void py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-amber mb-2">
              02 // Spatial Project Universe
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Select an exhibit to step inside.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-text-secondary max-w-md">
            Each project opens into an expanded interactive experience with verified architecture,
            domain demonstrations, and repository links.
          </p>
        </div>

        {/* Spatial Perspective Grid */}
        <div
          className="universe-grid grid grid-cols-1 md:grid-cols-2 gap-7"
          style={{ perspective: '1200px' }}
        >
          {PROJECTS.map((project, idx) => {
            const theme = EXHIBIT_THEMES[project.id] || EXHIBIT_THEMES['ansul-exe'];
            const Icon = theme.icon;

            return (
              <MotionArticle
                key={project.id}
                layoutId={`exhibit-${project.id}`}
                whileHover={{ y: -6, rotateX: 2, rotateY: idx % 2 === 0 ? -1.5 : 1.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                onClick={() => setActiveExhibitId(project.id)}
                className="universe-card cursor-pointer group relative border border-hairline-strong bg-obsidian p-7 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden"
                style={{
                  boxShadow: `0 24px 60px -28px ${theme.accent}35`,
                }}
              >
                {/* Ambient corner glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                  style={{ backgroundColor: theme.accent }}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border"
                      style={{
                        color: theme.accent,
                        borderColor: `${theme.accent}44`,
                        backgroundColor: `${theme.accent}12`,
                      }}
                    >
                      <Icon size={13} aria-hidden="true" />
                      <span>{theme.tag}</span>
                    </span>
                    <span className="text-text-muted">{project.status}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-primary group-hover:text-white transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed">{project.tagline}</p>

                  {project.id === 'floodguard-ai' && (
                    <div className="border border-hairline bg-void/80 p-2 overflow-hidden">
                      <img
                        src="/projects/floodguard-feature-importance.png"
                        alt="FloodGuard AI feature importance preview"
                        className="w-full h-36 object-cover object-top opacity-85 group-hover:opacity-100 transition-opacity"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 bg-panel border border-hairline font-mono text-[11px] text-text-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-hairline flex items-center justify-between font-mono text-xs">
                    <span style={{ color: theme.accent }} className="inline-flex items-center gap-1.5 font-semibold">
                      <Maximize2 size={13} aria-hidden="true" />
                      <span>Enter Exhibit</span>
                    </span>
                    <span className="text-text-muted">{project.year}</span>
                  </div>
                </div>
              </MotionArticle>
            );
          })}
        </div>
      </div>

      {/* Shared-Element Expanded Exhibit Modal */}
      <AnimatePresence>
        {activeProject && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-void/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setActiveExhibitId(null)}
          >
            <MotionDiv
              layoutId={`exhibit-${activeProject.id}`}
              className="relative w-full max-w-5xl bg-obsidian border border-hairline-strong p-6 sm:p-10 my-auto max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const theme = EXHIBIT_THEMES[activeProject.id] || EXHIBIT_THEMES['ansul-exe'];
                return (
                  <div className="space-y-8">
                    {/* Top Bar */}
                    <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                      <div>
                        <div
                          className="font-mono text-xs uppercase tracking-widest mb-2"
                          style={{ color: theme.accent }}
                        >
                          {theme.tag} · {activeProject.status} ({activeProject.year})
                        </div>
                        <h3 className="text-2xl sm:text-4xl font-display font-bold text-text-primary">
                          {activeProject.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveExhibitId(null)}
                        aria-label="Close exhibit"
                        className="p-2 border border-hairline bg-panel text-text-primary hover:border-signal-rose"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {/* Problem / Objective / Architecture / Challenges */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      <div className="border border-hairline bg-panel/50 p-5 space-y-2">
                        <div className="font-mono text-[10px] uppercase text-signal-amber">
                          Problem &amp; Objective
                        </div>
                        <p className="text-text-secondary leading-relaxed">{activeProject.problem}</p>
                        <p className="text-text-primary leading-relaxed">{activeProject.objective}</p>
                      </div>
                      <div className="border border-hairline bg-panel/50 p-5 space-y-2">
                        <div className="font-mono text-[10px] uppercase text-signal-cyan">
                          Architecture &amp; Decisions
                        </div>
                        <p className="text-text-secondary leading-relaxed">
                          {activeProject.architecture}
                        </p>
                        <p className="text-text-muted leading-relaxed">{activeProject.challenges}</p>
                      </div>
                    </div>

                    {/* Domain-Specific Interactive Exhibit */}
                    {activeProject.id === 'agrolink-ai' && (
                      <div className="border border-signal-emerald/40 bg-panel/60 p-5 space-y-4">
                        <div className="font-mono text-xs text-signal-emerald uppercase">
                          Interactive Demo // Flask Rate Endpoint (`ai-engine/app.py`)
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {AGRO_CROPS.map((crop) => (
                            <button
                              key={crop.name}
                              type="button"
                              onClick={() => setSelectedCrop(crop)}
                              className={`px-3 py-1.5 font-mono text-xs border ${
                                selectedCrop.name === crop.name
                                  ? 'bg-signal-emerald text-void border-signal-emerald font-semibold'
                                  : 'bg-obsidian text-text-secondary border-hairline'
                              }`}
                            >
                              {crop.name}
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-3 gap-4 font-mono text-xs bg-obsidian p-4 border border-hairline">
                          <div>
                            <div className="text-text-muted text-[10px]">BASE RATE</div>
                            <div className="text-signal-emerald font-semibold text-base">
                              {selectedCrop.avg}
                            </div>
                          </div>
                          <div>
                            <div className="text-text-muted text-[10px]">TREND</div>
                            <div className="text-text-primary">{selectedCrop.trend}</div>
                          </div>
                          <div>
                            <div className="text-text-muted text-[10px]">NEARBY RANGE</div>
                            <div className="text-signal-amber">{selectedCrop.nearby}</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeProject.id === 'floodguard-ai' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center border border-signal-cyan/40 bg-panel/60 p-5">
                        <div className="space-y-3">
                          <div className="font-mono text-xs text-signal-cyan uppercase">
                            Risk Threshold Simulator (`calculate_severity()`)
                          </div>
                          <div className="font-mono text-sm font-semibold" style={{ color: severity.color }}>
                            {(floodProb * 100).toFixed(0)}% · {severity.label}
                          </div>
                          <input
                            type="range"
                            min="0.1"
                            max="0.95"
                            step="0.05"
                            value={floodProb}
                            onChange={(e) => setFloodProb(parseFloat(e.target.value))}
                            className="w-full accent-signal-cyan"
                          />
                          {severity.alert && (
                            <div className="flex items-center gap-2 font-mono text-xs text-signal-rose">
                              <AlertTriangle size={14} />
                              <span>BackgroundTasks queues `send_email_alert()` stub.</span>
                            </div>
                          )}
                        </div>
                        <div className="border border-hairline bg-void p-2">
                          <img
                            src="/projects/floodguard-feature-importance.png"
                            alt="FloodGuard AI feature importance chart"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                    )}

                    {activeProject.id === 'taskflow-ai' && (
                      <div className="border border-signal-violet/40 bg-panel/60 p-5 space-y-3">
                        <div className="font-mono text-xs text-signal-violet uppercase">
                          Task State Preview (Source Verification Pending)
                        </div>
                        <div className="space-y-2">
                          {syncTasks.map((task) => (
                            <button
                              key={task.id}
                              type="button"
                              onClick={() => toggleTask(task.id)}
                              className="w-full flex items-center gap-3 px-3 py-2 bg-obsidian border border-hairline text-left text-xs"
                            >
                              <CheckCircle2
                                size={14}
                                className={task.done ? 'text-signal-violet' : 'text-text-muted'}
                              />
                              <span className={task.done ? 'line-through text-text-muted' : 'text-text-primary'}>
                                {task.title}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tech + Actions */}
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-panel border border-hairline font-mono text-xs text-text-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-hairline flex flex-wrap gap-3">
                      {activeProject.github && (
                        <a
                          href={activeProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong bg-panel text-text-primary hover:border-signal-cyan font-mono text-xs"
                        >
                          <Github size={14} />
                          <span>Source Repository</span>
                        </a>
                      )}
                      {activeProject.live && (
                        <a
                          href={activeProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-signal-amber text-void font-mono text-xs font-semibold"
                        >
                          <span>Live Site</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {['agrolink-ai', 'floodguard-ai', 'ansul-exe'].includes(activeProject.id) && (
                        <button
                          type="button"
                          onClick={() => {
                            const wbId =
                              activeProject.id === 'ansul-exe'
                                ? 'ansul-exe-platform'
                                : activeProject.id;
                            setActiveExhibitId(null);
                            if (onInspectInWorkbench) onInspectInWorkbench(wbId);
                            document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 border border-signal-cyan text-signal-cyan hover:bg-signal-cyan hover:text-void font-mono text-xs transition-colors"
                        >
                          <span>Open in Systems Workbench</span>
                          <ArrowUpRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectExhibition;
