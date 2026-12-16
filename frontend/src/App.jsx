import React, { useState, lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import Navigation from './components/Navigation';
import CommandPalette from './components/CommandPalette';
import HomePage from './pages/HomePage';
import { PROFILE } from './data/portfolioData';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const WorkbenchPage = lazy(() => import('./pages/WorkbenchPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage'));
const CredentialsPage = lazy(() => import('./pages/CredentialsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const RecruiterPage = lazy(() => import('./pages/RecruiterPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const MotionDiv = motion.div;

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const AppShell = () => {
  const location = useLocation();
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
      className={`min-h-screen bg-void text-text-primary selection:bg-cool selection:text-void flex flex-col ${
        blueprintOn ? 'blueprint-overlay' : ''
      }`}
    >
      <ScrollToTop />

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
        onReplayIntro={handleReplayIntro}
        blueprintOn={blueprintOn}
        onToggleBlueprint={() => setBlueprintOn((p) => !p)}
      />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <MotionDiv
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center font-mono text-xs text-text-muted">
                  Loading view...
                </div>
              }
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={<HomePage key={replayTrigger} onReplayIntro={handleReplayIntro} />}
                />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/lab" element={<LabPage />} />
                <Route path="/workbench" element={<WorkbenchPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/playground" element={<PlaygroundPage />} />
                <Route path="/credentials" element={<CredentialsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/journal/:slug" element={<JournalPage />} />
                <Route path="/recruiter" element={<RecruiterPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </MotionDiv>
        </AnimatePresence>
      </main>

      <footer className="border-t border-hairline bg-obsidian">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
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
};

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
