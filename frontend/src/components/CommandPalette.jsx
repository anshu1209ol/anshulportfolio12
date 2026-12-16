import React, { useEffect, useState } from 'react';
import { ArrowRight, Command, Search, Sparkles, X } from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';

const NAV_COMMANDS = [
  { id: 'go-work', label: 'Collectible Project Deck', href: '#work', group: 'Sections' },
  { id: 'go-arch', label: 'Architecture Stage', href: '#architecture', group: 'Sections' },
  { id: 'go-lab', label: 'Innovation Lab (3 Demos)', href: '#lab', group: 'Sections' },
  { id: 'go-passport', label: 'Developer Passport & Timeline', href: '#profile', group: 'Sections' },
  { id: 'go-creds', label: 'Certificates & Résumé', href: '#credentials', group: 'Sections' },
  { id: 'go-contact', label: 'Contact & Services', href: '#contact', group: 'Sections' },
];

const CommandPalette = ({ isOpen, onClose, onSelectSystem, onReplayIntro }) => {
  const [query, setQuery] = useState('');
  const [blueprintOn, setBlueprintOn] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const systemCommands = WORKBENCH_SYSTEMS.map((sys) => ({
    id: `sys-${sys.id}`,
    label: `Inspect Architecture: ${sys.title}`,
    group: 'Architectures',
    action: () => {
      onSelectSystem(sys.id);
      document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' });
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (onReplayIntro) onReplayIntro();
      },
    },
    {
      id: 'egg-blueprint',
      label: `Easter Egg: ${blueprintOn ? 'Disable' : 'Enable'} Blueprint Grid Overlay`,
      group: 'Easter Eggs',
      action: () => {
        const next = !blueprintOn;
        setBlueprintOn(next);
        document.body.style.backgroundImage = next
          ? 'linear-gradient(to right, rgba(45,212,191,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.05) 1px, transparent 1px)'
          : '';
        document.body.style.backgroundSize = next ? '40px 40px' : '';
        onClose();
      },
    },
  ];

  const allItems = [
    ...NAV_COMMANDS.map((c) => ({
      ...c,
      action: () => {
        document.querySelector(c.href)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    })),
    ...systemCommands,
    ...easterEggs,
  ];

  const filtered = allItems.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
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
            placeholder="Search projects, lab demos, passport, or commands..."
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
            <span>Ansul.exe Discovery</span>
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
