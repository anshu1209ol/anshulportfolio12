import React, { useState, lazy, Suspense } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SystemsWorkbench from './components/SystemsWorkbench';
import { PROFILE } from './data/portfolioData';

const Projects = lazy(() => import('./components/Projects'));
const ProfileSection = lazy(() => import('./components/ProfileSection'));
const CredentialsSection = lazy(() => import('./components/CredentialsSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  const [selectedServiceTopic, setSelectedServiceTopic] = useState('');

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-cobalt selection:text-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-ink focus:text-paper focus:font-mono focus:text-xs"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <SystemsWorkbench />
        <Suspense
          fallback={
            <div className="max-w-6xl mx-auto px-4 py-12 font-mono text-xs text-ink-muted">
              Loading sections...
            </div>
          }
        >
          <Projects />
          <ProfileSection />
          <CredentialsSection />
          <ServicesSection onSelectService={setSelectedServiceTopic} />
          <Contact selectedTopic={selectedServiceTopic} />
        </Suspense>
      </main>

      <footer className="border-t border-rule bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-ink-secondary">
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.brand}
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anshul Sikarwar's GitHub"
              className="text-ink-secondary hover:text-ink transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anshul Sikarwar's LinkedIn"
              className="text-ink-secondary hover:text-ink transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Anshul Sikarwar"
              className="text-ink-secondary hover:text-ink transition-colors"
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
