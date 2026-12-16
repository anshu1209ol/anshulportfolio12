import React, { useState, lazy, Suspense, useEffect } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import Navigation from './components/Navigation';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import FeaturedWork from './components/FeaturedWork';
import ArchitectureStage from './components/ArchitectureStage';
import { PROFILE, WORKBENCH_SYSTEMS } from './data/portfolioData';

const InnovationLab = lazy(() => import('./components/InnovationLab'));
const ProfileSection = lazy(() => import('./components/ProfileSection'));
const CredentialsSection = lazy(() => import('./components/CredentialsSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  const [selectedSystemId, setSelectedSystemId] = useState(WORKBENCH_SYSTEMS[0].id);
  const [selectedServiceTopic, setSelectedServiceTopic] = useState('');
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [blueprintOn, setBlueprintOn] = useState(false);

  const handleReplayIntro = () => {
    sessionStorage.removeItem('ansul_intro_seen');
    setReplayTrigger((c) => c + 1);
  };

  useEffect(() => {
    const onGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  return (
    <div
      className={`min-h-screen bg-void text-text-primary selection:bg-cool selection:text-void ${
        blueprintOn ? 'blueprint-overlay' : ''
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-cool focus:text-void focus:text-xs"
      >
        Skip to main content
      </a>

      <Navigation
        onReplayIntro={handleReplayIntro}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectSystem={setSelectedSystemId}
        onReplayIntro={handleReplayIntro}
        blueprintOn={blueprintOn}
        onToggleBlueprint={() => setBlueprintOn((p) => !p)}
      />

      <main id="main-content">
        <Hero key={replayTrigger} onReplayIntro={handleReplayIntro} />
        <FeaturedWork onInspectArchitecture={setSelectedSystemId} />
        <ArchitectureStage
          selectedSystemId={selectedSystemId}
          onSelectSystem={setSelectedSystemId}
        />
        <Suspense
          fallback={
            <div className="max-w-6xl mx-auto px-5 py-12 text-xs text-text-muted">
              Loading sections...
            </div>
          }
        >
          <InnovationLab />
          <ProfileSection />
          <CredentialsSection />
          <ServicesSection onSelectService={setSelectedServiceTopic} />
          <Contact selectedTopic={selectedServiceTopic} />
        </Suspense>
      </main>

      <footer className="border-t border-hairline bg-obsidian">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-text-muted">
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.brand}
          </div>

          <div className="flex items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ansul's GitHub"
              className="text-text-secondary hover:text-cool transition-colors"
            >
              <Github size={17} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ansul's LinkedIn"
              className="text-text-secondary hover:text-cool transition-colors"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Ansul"
              className="text-text-secondary hover:text-warm transition-colors"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
