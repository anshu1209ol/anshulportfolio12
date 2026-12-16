import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_ENTRIES = [
  {
    year: '2025',
    kind: 'EXPERIENCE',
    title: EXPERIENCE[0].role,
    org: EXPERIENCE[0].organization,
    summary: EXPERIENCE[0].summary,
    points: EXPERIENCE[0].highlights,
  },
  {
    year: '2024 – 2028',
    kind: 'EDUCATION',
    title: EDUCATION[0].degree,
    org: EDUCATION[0].institution,
    summary: 'Pursuing undergraduate engineering in Information Technology.',
    points: EDUCATION[0].points,
  },
  {
    year: '2024 – PRESENT',
    kind: 'ENGINEERING',
    title: EXPERIENCE[1].role,
    org: EXPERIENCE[1].organization,
    summary: EXPERIENCE[1].summary,
    points: EXPERIENCE[1].highlights,
  },
  {
    year: '2024',
    kind: 'FOUNDATION',
    title: EDUCATION[1].degree,
    org: EDUCATION[1].institution,
    summary: 'Higher Secondary Education in Science & Mathematics.',
    points: EDUCATION[1].points,
  },
];

const ProfileSection = () => {
  const sectionRef = useRef(null);
  const [activeSkillGroup, setActiveSkillGroup] = useState('All');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.timeline-node', {
        x: -24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.timeline-spine',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const visibleGroups =
    activeSkillGroup === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeSkillGroup);

  return (
    <section
      id="profile"
      ref={sectionRef}
      className="relative border-b border-hairline bg-void py-24 overflow-hidden"
    >
      {/* Monumental Watermark */}
      <div
        aria-hidden="true"
        className="absolute top-8 right-0 pointer-events-none select-none overflow-hidden opacity-60"
      >
        <span
          className="font-display font-extrabold tracking-tighter leading-none"
          style={{
            fontSize: 'clamp(4rem, 12vw, 11rem)',
            WebkitTextStroke: '1px rgba(255, 176, 0, 0.1)',
            color: 'transparent',
          }}
        >
          TRAJECTORY
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-widest text-signal-amber mb-2">
            04 // Personal Trajectory &amp; Capabilities
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
            Timeline &amp; Technical Index
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Kinetic Vertical Spine Timeline */}
          <div className="lg:col-span-7">
            <div className="timeline-spine relative pl-7 border-l border-hairline-strong space-y-10">
              {TIMELINE_ENTRIES.map((item) => (
                <div key={`${item.year}-${item.title}`} className="timeline-node relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-signal-amber ring-4 ring-void"
                  />
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs mb-1.5">
                    <span className="text-signal-amber font-semibold">{item.year}</span>
                    <span className="text-text-muted">// {item.kind}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-text-secondary mt-0.5 mb-3">{item.org}</p>
                  <p className="text-sm text-text-secondary leading-relaxed mb-3">{item.summary}</p>
                  <ul className="space-y-1.5">
                    {item.points.map((pt) => (
                      <li key={pt} className="text-xs sm:text-sm text-text-muted flex items-start gap-2">
                        <span className="text-signal-amber font-mono">—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Typographic Capability Index */}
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
                    className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
                      active
                        ? 'bg-signal-amber text-void border-signal-amber font-semibold'
                        : 'bg-obsidian text-text-secondary border-hairline hover:border-hairline-strong'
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
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-signal-amber mb-3">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-obsidian border border-hairline font-mono text-xs text-text-primary"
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
