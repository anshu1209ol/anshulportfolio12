import React, { useState } from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';

const TIMELINE_ENTRIES = [
  {
    year: '2025',
    kind: 'Experience',
    title: EXPERIENCE[0].role,
    org: EXPERIENCE[0].organization,
    summary: EXPERIENCE[0].summary,
    points: EXPERIENCE[0].highlights,
  },
  {
    year: '2024 – 2028',
    kind: 'Education',
    title: EDUCATION[0].degree,
    org: EDUCATION[0].institution,
    summary: 'Pursuing undergraduate engineering in Information Technology.',
    points: EDUCATION[0].points,
  },
  {
    year: '2024 – Present',
    kind: 'Independent Work',
    title: EXPERIENCE[1].role,
    org: EXPERIENCE[1].organization,
    summary: EXPERIENCE[1].summary,
    points: EXPERIENCE[1].highlights,
  },
  {
    year: '2024',
    kind: 'Schooling',
    title: EDUCATION[1].degree,
    org: EDUCATION[1].institution,
    summary: 'Higher Secondary Education in Science & Mathematics.',
    points: EDUCATION[1].points,
  },
];

const ProfileSection = () => {
  const [activeSkillGroup, setActiveSkillGroup] = useState('All');

  const visibleGroups =
    activeSkillGroup === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeSkillGroup);

  return (
    <section id="profile" className="border-b border-hairline bg-obsidian py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl space-y-3 mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            Background
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7">
            <div className="relative pl-6 border-l border-hairline-strong space-y-10">
              {TIMELINE_ENTRIES.map((item) => (
                <div key={`${item.year}-${item.title}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-obsidian"
                  />
                  <div className="flex flex-wrap items-center gap-3 text-xs mb-1">
                    <span className="text-accent font-medium">{item.year}</span>
                    <span className="text-text-muted">· {item.kind}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-text-primary">{item.title}</h3>
                  <p className="text-xs text-text-secondary mt-0.5 mb-3">{item.org}</p>
                  <p className="text-sm text-text-secondary leading-relaxed mb-3">{item.summary}</p>
                  <ul className="space-y-1.5">
                    {item.points.map((pt) => (
                      <li key={pt} className="text-xs sm:text-sm text-text-muted flex items-start gap-2">
                        <span className="text-accent">—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technical stack">
              {['All', ...SKILL_GROUPS.map((g) => g.category)].map((cat) => {
                const active = activeSkillGroup === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveSkillGroup(cat)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs border transition-colors ${
                      active
                        ? 'bg-text-primary text-void border-text-primary font-medium'
                        : 'bg-void text-text-secondary border-hairline hover:border-hairline-strong'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-hairline divide-y divide-hairline">
              {visibleGroups.map((group) => (
                <div key={group.category} className="py-5">
                  <h4 className="text-xs uppercase tracking-widest text-text-muted mb-3">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-void border border-hairline text-xs text-text-primary"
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
