import React, { useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

const PASSPORT_TABS = ['Identity', 'Timeline', 'Capabilities'];

const ProfileSection = () => {
  const [activeTab, setActiveTab] = useState('Identity');

  return (
    <section id="profile" className="border-b border-hairline bg-obsidian py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-warm font-medium">
              Developer Passport
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Verified Engineering Profile.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Passport sections">
            {PASSPORT_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-mono border transition-colors ${
                    active
                      ? 'bg-text-primary text-void border-text-primary font-semibold'
                      : 'bg-void text-text-secondary border-hairline hover:border-hairline-strong'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Layered Passport Document */}
        <div className="border border-hairline-strong bg-void p-6 sm:p-10">
          {activeTab === 'Identity' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-5">
                <div className="font-mono text-xs text-cool uppercase">
                  ANSUL.EXE // ENGINEERING RECORD
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-primary">
                  {PROFILE.name} — {PROFILE.role}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {PROFILE.summary}
                </p>

                <div className="pt-4 border-t border-hairline flex flex-wrap gap-5 text-sm">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-secondary hover:text-cool"
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-secondary hover:text-cool"
                  >
                    <Linkedin size={15} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 text-text-secondary hover:text-warm"
                  >
                    <Mail size={15} />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-hairline pt-6 lg:pt-0 lg:pl-8 space-y-4 font-mono text-xs">
                <div>
                  <div className="text-text-muted uppercase">Degree</div>
                  <div className="text-text-primary mt-0.5">{EDUCATION[0].degree}</div>
                </div>
                <div>
                  <div className="text-text-muted uppercase">University</div>
                  <div className="text-text-primary mt-0.5">
                    {EDUCATION[0].institution} ({EDUCATION[0].duration})
                  </div>
                </div>
                <div>
                  <div className="text-text-muted uppercase">Experience</div>
                  <div className="text-text-primary mt-0.5">
                    {EXPERIENCE[0].role} — {EXPERIENCE[0].organization} ({EXPERIENCE[0].duration})
                  </div>
                </div>
                <div>
                  <div className="text-text-muted uppercase">Location</div>
                  <div className="text-text-primary mt-0.5">{PROFILE.location}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Timeline' && (
            <div className="relative pl-6 border-l border-hairline-strong space-y-8">
              <div className="relative">
                <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-warm ring-4 ring-void" />
                <div className="text-xs font-mono text-warm">2025 · Experience</div>
                <h3 className="text-lg font-display font-bold text-text-primary mt-1">
                  {EXPERIENCE[0].role} — {EXPERIENCE[0].organization}
                </h3>
                <p className="text-sm text-text-secondary mt-2">{EXPERIENCE[0].summary}</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-cool ring-4 ring-void" />
                <div className="text-xs font-mono text-cool">2024 – 2028 · Education</div>
                <h3 className="text-lg font-display font-bold text-text-primary mt-1">
                  {EDUCATION[0].degree} — {EDUCATION[0].institution}
                </h3>
                <p className="text-sm text-text-secondary mt-2">{EDUCATION[0].points[0]}</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-silver ring-4 ring-void" />
                <div className="text-xs font-mono text-text-muted">2024 · Schooling</div>
                <h3 className="text-lg font-display font-bold text-text-primary mt-1">
                  {EDUCATION[1].degree} — {EDUCATION[1].institution}
                </h3>
              </div>
            </div>
          )}

          {activeTab === 'Capabilities' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="border-t border-hairline pt-4 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-cool">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 bg-obsidian border border-hairline text-xs text-text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
