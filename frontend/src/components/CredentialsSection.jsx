import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  Printer,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  AWARDS_AND_ACTIVITIES,
  EDUCATION,
  FALLBACK_CERTIFICATES,
  PROFILE,
  RESUME_CONFIG,
} from '../data/portfolioData';
import { fetchCertificates, isApiConfigured } from '../lib/api';

const CredentialsSection = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState('loading');
  const [apiNotice, setApiNotice] = useState('');
  const [search, setSearch] = useState('');
  const [activeDocIndex, setActiveDocIndex] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const loadCertificates = useCallback(async () => {
    setLoading(true);
    setApiNotice('');

    if (!isApiConfigured) {
      setCerts(FALLBACK_CERTIFICATES);
      setDataSource('fallback');
      setApiNotice('VITE_API_BASE_URL is not configured; showing verified archive records.');
      setLoading(false);
      return;
    }

    try {
      const data = await fetchCertificates();
      if (data.length > 0) {
        setCerts(data);
        setDataSource('live');
      } else {
        setCerts(FALLBACK_CERTIFICATES);
        setDataSource('fallback');
        setApiNotice('Database returned no certificate records; showing verified archive.');
      }
    } catch (err) {
      setCerts(FALLBACK_CERTIFICATES);
      setDataSource('fallback');
      setApiNotice(`Live certificate fetch failed (${err.message}); showing verified archive.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCertificates();
  }, [loadCertificates]);

  const filteredCerts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return certs;
    return certs.filter(
      (c) =>
        c.title?.toLowerCase().includes(q) ||
        c.issuer?.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q)
    );
  }, [certs, search]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDocIndex(null);
        setResumeOpen(false);
      } else if (activeDocIndex !== null && filteredCerts.length > 0) {
        if (e.key === 'ArrowRight') {
          setActiveDocIndex((prev) => (prev + 1) % filteredCerts.length);
        } else if (e.key === 'ArrowLeft') {
          setActiveDocIndex((prev) => (prev - 1 + filteredCerts.length) % filteredCerts.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDocIndex, filteredCerts.length]);

  const activeCert =
    activeDocIndex !== null && filteredCerts[activeDocIndex]
      ? filteredCerts[activeDocIndex]
      : null;

  return (
    <section id="credentials" className="border-b border-hairline bg-void py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Header & Live DB Status */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-warm font-medium">
              Credentials Centre
            </p>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Certificates, Awards &amp; Résumé
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span
              className={`px-3 py-1 border ${
                dataSource === 'live'
                  ? 'border-cool/50 text-cool bg-cool/10'
                  : 'border-hairline text-text-secondary bg-obsidian'
              }`}
            >
              {loading ? 'Checking...' : dataSource === 'live' ? 'MongoDB Live' : 'Verified Archive'}
            </span>
            <button
              type="button"
              onClick={loadCertificates}
              disabled={loading}
              aria-label="Refresh certificates from backend"
              className="p-2 border border-hairline bg-obsidian hover:border-cool text-text-primary transition-colors disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
            </button>
          </div>
        </div>

        {apiNotice && (
          <div className="px-4 py-2.5 border border-hairline bg-obsidian font-mono text-xs text-text-secondary">
            {apiNotice}
          </div>
        )}

        {/* Résumé Viewer & Download Module */}
        <div id="resume" className="border border-cool/40 bg-obsidian p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cool">
                Verified Résumé PDF
              </div>
              <h2 className="text-2xl font-display font-bold text-text-primary">
                {RESUME_CONFIG.fileName}
              </h2>
              <p className="text-sm text-text-secondary">{RESUME_CONFIG.note}</p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              {RESUME_CONFIG.available ? (
                <>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-text-primary hover:border-cool text-xs font-mono transition-colors"
                  >
                    <FileText size={14} aria-hidden="true" />
                    <span>View Résumé</span>
                  </button>
                  <a
                    href={encodeURI(RESUME_CONFIG.pdfUrl)}
                    download={RESUME_CONFIG.fileName}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void hover:bg-cool text-xs font-semibold transition-colors"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void text-xs font-semibold"
                  >
                    <Printer size={14} aria-hidden="true" />
                    <span>Print Dossier</span>
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}?subject=Request%20for%20Resume%20PDF`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-text-primary text-xs"
                  >
                    <span>Request PDF via Email</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Certificates with Search & Genuine PDF Thumbnails */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-text-muted">
              Verified Certificates ({filteredCerts.length})
            </h2>
            <div className="relative w-full sm:w-72">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search certificates or issuer..."
                aria-label="Search certificates"
                className="w-full pl-9 pr-3 py-2 bg-obsidian border border-hairline text-xs font-mono text-text-primary focus:border-cool focus:outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="py-10 font-mono text-xs text-text-muted">Loading certificates...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCerts.map((cert, index) => (
                <article
                  key={cert._id || `${cert.title}-${index}`}
                  className="border border-hairline bg-obsidian overflow-hidden flex flex-col justify-between group hover:border-hairline-strong transition-colors"
                >
                  {/* Genuine PDF Document Thumbnail */}
                  <div className="relative h-52 bg-void border-b border-hairline overflow-hidden">
                    <iframe
                      src={`${encodeURI(cert.pdfUrl)}#toolbar=0&navpanes=0&scrollbar=0`}
                      title={`${cert.title} thumbnail`}
                      className="w-full h-full border-0 pointer-events-none scale-[1.02]"
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveDocIndex(index)}
                      className="absolute inset-0 bg-void/10 hover:bg-void/30 transition-colors flex items-end justify-end p-3"
                      aria-label={`Inspect ${cert.title} fullscreen`}
                    >
                      <span className="px-2.5 py-1 bg-void/90 border border-hairline-strong font-mono text-[11px] text-text-primary">
                        Inspect Fullscreen
                      </span>
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-cool truncate">{cert.issuer}</span>
                        <span className="text-text-muted shrink-0">{cert.date}</span>
                      </div>
                      <h3 className="text-lg font-display font-bold text-text-primary">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {cert.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => setActiveDocIndex(index)}
                        className="text-warm hover:text-cool underline underline-offset-4"
                      >
                        Fullscreen Viewer
                      </button>
                      <a
                        href={encodeURI(cert.pdfUrl)}
                        download
                        className="inline-flex items-center gap-1 text-text-secondary hover:text-text-primary"
                      >
                        <Download size={12} aria-hidden="true" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Awards & Education Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-hairline pt-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-xs font-mono uppercase tracking-widest text-text-muted">
              Awards &amp; Participations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {AWARDS_AND_ACTIVITIES.map((item) => (
                <div key={item.title} className="border border-hairline bg-obsidian p-5 space-y-1">
                  <div className="font-mono text-[11px] text-warm">{item.event}</div>
                  <h3 className="text-base font-display font-bold text-text-primary">{item.title}</h3>
                  <div className="text-xs text-text-muted">{item.organization}</div>
                  <p className="text-xs text-text-secondary pt-1">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-xs font-mono uppercase tracking-widest text-text-muted">
              Academic Credentials
            </h2>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div key={edu.level} className="border border-hairline bg-obsidian p-5 space-y-1">
                  <div className="font-mono text-[11px] text-cool">{edu.duration}</div>
                  <h3 className="text-base font-display font-bold text-text-primary">
                    {edu.institution}
                  </h3>
                  <div className="text-xs text-text-secondary">{edu.degree}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate PDF Modal with Prev/Next Navigation */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          className="fixed inset-0 z-50 bg-void/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveDocIndex(null)}
        >
          <div
            className="bg-obsidian border border-hairline-strong w-full max-w-5xl h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-hairline flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-medium text-text-primary truncate">
                  {activeCert.title}
                </div>
                <div className="font-mono text-[11px] text-text-muted truncate">
                  {activeCert.issuer} · {activeCert.date}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
                <button
                  type="button"
                  onClick={() =>
                    setActiveDocIndex(
                      (activeDocIndex - 1 + filteredCerts.length) % filteredCerts.length
                    )
                  }
                  aria-label="Previous certificate"
                  className="p-1.5 border border-hairline text-text-secondary hover:text-text-primary"
                >
                  <ArrowLeft size={14} />
                </button>
                <span className="text-text-muted px-1">
                  {activeDocIndex + 1}/{filteredCerts.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveDocIndex((activeDocIndex + 1) % filteredCerts.length)}
                  aria-label="Next certificate"
                  className="p-1.5 border border-hairline text-text-secondary hover:text-text-primary"
                >
                  <ArrowRight size={14} />
                </button>
                <a
                  href={encodeURI(activeCert.pdfUrl)}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-text-primary text-void hover:bg-cool font-semibold transition-colors"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <a
                  href={encodeURI(activeCert.pdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline text-text-primary hover:border-cool"
                >
                  <ExternalLink size={13} />
                  <span>Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDocIndex(null)}
                  aria-label="Close certificate viewer"
                  className="p-1.5 text-text-secondary hover:text-text-primary"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-void">
              <iframe
                src={encodeURI(activeCert.pdfUrl)}
                title={activeCert.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Résumé Modal */}
      {resumeOpen && RESUME_CONFIG.available && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Résumé PDF Viewer"
          className="fixed inset-0 z-50 bg-void/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="bg-obsidian border border-hairline-strong w-full max-w-5xl h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-hairline flex items-center justify-between gap-4">
              <div className="font-mono text-xs text-text-primary">{RESUME_CONFIG.fileName}</div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <a
                  href={encodeURI(RESUME_CONFIG.pdfUrl)}
                  download={RESUME_CONFIG.fileName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-text-primary text-void hover:bg-cool font-semibold"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close résumé viewer"
                  className="p-1.5 text-text-secondary hover:text-text-primary"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-void">
              <iframe
                src={encodeURI(RESUME_CONFIG.pdfUrl)}
                title="Ansul Résumé PDF"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CredentialsSection;
