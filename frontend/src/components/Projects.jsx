import React, { useState } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const STATUS_FILTERS = ['All', 'Completed', 'Research / Demo', 'Prototype / Demo', 'Verification Pending'];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(PROJECTS[0].id);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.status === filter);

  return (
    <section id="projects" className="border-b border-rule bg-paper">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-vermilion mb-2">
              02 // Selected Case Studies
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink">
              Projects &amp; Engineering Builds
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by status">
            {STATUS_FILTERS.map((status) => {
              const active = filter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 font-mono text-xs border transition-colors ${
                    active
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-elevated text-ink-secondary border-rule hover:border-ink hover:text-ink'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {visibleProjects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <article
                key={project.id}
                className="border border-rule bg-elevated transition-colors"
              >
                <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="text-ink-muted">0{index + 1}</span>
                      <span
                        className={`px-2 py-0.5 border ${
                          project.status === 'Completed'
                            ? 'border-olive/40 text-olive bg-olive/5'
                            : 'border-cobalt/40 text-cobalt bg-cobalt/5'
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="text-ink-muted">{project.year}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-ink">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-ink-secondary">{project.tagline}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-rule bg-paper text-ink hover:border-ink font-mono text-xs transition-colors"
                      >
                        <Github size={14} aria-hidden="true" />
                        <span>Repository</span>
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-cobalt text-cobalt bg-paper hover:bg-cobalt hover:text-paper font-mono text-xs transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-ink text-paper hover:bg-cobalt font-mono text-xs transition-colors"
                    >
                      <span>{isExpanded ? 'Hide Spec' : 'Read Case Study'}</span>
                      {isExpanded ? (
                        <ChevronUp size={14} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={14} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Tech Stack Row */}
                <div className="px-5 sm:px-6 pb-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-0.5 bg-surface border border-rule font-mono text-xs text-ink-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Expanded Case Study Details */}
                {isExpanded && (
                  <div className="border-t border-rule bg-paper/70 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-vermilion mb-1.5">
                        Problem &amp; Objective
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed mb-3">
                        {project.problem}
                      </p>
                      <p className="text-sm text-ink leading-relaxed">{project.objective}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-cobalt mb-1.5">
                        Contribution &amp; Architecture
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed mb-3">
                        {project.contribution}
                      </p>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {project.architecture}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1.5">
                        Engineering Challenges
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {project.challenges}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
