import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useRouteMeta } from '../lib/useRouteMeta';

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useRouteMeta(
    project ? project.title.split(' — ')[0] : 'Project Not Found',
    project ? project.tagline : 'Project case study on Ansul.exe.'
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-void pt-28 pb-24 px-5 text-center space-y-4">
        <h1 className="text-3xl font-display font-bold text-text-primary">Project Not Found</h1>
        <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-cool">
          <ArrowLeft size={15} />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft size={14} />
          <span>All Projects</span>
        </Link>

        {/* Project Hero Header */}
        <div
          className="border-b border-hairline pb-10 space-y-5"
          style={{ borderBottomColor: `${project.accent}44` }}
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span style={{ color: project.accent }}>{project.category}</span>
            <span className="text-text-muted">· {project.status}</span>
            <span className="text-text-muted">· {project.year}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-text-primary leading-tight">
            {project.title}
          </h1>

          <p className="text-lg text-text-secondary leading-relaxed max-w-3xl">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void text-xs font-semibold hover:bg-cool transition-colors"
              >
                <Github size={14} />
                <span>Repository</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-text-primary hover:border-warm text-xs"
              >
                <span>Live Site</span>
                <ExternalLink size={13} />
              </a>
            )}
            {project.workbenchId && (
              <Link
                to={`/workbench?project=${project.workbenchId}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-cool text-cool hover:bg-cool hover:text-void text-xs font-mono transition-colors"
              >
                <span>Inspect in Workbench</span>
                <ArrowUpRight size={14} />
              </Link>
            )}
          </div>
        </div>

        {/* Genuine Screenshot if available */}
        {project.screenshot && (
          <div className="border border-hairline bg-obsidian p-4 space-y-2">
            <img
              src={project.screenshot}
              alt={`${project.title} verified artifact`}
              className="w-full h-auto"
            />
            <div className="text-xs font-mono text-text-muted">
              Verified artifact from project repository.
            </div>
          </div>
        )}

        {/* Structured Case Study Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed">
          <div className="border border-hairline bg-obsidian p-6 space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-warm">
              Why It Was Created
            </h2>
            <p className="text-text-secondary">{project.whyCreated}</p>
            <div className="pt-2 text-xs text-text-muted">
              Intended users: {project.intendedUsers}
            </div>
          </div>

          <div className="border border-hairline bg-obsidian p-6 space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-cool">
              Problem &amp; Objective
            </h2>
            <p className="text-text-secondary">{project.problem}</p>
            <p className="text-text-primary pt-1">{project.objective}</p>
          </div>

          <div className="border border-hairline bg-obsidian p-6 space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              My Contribution &amp; Architecture
            </h2>
            <p className="text-text-primary">{project.contribution}</p>
            <p className="text-text-secondary pt-1">{project.architecture}</p>
          </div>

          <div className="border border-hairline bg-obsidian p-6 space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Implementation Decisions &amp; Challenges
            </h2>
            <p className="text-text-secondary">{project.decisions}</p>
            <p className="text-text-muted pt-1">{project.challenges}</p>
          </div>
        </div>

        {/* Tech Stack & Future Improvements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-hairline pt-8">
          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Verified Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-obsidian border border-hairline font-mono text-xs text-text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Potential Future Improvements
            </h2>
            <ul className="space-y-2 text-sm text-text-secondary">
              {project.futureImprovements.map((imp) => (
                <li key={imp} className="flex items-start gap-2">
                  <span style={{ color: project.accent }}>—</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
