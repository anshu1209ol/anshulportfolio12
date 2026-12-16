import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Command, Search, Sparkles, X } from 'lucide-react';
import { PROJECTS, WORKBENCH_SYSTEMS } from '../data/portfolioData';

const ROUTE_COMMANDS = [
  { id: 'r-home', label: 'Home — Cinematic Gateway', to: '/', group: 'Routes' },
  { id: 'r-projects', label: 'Projects — 3D Collectible Archive', to: '/projects', group: 'Routes' },
  { id: 'r-workbench', label: 'Workbench — Architecture Explorer', to: '/workbench', group: 'Routes' },
  { id: 'r-lab', label: 'Innovation Lab — Experiments & Demos', to: '/lab', group: 'Routes' },
  { id: 'r-playground', label: 'Creative Playground — 3D, Sorting, Motion', to: '/playground', group: 'Routes' },
  { id: 'r-explore', label: 'Explore — 3D Spatial Universe', to: '/explore', group: 'Routes' },
  { id: 'r-journal', label: 'Developer Journal — Engineering Notes', to: '/journal', group: 'Routes' },
  { id: 'r-about', label: 'About — Personal Journey & Identity Card', to: '/about', group: 'Routes' },
  { id: 'r-credentials', label: 'Credentials — Certificates & Résumé PDF', to: '/credentials', group: 'Routes' },
  { id: 'r-recruiter', label: 'Recruiter Quick View', to: '/recruiter', group: 'Routes' },
  { id: 'r-contact', label: 'Contact — Project Configurator & Enquiries', to: '/contact', group: 'Routes' },
];

const CommandPalette = ({
  isOpen,
  onClose,
  onReplayIntro,
  blueprintOn,
  onToggleBlueprint,
}) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const projectCommands = PROJECTS.map((p) => ({
    id: `proj-${p.slug}`,
    label: `Project: ${p.title}`,
    group: 'Projects',
    action: () => {
      navigate(`/projects/${p.slug}`);
      onClose();
    },
  }));

  const workbenchCommands = WORKBENCH_SYSTEMS.map((sys) => ({
    id: `wb-${sys.id}`,
    label: `Workbench Graph: ${sys.title}`,
    group: 'Workbench',
    action: () => {
      navigate(`/workbench?project=${sys.id}`);
      onClose();
    },
  }));

  const easterEggs = [
    {
      id: 'egg-replay',
      label: 'Replay Opening 3D Sequence',
      group: 'Easter Eggs',
      action: () => {
        onClose();
        navigate('/');
        if (onReplayIntro) onReplayIntro();
      },
    },
    {
      id: 'egg-blueprint',
      label: `Easter Egg: ${blueprintOn ? 'Disable' : 'Enable'} Blueprint Grid Overlay`,
      group: 'Easter Eggs',
      action: () => {
        if (onToggleBlueprint) onToggleBlueprint();
        onClose();
      },
    },
  ];

  const allItems = [
    ...ROUTE_COMMANDS.map((r) => ({
      ...r,
      action: () => {
        navigate(r.to);
        onClose();
      },
    })),
    ...projectCommands,
    ...workbenchCommands,
    ...easterEggs,
  ];

  const filtered = allItems.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universal command palette"
      className="fixed inset-0 z-50 bg-void/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border border-hairline-strong bg-obsidian shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-hairline">
          <Search size={16} className="text-cool shrink-0" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search routes, projects, workbench, lab, or commands..."
            className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none font-mono"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-text-muted hover:text-text-primary"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-hairline">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-text-muted">
              No matching commands.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-panel transition-colors group"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase text-text-muted flex items-center gap-1.5">
                    {item.group === 'Easter Eggs' && (
                      <Sparkles size={10} className="text-warm" aria-hidden="true" />
                    )}
                    <span>{item.group}</span>
                  </div>
                  <div className="text-sm text-text-primary group-hover:text-cool transition-colors">
                    {item.label}
                  </div>
                </div>
                <ArrowRight
                  size={14}
                  className="text-text-muted group-hover:text-cool transition-colors"
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-hairline bg-panel/60 flex items-center justify-between font-mono text-[11px] text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Command size={12} aria-hidden="true" />
            <span>Ansul.exe Universal Search</span>
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
