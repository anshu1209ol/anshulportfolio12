import React, { useState, lazy, Suspense, useEffect } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import SpatialHUD from './components/SpatialHUD';
import CommandPalette from './components/CommandPalette';
import CinematicHero from './components/CinematicHero';
import SpatialWorkbench from './components/SpatialWorkbench';
import { PROFILE, WORKBENCH_SYSTEMS } from './data/portfolioData';

const ProjectExhibition = lazy(() => import('./components/ProjectExhibition'));
const ProfileSection = lazy(() => import('./components/ProfileSection'));
const CredentialsSection = lazy(() => import('./components/CredentialsSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedSystemId, setSelectedSystemId] = useState(WORKBENCH_SYSTEMS[0].id);
  const [selectedServiceTopic, setSelectedServiceTopic] = useState('');

  useEffect(() => {
    const onGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  return (
    <div className="min-h-screen bg-void text-text-primary selection:bg-signal-cyan selection:text-void">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-signal-amber focus:text-void focus:font-mono focus:text-xs"
      >
        Skip to main content
      </a>

      <SpatialHUD onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectSystem={setSelectedSystemId}
      />

      <main id="main-content">
        <CinematicHero onOpenPalette={() => setPaletteOpen(true)} />
        <SpatialWorkbench
          selectedSystemId={selectedSystemId}
          onSelectSystem={setSelectedSystemId}
        />
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 py-12 font-mono text-xs text-text-muted">
              Loading exhibition modules...
            </div>
          }
        >
          <ProjectExhibition onInspectInWorkbench={setSelectedSystemId} />
          <ProfileSection />
          <CredentialsSection />
          <ServicesSection onSelectService={setSelectedServiceTopic} />
          <Contact selectedTopic={selectedServiceTopic} />
        </Suspense>
      </main>

      <footer className="border-t border-hairline bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-text-secondary">
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.brand}
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ansul's GitHub"
              className="text-text-secondary hover:text-signal-cyan transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ansul's LinkedIn"
              className="text-text-secondary hover:text-signal-cyan transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Ansul"
              className="text-text-secondary hover:text-signal-amber transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
