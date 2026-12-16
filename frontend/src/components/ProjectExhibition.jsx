import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, CheckCircle2, ExternalLink, Github, Sprout, Waves } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const AGRO_CROPS = [
  { name: 'Tomato', avg: '₹40/kg', trend: 'Upward Demand', nearby: '₹38 – ₹45' },
  { name: 'Onion', avg: '₹30/kg', trend: 'Stable Supply', nearby: '₹28 – ₹32' },
  { name: 'Potato', avg: '₹25/kg', trend: 'High Volume', nearby: '₹22 – ₹26' },
];

const ProjectExhibition = () => {
  const sectionRef = useRef(null);
  const [selectedCrop, setSelectedCrop] = useState(AGRO_CROPS[0]);
  const [floodProb, setFloodProb] = useState(0.76);
  const [syncTasks, setSyncTasks] = useState([
    { id: 1, title: 'Auth & Firestore Rules', done: true },
    { id: 2, title: 'Multi-Device Listener Sync', done: true },
    { id: 3, title: 'System Design Report', done: false },
  ]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.exhibit-panel').forEach((panel) => {
        gsap.from(panel, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: panel,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const severity =
    floodProb < 0.4
      ? { label: 'LOW RISK', color: 'text-signal-emerald', border: 'border-signal-emerald/40', alert: false }
      : floodProb <= 0.7
      ? { label: 'MODERATE RISK', color: 'text-signal-amber', border: 'border-signal-amber/40', alert: false }
      : { label: 'HIGH RISK — ALERT QUEUED', color: 'text-signal-rose', border: 'border-signal-rose/50', alert: true };

  const toggleTask = (id) => {
    setSyncTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <section id="exhibition" ref={sectionRef} className="border-b border-hairline bg-void py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-amber mb-2">
              02 // Curated Project Exhibition
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Dedicated worlds for each build.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-text-secondary max-w-md">
            Each exhibit pairs verified repository architecture with an interactive demonstration of
            the domain logic inside.
          </p>
        </div>

        {/* Exhibit 01: AgroLink AI */}
        <article className="exhibit-panel border border-signal-emerald/30 bg-obsidian overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-signal-emerald/15 text-signal-emerald border border-signal-emerald/30">
                  <Sprout size={13} aria-hidden="true" />
                  <span>EXHIBIT 01 // {PROJECTS[0].status}</span>
                </span>
                <span className="text-text-muted">{PROJECTS[0].year}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-display font-bold text-text-primary">
                {PROJECTS[0].title}
              </h3>

              <p className="text-text-secondary leading-relaxed">{PROJECTS[0].tagline}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-hairline text-sm">
                <div>
                  <div className="font-mono text-[10px] uppercase text-signal-emerald mb-1">
                    Verified Architecture
                  </div>
                  <p className="text-text-secondary">{PROJECTS[0].architecture}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-signal-amber mb-1">
                    Engineering Focus
                  </div>
                  <p className="text-text-secondary">{PROJECTS[0].challenges}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {PROJECTS[0].tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 bg-panel border border-hairline font-mono text-xs text-text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={PROJECTS[0].github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-signal-emerald text-void font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>Inspect AgroLink Repository</span>
                </a>
              </div>
            </div>

            {/* Interactive Market Rate Explorer (mirrors ai-engine/app.py) */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-hairline bg-panel/60 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-signal-emerald mb-1">
                  Interactive Demo // Flask Rate Endpoint
                </div>
                <p className="text-xs text-text-muted mb-4">
                  Mirrors `MARKET_RATES` logic in `ai-engine/app.py`. Select a crop:
                </p>

                <div className="flex gap-2 mb-5">
                  {AGRO_CROPS.map((crop) => (
                    <button
                      key={crop.name}
                      type="button"
                      onClick={() => setSelectedCrop(crop)}
                      className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
                        selectedCrop.name === crop.name
                          ? 'bg-signal-emerald text-void border-signal-emerald font-semibold'
                          : 'bg-obsidian text-text-secondary border-hairline hover:border-signal-emerald/50'
                      }`}
                    >
                      {crop.name}
                    </button>
                  ))}
                </div>

                <div className="border border-hairline bg-obsidian p-4 space-y-3 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-text-muted">BASE RATE</span>
                    <span className="text-signal-emerald font-semibold text-base">
                      {selectedCrop.avg}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">TREND</span>
                    <span className="text-text-primary">{selectedCrop.trend}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">NEARBY RANGE</span>
                    <span className="text-signal-amber">{selectedCrop.nearby}</span>
                  </div>
                </div>
              </div>

              <div className="font-mono text-[11px] text-text-muted border-t border-hairline pt-3">
                Active DB: Supabase PostgreSQL (`profiles`) + Firebase Admin fallback.
              </div>
            </div>
          </div>
        </article>

        {/* Exhibit 02: FloodGuard AI */}
        <article className="exhibit-panel border border-signal-cyan/30 bg-obsidian overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-signal-cyan/15 text-signal-cyan border border-signal-cyan/30">
                  <Waves size={13} aria-hidden="true" />
                  <span>EXHIBIT 02 // {PROJECTS[1].status}</span>
                </span>
                <span className="text-text-muted">{PROJECTS[1].year}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-display font-bold text-text-primary">
                {PROJECTS[1].title}
              </h3>

              <p className="text-text-secondary leading-relaxed">{PROJECTS[1].tagline}</p>

              {/* Interactive Severity Threshold Simulator */}
              <div className={`border p-4 bg-panel/70 space-y-3 ${severity.border}`}>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-text-muted">RISK PROBABILITY SIMULATOR</span>
                  <span className={`font-semibold ${severity.color}`}>
                    {(floodProb * 100).toFixed(0)}% · {severity.label}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.95"
                  step="0.05"
                  value={floodProb}
                  onChange={(e) => setFloodProb(parseFloat(e.target.value))}
                  aria-label="Simulate flood probability threshold"
                  className="w-full accent-signal-cyan cursor-pointer"
                />
                <div className="flex items-center gap-2 font-mono text-[11px] text-text-secondary">
                  {severity.alert ? (
                    <>
                      <AlertTriangle size={14} className="text-signal-rose shrink-0" />
                      <span>FastAPI BackgroundTasks queues `send_email_alert()` stub (&gt; 0.70).</span>
                    </>
                  ) : (
                    <span>Thresholds from `calculate_severity()` in `backend/main.py`.</span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {PROJECTS[1].tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 bg-panel border border-hairline font-mono text-xs text-text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div>
                <a
                  href={PROJECTS[1].github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-signal-cyan text-void font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>Inspect FloodGuardAi Repository</span>
                </a>
              </div>
            </div>

            {/* Genuine Repository Chart */}
            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-hairline bg-panel/50 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-signal-cyan">
                Genuine Artifact // `images/feature_importance.png`
              </div>
              <div className="border border-hairline bg-void p-2 overflow-hidden">
                <img
                  src="/projects/floodguard-feature-importance.png"
                  alt="XGBoost top 10 environmental risk factors chart from FloodGuardAi repository"
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
              <p className="font-mono text-[11px] text-text-muted">
                Actual feature-importance output from the 20-factor Scikit-learn / XGBoost ensemble
                model in `FloodGuardAi`.
              </p>
            </div>
          </div>
        </article>

        {/* Exhibit 03 & 04 Split Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* TaskFlow */}
          <article className="exhibit-panel border border-signal-violet/30 bg-obsidian p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="px-2.5 py-1 bg-signal-violet/15 text-signal-violet border border-signal-violet/30">
                  EXHIBIT 03 // {PROJECTS[2].status}
                </span>
                <span className="text-text-muted">{PROJECTS[2].year}</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary">
                {PROJECTS[2].title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{PROJECTS[2].tagline}</p>

              {/* Interactive Task Sync Demo */}
              <div className="border border-hairline bg-panel/60 p-4 space-y-2">
                <div className="font-mono text-[10px] uppercase text-signal-violet mb-2">
                  Interactive State Preview
                </div>
                {syncTasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center gap-3 px-3 py-2 bg-obsidian border border-hairline hover:border-signal-violet/50 text-left text-xs transition-colors"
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

            <div className="font-mono text-xs text-text-muted border-t border-hairline pt-4">
              Source code verification pending — not yet published to public GitHub.
            </div>
          </article>

          {/* Ansul.exe Platform */}
          <article className="exhibit-panel border border-signal-amber/30 bg-obsidian p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="px-2.5 py-1 bg-signal-amber/15 text-signal-amber border border-signal-amber/30">
                  EXHIBIT 04 // {PROJECTS[3].status}
                </span>
                <span className="text-text-muted">{PROJECTS[3].year}</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary">
                {PROJECTS[3].title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{PROJECTS[3].tagline}</p>
              <p className="text-xs text-text-muted leading-relaxed">{PROJECTS[3].architecture}</p>
              <div className="flex flex-wrap gap-2">
                {PROJECTS[3].tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 bg-panel border border-hairline font-mono text-xs text-text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-hairline">
              <a
                href={PROJECTS[3].github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-hairline bg-panel text-text-primary hover:border-signal-amber font-mono text-xs transition-colors"
              >
                <Github size={14} aria-hidden="true" />
                <span>Repository</span>
              </a>
              <a
                href={PROJECTS[3].live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-signal-amber text-void font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Live Production</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ProjectExhibition;
