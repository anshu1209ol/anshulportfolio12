import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, FlaskConical, FolderKanban } from 'lucide-react';
import Hero from '../components/Hero';
import { PROJECTS } from '../data/portfolioData';
import { useRouteMeta } from '../lib/useRouteMeta';

const ECOSYSTEM_ROUTES = [
  {
    title: 'Project Archive',
    desc: 'Collectible 3D flash cards, search, filtering, and deep-dive case studies.',
    to: '/projects',
    icon: FolderKanban,
  },
  {
    title: 'Systems Workbench',
    desc: 'Fullscreen interactive node-graph explorer with zoom, pan, and request stepping.',
    to: '/workbench',
    icon: Cpu,
  },
  {
    title: 'Innovation Lab',
    desc: 'Verified ongoing experiments: local password entropy and flood risk research.',
    to: '/lab',
    icon: FlaskConical,
  },
  {
    title: 'Creative Playground',
    desc: 'Procedural 3D geometry studio, sorting visualizer, and pointer motion canvas.',
    to: '/playground',
    icon: Compass,
  },
];

const HomePage = ({ onReplayIntro }) => {
  useRouteMeta(
    'Ansul — Full Stack Developer',
    'Ansul.exe — Multi-page interactive portfolio of Ansul, Full Stack Web Developer building React, Node.js, and AI-integrated systems.'
  );

  return (
    <>
      <Hero onReplayIntro={onReplayIntro} />

      {/* Selected Work Gateway */}
      <section className="border-b border-hairline bg-obsidian py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-warm font-medium">
                Selected Exhibits
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
                Featured Systems
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-cool hover:underline"
            >
              <span>Browse All Projects</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.slice(0, 2).map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.slug}`}
                className="group border border-hairline bg-void p-7 flex flex-col justify-between gap-6 hover:border-hairline-strong transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span style={{ color: proj.accent }}>{proj.category}</span>
                    <span className="text-text-muted">{proj.status}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-text-primary group-hover:text-cool transition-colors">
                    {proj.title.split(' — ')[0]}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{proj.tagline}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-hairline text-xs font-mono text-text-muted">
                  <span>{proj.tech.slice(0, 3).join(' · ')}</span>
                  <span className="text-text-primary group-hover:translate-x-1 transition-transform">
                    Open →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Ecosystem Map */}
      <section className="bg-void py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-cool font-medium">
              Ecosystem Map
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
              Explore the platform.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ECOSYSTEM_ROUTES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group border border-hairline bg-obsidian p-6 flex flex-col justify-between gap-6 hover:border-cool/60 transition-colors"
                >
                  <div className="space-y-3">
                    <Icon size={18} className="text-warm" aria-hidden="true" />
                    <h3 className="text-lg font-display font-bold text-text-primary group-hover:text-cool transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-text-muted group-hover:text-text-primary">
                    Enter →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
