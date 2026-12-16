import React from 'react';
import { Link } from 'react-router-dom';
import { Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, RESUME_CONFIG, SKILL_GROUPS } from '../data/portfolioData';
import { useRouteMeta } from '../lib/useRouteMeta';

const RecruiterPage = () => {
  useRouteMeta(
    'Recruiter Quick View',
    'Concise technical overview of Ansul: skills, projects, education, Arunya NGO experience, and résumé PDF.'
  );

  return (
    <div className="min-h-screen bg-void pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="border border-hairline-strong bg-obsidian p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="font-mono text-xs text-cool uppercase">Recruiter Quick View</div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
              {PROFILE.name} — {PROFILE.role}
            </h1>
            <p className="text-sm text-text-secondary max-w-2xl">{PROFILE.summary}</p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-text-primary hover:text-cool">
                <Github size={14} /> GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-text-primary hover:text-cool">
                <Linkedin size={14} /> LinkedIn
              </a>
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 text-text-primary hover:text-warm">
                <Mail size={14} /> {PROFILE.email}
              </a>
              <Link to="/credentials" className="inline-flex items-center gap-1 text-cool hover:underline">
                Credentials Centre →
              </Link>
            </div>
          </div>

          {RESUME_CONFIG.available && (
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={RESUME_CONFIG.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-xs font-mono text-text-primary hover:border-cool"
              >
                <ExternalLink size={14} />
                <span>View PDF</span>
              </a>
              <a
                href={RESUME_CONFIG.pdfUrl}
                download={RESUME_CONFIG.fileName}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void hover:bg-cool text-xs font-semibold"
              >
                <Download size={14} />
                <span>Download Résumé</span>
              </a>
            </div>
          )}
        </div>

        {/* Education & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-hairline bg-obsidian p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase text-warm">Education</h2>
            {EDUCATION.map((edu) => (
              <div key={edu.level} className="space-y-1">
                <div className="font-display font-bold text-text-primary">{edu.institution}</div>
                <div className="text-sm text-cool">{edu.degree}</div>
                <div className="text-xs font-mono text-text-muted">{edu.duration}</div>
              </div>
            ))}
          </div>

          <div className="border border-hairline bg-obsidian p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase text-cool">Experience</h2>
            {EXPERIENCE.map((exp) => (
              <div key={exp.role} className="space-y-1">
                <div className="font-display font-bold text-text-primary">
                  {exp.role} — {exp.organization}
                </div>
                <div className="text-xs font-mono text-text-muted">{exp.duration}</div>
                <p className="text-xs text-text-secondary">{exp.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="border border-hairline bg-obsidian p-6 space-y-4">
          <h2 className="font-mono text-xs uppercase text-text-muted">Technical Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {SKILL_GROUPS.map((g) => (
              <div key={g.category}>
                <div className="font-mono text-cool mb-1">{g.category}</div>
                <div className="text-text-secondary">{g.items.join(' · ')}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="border border-hairline bg-obsidian p-6 space-y-4">
          <h2 className="font-mono text-xs uppercase text-text-muted">Projects</h2>
          <div className="divide-y divide-hairline">
            {PROJECTS.map((p) => (
              <div key={p.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <Link to={`/projects/${p.slug}`} className="font-display font-bold text-text-primary hover:text-cool">
                    {p.title}
                  </Link>
                  <div className="text-xs text-text-secondary">{p.tagline}</div>
                </div>
                <span className="font-mono text-xs text-text-muted shrink-0">{p.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterPage;
