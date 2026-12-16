import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, RotateCcw, X } from 'lucide-react';

const MotionDiv = motion.div;

const NAV_ITEMS = [
  { label: 'Projects', href: '#work', preview: 'Collectible 3D flash cards & case studies.' },
  { label: 'Architecture', href: '#architecture', preview: 'Interactive request flow & dependency graph.' },
  { label: 'Innovation Lab', href: '#lab', preview: 'Password analyser, flood simulator & 3D playground.' },
  { label: 'Passport', href: '#profile', preview: 'B.Tech IT (2024–2028), Arunya NGO & capabilities.' },
  { label: 'Credentials', href: '#credentials', preview: 'Certificates archive & résumé PDF access.' },
  { label: 'Contact', href: '#contact', preview: 'Direct enquiries for roles and freelance builds.' },
];

const Navigation = ({ onReplayIntro, onOpenPalette }) => {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(NAV_ITEMS[0]);
  const closeBtnRef = useRef(null);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && overlayOpen) {
        setOverlayOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overlayOpen]);

  useEffect(() => {
    if (overlayOpen) {
      setTimeout(() => closeBtnRef.current?.focus(), 60);
    }
  }, [overlayOpen]);

  const navigateTo = (href) => {
    setOverlayOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-void/80 backdrop-blur-md border-b border-hairline">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-text-primary inline-flex items-baseline gap-1"
          >
            <span>Ansul</span>
            <span className="text-xs font-sans italic font-medium text-warm">.exe</span>
          </a>

          <div className="flex items-center gap-5">
            <nav aria-label="Quick navigation" className="hidden lg:flex items-center gap-7">
              <a href="#work" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                Projects
              </a>
              <a href="#lab" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                Lab
              </a>
              <a href="#architecture" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                Architecture
              </a>
              <a href="#contact" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                Contact
              </a>
            </nav>

            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-hairline bg-obsidian text-xs font-mono text-text-secondary hover:border-cool hover:text-text-primary transition-colors"
            >
              <Command size={13} aria-hidden="true" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-expanded={overlayOpen}
              aria-controls="navigation-overlay"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-hairline-strong text-xs uppercase tracking-widest text-text-primary hover:bg-text-primary hover:text-void transition-colors"
            >
              <Menu size={14} aria-hidden="true" />
              <span>Index</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {overlayOpen && (
          <MotionDiv
            id="navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-void/98 backdrop-blur-md flex flex-col justify-between p-6 sm:p-12 overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto w-full flex items-center justify-between border-b border-hairline pb-5">
              <span className="font-display text-lg font-bold text-text-primary">
                Ansul<span className="text-xs font-sans italic font-medium text-warm ml-1">.exe</span>
              </span>

              <div className="flex items-center gap-4">
                {onReplayIntro && (
                  <button
                    type="button"
                    onClick={() => {
                      setOverlayOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      onReplayIntro();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-text-secondary hover:text-cool"
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Replay Intro</span>
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    setOverlayOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  aria-label="Close navigation overlay"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline-strong text-xs uppercase tracking-widest text-text-primary hover:bg-text-primary hover:text-void transition-colors"
                >
                  <X size={14} aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-8">
              <nav aria-label="Overlay sections" className="lg:col-span-7 space-y-2">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.href}
                    type="button"
                    onMouseEnter={() => setHoveredItem(item)}
                    onFocus={() => setHoveredItem(item)}
                    onClick={() => navigateTo(item.href)}
                    className="w-full text-left group flex items-baseline gap-5 py-2 border-b border-hairline/60 hover:border-warm transition-colors"
                  >
                    <span className="text-xs font-mono text-text-muted">0{idx + 1}</span>
                    <span className="font-display text-2xl sm:text-4xl font-bold text-text-secondary group-hover:text-text-primary group-hover:translate-x-2 transition-all">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="ml-auto text-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </nav>

              <div className="hidden lg:block lg:col-span-5 pl-10 border-l border-hairline space-y-3">
                <div className="text-xs uppercase tracking-widest text-warm">Section Preview</div>
                <div className="text-2xl font-display font-bold text-text-primary">
                  {hoveredItem.label}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {hoveredItem.preview}
                </p>
              </div>
            </div>

            <div className="max-w-6xl mx-auto w-full flex flex-wrap justify-between gap-4 border-t border-hairline pt-4 text-xs text-text-muted">
              <span>A Process in Motion</span>
              <span>ESC to close</span>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
