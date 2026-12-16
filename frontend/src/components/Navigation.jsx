import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Profile', href: '#profile' },
  { label: 'Credentials', href: '#credentials' },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-void/85 backdrop-blur-md border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-text-primary inline-flex items-baseline gap-1"
        >
          <span>Ansul</span>
          <span className="text-xs font-sans font-medium text-accent">.exe</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-medium text-text-primary border-b border-accent pb-0.5 hover:text-accent transition-colors"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden p-2 text-text-primary"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-hairline bg-obsidian px-5 py-5 space-y-3"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-base text-text-secondary hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block pt-2 text-base font-medium text-accent"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navigation;
