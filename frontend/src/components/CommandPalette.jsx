import React, { useEffect, useState } from 'react';
import { ArrowRight, Command, Search, X } from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';

const STATIC_ACTIONS = [
  { id: 'go-workbench', label: 'Jump to Spatial Workbench', href: '#workbench', group: 'Navigation' },
  { id: 'go-exhibition', label: 'Jump to Project Exhibition', href: '#exhibition', group: 'Navigation' },
  { id: 'go-profile', label: 'Jump to Trajectory & Stack', href: '#profile', group: 'Navigation' },
  { id: 'go-credentials', label: 'Jump to Certificates & Résumé', href: '#credentials', group: 'Navigation' },
  { id: 'go-contact', label: 'Jump to Contact Dispatch', href: '#contact', group: 'Navigation' },
];

const CommandPalette = ({ isOpen, onClose, onSelectSystem }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const systemActions = WORKBENCH_SYSTEMS.map((sys) => ({
    id: `sys-${sys.id}`,
    label: `Inspect Architecture: ${sys.title}`,
    group: 'Workbench Systems',
    action: () => {
      onSelectSystem(sys.id);
      document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' });
      onClose();
    },
  }));

  const allItems = [
    ...systemActions,
    ...STATIC_ACTIONS.map((item) => ({
      ...item,
      action: () => {
        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    })),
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
          <Search size={16} className="text-signal-cyan shrink-0" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, system, or section..."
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
                  <div className="font-mono text-[10px] uppercase text-text-muted">
                    {item.group}
                  </div>
                  <div className="text-sm text-text-primary group-hover:text-signal-cyan transition-colors">
                    {item.label}
                  </div>
                </div>
                <ArrowRight
                  size={14}
                  className="text-text-muted group-hover:text-signal-cyan transition-colors"
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-hairline bg-panel/60 flex items-center justify-between font-mono text-[11px] text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Command size={12} aria-hidden="true" />
            <span>ANSUL.EXE COMMAND INTERFACE</span>
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
