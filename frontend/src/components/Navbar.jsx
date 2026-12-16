import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Workbench', href: '#workbench' },
  { label: 'Projects', href: '#projects' },
  { label: 'Profile', href: '#profile' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Services', href: '#services' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-ink uppercase"
          >
            <span className="inline-block w-2.5 h-2.5 bg-vermilion" aria-hidden="true" />
            <span>Ansul.exe</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-4 py-2 text-sm font-mono font-medium bg-ink text-paper hover:bg-cobalt transition-colors"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 border border-rule text-ink hover:bg-surface transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-rule bg-elevated px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 px-2 text-base font-medium text-ink-secondary hover:text-ink hover:bg-surface transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="block mt-2 py-2.5 px-3 text-center font-mono text-sm font-medium bg-ink text-paper hover:bg-cobalt transition-colors"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
