import React from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';

const ProfileSection = () => {
  return (
    <section id="profile" className="border-b border-rule bg-surface/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-vermilion mb-2">
            03 // Profile, Education &amp; Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink">
            Background &amp; Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Experience & Education */}
          <div className="lg:col-span-7 space-y-10">
            {/* Experience */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted border-b border-rule pb-2 mb-5">
                Practical Experience
              </h3>
              <div className="space-y-5">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role} className="border border-rule bg-elevated p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="text-lg font-display font-bold text-ink">{exp.role}</h4>
                      <span className="font-mono text-xs text-cobalt">{exp.duration}</span>
                    </div>
                    <p className="font-mono text-xs text-ink-muted mb-3">{exp.organization}</p>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-4">{exp.summary}</p>
                    <ul className="space-y-2 border-t border-rule pt-3">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-ink-secondary flex items-start gap-2.5"
                        >
                          <span className="text-vermilion font-mono text-xs mt-1">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted border-b border-rule pb-2 mb-5">
                Academic Timeline
              </h3>
              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <div key={edu.level} className="border border-rule bg-elevated p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <span className="font-mono text-xs uppercase text-vermilion">
                        {edu.level}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">{edu.duration}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-display font-bold text-ink">
                      {edu.institution}
                    </h4>
                    <p className="text-sm font-medium text-cobalt mb-2">{edu.degree}</p>
                    <ul className="space-y-1.5">
                      {edu.points.map((pt) => (
                        <li key={pt} className="text-sm text-ink-secondary flex items-start gap-2">
                          <span className="text-ink-muted font-mono text-xs mt-1">·</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Structured Technical Capabilities */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted border-b border-rule pb-2 mb-5">
              Verified Technical Stack
            </h3>
            <div className="border border-rule bg-elevated divide-y divide-rule">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="p-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-3">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-paper border border-rule font-mono text-xs text-ink-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
