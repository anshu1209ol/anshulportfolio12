import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, RotateCcw, X } from 'lucide-react';

const MotionDiv = motion.div;

const NAV_ITEMS = [
  { label: 'Home', to: '/', preview: 'Cinematic gateway & 3D folded sculpture.' },
  { label: 'Projects', to: '/projects', preview: 'Collectible 3D flash cards & case studies.' },
  { label: 'Workbench', to: '/workbench', preview: 'Fullscreen interactive architecture explorer.' },
  { label: 'Innovation Lab', to: '/lab', preview: 'Verified experiments, entropy & flood risk.' },
  { label: 'Playground', to: '/playground', preview: 'Geometry studio, sorting visualizer & motion canvas.' },
  { label: 'Explore 3D', to: '/explore', preview: 'Spatial 3D universe connecting projects & skills.' },
  { label: 'Journal', to: '/journal', preview: 'Engineering notes and development milestones.' },
  { label: 'About', to: '/about', preview: 'Personal journey, identity card & B.Tech IT.' },
  { label: 'Credentials', to: '/credentials', preview: 'MongoDB certificates archive & résumé PDF.' },
  { label: 'Recruiter View', to: '/recruiter', preview: 'Fast, concise overview for hiring teams.' },
  { label: 'Contact', to: '/contact', preview: 'Project brief configurator & enquiries.' },
];

const QUICK_LINKS = [
  { label: 'Projects', to: '/projects' },
  { label: 'Workbench', to: '/workbench' },
  { label: 'Lab', to: '/lab' },
  { label: 'Credentials', to: '/credentials' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Navigation = ({ onReplayIntro, onOpenPalette }) => {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(NAV_ITEMS[0]);
  const closeBtnRef = useRef(null);
  const menuBtnRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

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

  const currentRouteLabel =
    NAV_ITEMS.find((n) => n.to === location.pathname)?.label ||
    (location.pathname.startsWith('/projects/') ? 'Case Study' : 'Ansul.exe');

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-void/85 backdrop-blur-md border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-text-primary inline-flex items-baseline gap-1"
            >
              <span>Ansul</span>
              <span className="text-xs font-sans italic font-medium text-warm">.exe</span>
            </Link>
            <span className="hidden sm:inline-block text-xs font-mono text-text-muted">
              / {currentRouteLabel}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <nav aria-label="Quick navigation" className="hidden lg:flex items-center gap-6">
              {QUICK_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm transition-colors ${
                      isActive
                        ? 'text-cool font-medium'
                        : 'text-text-secondary hover:text-text-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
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
                      navigate('/');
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
              <nav aria-label="Overlay routes" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.to}
                    type="button"
                    onMouseEnter={() => setHoveredItem(item)}
                    onFocus={() => setHoveredItem(item)}
                    onClick={() => {
                      setOverlayOpen(false);
                      navigate(item.to);
                    }}
                    className="w-full text-left group flex items-baseline gap-4 py-2.5 border-b border-hairline/60 hover:border-warm transition-colors"
                  >
                    <span className="text-xs font-mono text-text-muted">0{idx + 1}</span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-text-secondary group-hover:text-text-primary group-hover:translate-x-1.5 transition-all">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto text-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </nav>

              <div className="hidden lg:block lg:col-span-5 pl-10 border-l border-hairline space-y-3">
                <div className="text-xs uppercase tracking-widest text-warm">Route Preview</div>
                <div className="text-2xl font-display font-bold text-text-primary">
                  {hoveredItem.label}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {hoveredItem.preview}
                </p>
              </div>
            </div>

            <div className="max-w-6xl mx-auto w-full flex flex-wrap justify-between gap-4 border-t border-hairline pt-4 text-xs text-text-muted">
              <span>Multi-Page Interactive Ecosystem</span>
              <span>ESC to close</span>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
