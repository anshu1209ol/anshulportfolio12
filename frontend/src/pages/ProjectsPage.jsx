import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Grid2X2,
  Layers,
  RotateCw,
  Search,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useRouteMeta } from '../lib/useRouteMeta';

const MotionDiv = motion.div;
const CATEGORIES = ['All', 'Full-Stack', 'AI & ML', 'Cloud App'];

const ProjectsPage = () => {
  useRouteMeta(
    'Projects Archive',
    'Collectible 3D project cards and case studies by Ansul including AgroLink AI and FloodGuard AI.'
  );

  const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'grid'
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 50 });

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const q = search.trim().toLowerCase();
      const searchMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });
  }, [category, search]);

  const safeIdx = Math.min(activeIndex, Math.max(0, filtered.length - 1));
  const currentProject = filtered[safeIdx] || null;

  const selectCard = (idx) => {
    if (filtered.length === 0) return;
    setFlipped(false);
    setActiveIndex((idx + filtered.length) % filtered.length);
  };

  const handlePointerMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 10,
      ry: (nx - 0.5) * 12,
      lx: nx * 100,
      ly: ny * 100,
    });
  };

  return (
    <div className="min-h-screen bg-obsidian pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-warm font-medium">
              Project Archive
            </p>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-text-primary">
              Collectible Case Studies.
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono border ${
                viewMode === 'deck'
                  ? 'bg-text-primary text-void border-text-primary font-semibold'
                  : 'bg-void text-text-secondary border-hairline'
              }`}
            >
              <Layers size={14} />
              <span>3D Deck</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono border ${
                viewMode === 'grid'
                  ? 'bg-text-primary text-void border-text-primary font-semibold'
                  : 'bg-void text-text-secondary border-hairline'
              }`}
            >
              <Grid2X2 size={14} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-y border-hairline py-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(0);
                  setFlipped(false);
                }}
                className={`px-3 py-1.5 text-xs font-mono border ${
                  category === cat
                    ? 'bg-cool text-void border-cool font-semibold'
                    : 'bg-void text-text-secondary border-hairline hover:border-hairline-strong'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Filter by name or stack..."
              aria-label="Search projects"
              className="w-full pl-9 pr-3 py-2 bg-void border border-hairline text-xs font-mono text-text-primary focus:border-cool focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center font-mono text-xs text-text-muted">
            No matching projects found.
          </div>
        ) : viewMode === 'deck' && currentProject ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 perspective-1200">
              <MotionDiv
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) selectCard(safeIdx + 1);
                  else if (info.offset.x > 60) selectCard(safeIdx - 1);
                }}
                onPointerMove={handlePointerMove}
                onPointerLeave={() => setTilt({ rx: 0, ry: 0, lx: 50, ly: 50 })}
                onClick={() => setFlipped((p) => !p)}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${flipped ? 180 + tilt.ry : tilt.ry}deg)`,
                  transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="preserve-3d relative w-full min-h-[430px] cursor-grab active:cursor-grabbing select-none"
              >
                {/* FRONT */}
                <div
                  className="backface-hidden absolute inset-0 border bg-void p-7 flex flex-col justify-between overflow-hidden"
                  style={{ borderColor: `${currentProject.accent}66` }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(360px circle at ${tilt.lx}% ${tilt.ly}%, rgba(255,255,255,0.09), transparent 65%)`,
                    }}
                  />
                  <div className="relative z-10 space-y-4">
                    <div className="flex justify-between font-mono text-xs">
                      <span style={{ color: currentProject.accent }}>
                        {currentProject.category}
                      </span>
                      <span className="text-text-muted">{currentProject.year}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-text-primary">
                      {currentProject.title}
                    </h2>
                    {currentProject.screenshot ? (
                      <img
                        src={currentProject.screenshot}
                        alt={currentProject.title}
                        className="w-full h-40 object-cover object-top border border-hairline"
                      />
                    ) : (
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed border border-hairline bg-obsidian p-4">
                        {currentProject.architecture}
                      </p>
                    )}
                    <p className="text-sm text-text-secondary">{currentProject.tagline}</p>
                  </div>
                  <div className="relative z-10 pt-4 border-t border-hairline flex justify-between font-mono text-xs text-text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <RotateCw size={12} /> Click to flip
                    </span>
                    <span style={{ color: currentProject.accent }}>{currentProject.status}</span>
                  </div>
                </div>

                {/* BACK */}
                <div
                  className="backface-hidden rotate-y-180 absolute inset-0 border bg-panel p-7 flex flex-col justify-between"
                  style={{ borderColor: `${currentProject.accent}88` }}
                >
                  <div className="space-y-4">
                    <div className="font-mono text-xs" style={{ color: currentProject.accent }}>
                      TECHNICAL OVERVIEW
                    </div>
                    <p className="text-sm text-text-primary leading-relaxed">
                      {currentProject.contribution}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {currentProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-void border border-hairline font-mono text-xs text-text-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    className="pt-4 border-t border-hairline flex items-center justify-between"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link
                      to={`/projects/${currentProject.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-text-primary text-void hover:bg-cool text-xs font-semibold"
                    >
                      <span>Open Project Page</span>
                      <ArrowUpRight size={14} />
                    </Link>
                    {currentProject.github && (
                      <a
                        href={currentProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"
                      >
                        <Github size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </MotionDiv>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => selectCard(safeIdx - 1)}
                  aria-label="Previous card"
                  className="p-2.5 border border-hairline-strong bg-void text-text-primary hover:border-cool"
                >
                  <ArrowLeft size={16} />
                </button>
                <span className="font-mono text-xs text-text-secondary">
                  0{safeIdx + 1} / 0{filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => selectCard(safeIdx + 1)}
                  aria-label="Next card"
                  className="p-2.5 border border-hairline-strong bg-void text-text-primary hover:border-cool"
                >
                  <ArrowRight size={16} />
                </button>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                {currentProject.whyCreated}
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setFlipped((p) => !p)}
                  className="px-4 py-2.5 border border-hairline-strong bg-void text-xs font-mono text-text-primary hover:border-cool"
                >
                  {flipped ? 'Show Front' : 'Flip Card'}
                </button>
                <Link
                  to={`/projects/${currentProject.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void hover:bg-warm hover:text-text-primary text-xs font-semibold transition-colors"
                >
                  <span>Full Project Page</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.slug}`}
                className="group border border-hairline bg-void p-6 flex flex-col justify-between gap-5 hover:border-hairline-strong transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex justify-between font-mono text-xs">
                    <span style={{ color: proj.accent }}>{proj.category}</span>
                    <span className="text-text-muted">{proj.status}</span>
                  </div>
                  <h2 className="text-2xl font-display font-bold text-text-primary group-hover:text-cool transition-colors">
                    {proj.title}
                  </h2>
                  <p className="text-sm text-text-secondary">{proj.tagline}</p>
                </div>
                <div className="pt-3 border-t border-hairline flex justify-between text-xs font-mono text-text-muted">
                  <span>{proj.tech.slice(0, 3).join(' · ')}</span>
                  <span className="text-text-primary">Open →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
