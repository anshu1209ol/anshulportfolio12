import React, { useEffect, useState } from 'react';
import { Command, Menu, X } from 'lucide-react';

const HUD_LINKS = [
  { label: '01 Workbench', href: '#workbench' },
  { label: '02 Exhibits', href: '#exhibition' },
  { label: '03 Trajectory', href: '#profile' },
  { label: '04 Credentials', href: '#credentials' },
  { label: '05 Dispatch', href: '#contact' },
];

const SpatialHUD = ({ onOpenPalette }) => {
  const [scrollPct, setScrollPct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-hairline bg-void/85 backdrop-blur-md">
      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-signal-cyan via-signal-amber to-signal-emerald transition-[width] duration-75"
        style={{ width: `${scrollPct}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-semibold tracking-widest text-text-primary uppercase"
        >
          <span className="w-2.5 h-2.5 bg-signal-amber inline-block" aria-hidden="true" />
          <span>ANSUL.EXE</span>
        </a>

        <nav aria-label="Primary spatial navigation" className="hidden lg:flex items-center gap-6">
          {HUD_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-text-secondary hover:text-signal-cyan transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block font-mono text-[11px] text-text-muted">
            DEPTH {String(scrollPct).padStart(2, '0')}%
          </span>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-hairline bg-panel hover:border-signal-cyan text-text-secondary hover:text-text-primary font-mono text-xs transition-colors"
          >
            <Command size={13} aria-hidden="true" />
            <span className="hidden sm:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((p) => !p)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-1.5 border border-hairline bg-panel text-text-primary"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-hairline bg-obsidian px-4 py-4 space-y-1"
        >
          {HUD_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 px-3 font-mono text-sm text-text-secondary hover:text-signal-cyan hover:bg-panel transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default SpatialHUD;
