import React, { useState } from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';

const ProfileSection = () => {
  const [activeSkillGroup, setActiveSkillGroup] = useState('All');

  const visibleGroups =
    activeSkillGroup === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeSkillGroup);

  return (
    <section id="profile" className="border-b border-hairline bg-obsidian spatial-grid py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-signal-cyan mb-2">
            03 // Engineering Trajectory &amp; Stack
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
            Experience, Education &amp; Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Experience & Education Timeline */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted border-b border-hairline pb-2 mb-5">
                Experience
              </h3>
              <div className="space-y-4">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role} className="border border-hairline bg-panel/75 p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-lg font-display font-bold text-text-primary">{exp.role}</h4>
                      <span className="font-mono text-xs text-signal-amber">{exp.duration}</span>
                    </div>
                    <p className="font-mono text-xs text-signal-cyan mb-3">{exp.organization}</p>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">{exp.summary}</p>
                    <ul className="space-y-2 border-t border-hairline pt-3">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-text-secondary flex items-start gap-2.5"
                        >
                          <span className="text-signal-amber font-mono text-xs mt-0.5">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted border-b border-hairline pb-2 mb-5">
                Education
              </h3>
              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <div key={edu.level} className="border border-hairline bg-panel/75 p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <span className="font-mono text-xs uppercase text-signal-amber">
                        {edu.level}
                      </span>
                      <span className="font-mono text-xs text-text-muted">{edu.duration}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-display font-bold text-text-primary">
                      {edu.institution}
                    </h4>
                    <p className="text-sm font-medium text-signal-cyan mb-2">{edu.degree}</p>
                    <ul className="space-y-1.5">
                      {edu.points.map((pt) => (
                        <li key={pt} className="text-sm text-text-secondary flex items-start gap-2">
                          <span className="text-text-muted font-mono text-xs mt-1">·</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Filterable Capability Matrix */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted border-b border-hairline pb-2">
              Technical Stack
            </h3>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technical stack">
              {['All', ...SKILL_GROUPS.map((g) => g.category)].map((cat) => {
                const active = activeSkillGroup === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveSkillGroup(cat)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
                      active
                        ? 'bg-signal-cyan text-void border-signal-cyan font-semibold'
                        : 'bg-panel text-text-secondary border-hairline hover:border-hairline-strong'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="border border-hairline bg-panel/75 divide-y divide-hairline">
              {visibleGroups.map((group) => (
                <div key={group.category} className="p-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-signal-amber font-semibold mb-3">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-void border border-hairline font-mono text-xs text-text-primary"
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
