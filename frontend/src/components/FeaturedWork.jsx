import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const MotionDiv = motion.div;

const FeaturedWork = ({ onInspectArchitecture }) => {
  const [selectedId, setSelectedId] = useState(null);
  const selectedProject = PROJECTS.find((p) => p.id === selectedId) || null;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const agro = PROJECTS[0];
  const flood = PROJECTS[1];
  const rest = PROJECTS.slice(2);

  return (
    <section id="work" className="border-b border-hairline bg-obsidian py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-24">
        {/* Section Intro */}
        <div className="max-w-xl space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary leading-tight">
            Systems built to solve real problems.
          </h2>
        </div>

        {/* Featured Exhibit 1: AgroLink AI */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-hairline pt-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs text-text-muted">01 · {agro.year} · {agro.status}</div>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
              AgroLink AI
            </h3>
            <p className="text-text-secondary leading-relaxed">{agro.tagline}</p>
            <div className="pt-3 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setSelectedId(agro.id)}
                className="inline-flex items-center gap-2 text-sm font-medium text-text-primary border-b border-accent pb-1 hover:text-accent transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <a
                href={agro.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-void border border-hairline p-6 sm:p-8 space-y-6">
            <div className="text-xs uppercase tracking-widest text-text-muted">
              Verified Multi-Tier Stack
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div className="border-l border-accent pl-3">
                <div className="text-text-primary font-medium">Web &amp; Mobile</div>
                <div className="text-xs text-text-muted mt-1">React, TypeScript, Expo</div>
              </div>
              <div className="border-l border-hairline-strong pl-3">
                <div className="text-text-primary font-medium">API Layer</div>
                <div className="text-xs text-text-muted mt-1">Node.js, Express, JWT</div>
              </div>
              <div className="border-l border-hairline-strong pl-3">
                <div className="text-text-primary font-medium">Databases</div>
                <div className="text-xs text-text-muted mt-1">Supabase Postgres, Firebase</div>
              </div>
              <div className="border-l border-hairline-strong pl-3">
                <div className="text-text-primary font-medium">Rate Engine</div>
                <div className="text-xs text-text-muted mt-1">Python Flask Service</div>
              </div>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed border-t border-hairline pt-4">
              {agro.contribution}
            </p>
          </div>
        </article>

        {/* Featured Exhibit 2: FloodGuard AI (with genuine repository chart) */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-hairline pt-12">
          <div className="lg:col-span-7 order-2 lg:order-1 bg-void border border-hairline p-4 sm:p-6 space-y-3">
            <img
              src="/projects/floodguard-feature-importance.png"
              alt="XGBoost top 10 environmental risk factors chart from FloodGuardAi repository"
              className="w-full h-auto object-contain"
              loading="lazy"
            />
            <div className="text-xs text-text-muted">
              Feature importance output from the 20-factor ensemble model in FloodGuardAi.
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
            <div className="text-xs text-text-muted">02 · {flood.year} · {flood.status}</div>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
              FloodGuard AI
            </h3>
            <p className="text-text-secondary leading-relaxed">{flood.tagline}</p>
            <p className="text-sm text-text-muted leading-relaxed">{flood.architecture}</p>
            <div className="pt-3 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setSelectedId(flood.id)}
                className="inline-flex items-center gap-2 text-sm font-medium text-text-primary border-b border-accent pb-1 hover:text-accent transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <a
                href={flood.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </article>

        {/* Additional Archive Index */}
        <div className="border-t border-hairline pt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {rest.map((item, idx) => (
            <div key={item.id} className="space-y-3">
              <div className="text-xs text-text-muted">
                0{idx + 3} · {item.year} · {item.status}
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary">{item.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{item.tagline}</p>
              <div className="pt-2 flex items-center gap-5 text-sm">
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="text-text-primary border-b border-hairline-strong hover:border-accent pb-0.5 transition-colors"
                >
                  Details
                </button>
                {item.github && (
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-text-primary inline-flex items-center gap-1"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>Repo</span>
                  </a>
                )}
                {item.live && (
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline inline-flex items-center gap-1"
                  >
                    <span>Live</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Drawer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-void/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedId(null)}
          >
            <MotionDiv
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-3xl bg-obsidian border border-hairline-strong p-6 sm:p-10 my-auto max-h-[88vh] overflow-y-auto space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <div className="text-xs text-accent uppercase tracking-widest mb-1">
                    {selectedProject.status} · {selectedProject.year}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-primary">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close case study"
                  className="p-2 text-text-secondary hover:text-text-primary"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-text-muted mb-1">Problem</h4>
                  <p className="text-text-secondary">{selectedProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-text-muted mb-1">
                    Contribution
                  </h4>
                  <p className="text-text-primary">{selectedProject.contribution}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-text-muted mb-1">
                    Architecture
                  </h4>
                  <p className="text-text-secondary">{selectedProject.architecture}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-text-muted mb-1">
                    Challenges
                  </h4>
                  <p className="text-text-secondary">{selectedProject.challenges}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 bg-void border border-hairline text-xs text-text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-hairline flex flex-wrap gap-4">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void text-xs font-medium hover:bg-accent hover:text-text-primary transition-colors"
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                  </a>
                )}
                {['agrolink-ai', 'floodguard-ai', 'ansul-exe'].includes(selectedProject.id) && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId =
                        selectedProject.id === 'ansul-exe'
                          ? 'ansul-exe-platform'
                          : selectedProject.id;
                      setSelectedId(null);
                      if (onInspectArchitecture) onInspectArchitecture(targetId);
                      document
                        .getElementById('architecture')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-text-primary hover:border-accent text-xs transition-colors"
                  >
                    <span>Trace Architecture</span>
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
