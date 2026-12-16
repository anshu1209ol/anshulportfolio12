import React, { useState, useEffect, useCallback } from 'react';
import {
  Award,
  Download,
  ExternalLink,
  FileText,
  Printer,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AWARDS_AND_ACTIVITIES,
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
  const [activeDoc, setActiveDoc] = useState(null);

  const loadCertificates = useCallback(async () => {
    setLoading(true);
    setApiNotice('');

    if (!isApiConfigured) {
      setCerts(FALLBACK_CERTIFICATES);
      setDataSource('fallback');
      setApiNotice('Backend API URL is not configured; showing verified archive records.');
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

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openDocument = (title, rawUrl, downloadName) => {
    if (!rawUrl) return;
    setActiveDoc({
      title,
      url: encodeURI(rawUrl),
      downloadName,
    });
  };

  return (
    <section id="credentials" className="border-b border-hairline bg-void py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-amber mb-2">
              04 // Credentials, Certificates &amp; Résumé
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Verified Records &amp; Documents
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span
              className={`px-3 py-1 border ${
                dataSource === 'live'
                  ? 'border-signal-emerald/50 text-signal-emerald bg-signal-emerald/10'
                  : 'border-hairline text-text-secondary bg-panel'
              }`}
            >
              Source: {loading ? 'Checking...' : dataSource === 'live' ? 'MongoDB Live' : 'Verified Archive'}
            </span>
            <button
              type="button"
              onClick={loadCertificates}
              disabled={loading}
              aria-label="Refresh certificates from backend"
              className="p-2 border border-hairline bg-panel hover:border-signal-cyan text-text-primary transition-colors disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
            </button>
          </div>
        </div>

        {apiNotice && (
          <div className="px-4 py-2.5 border border-hairline bg-panel font-mono text-xs text-text-secondary">
            {apiNotice}
          </div>
        )}

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted border-b border-hairline pb-2 mb-6">
            Technical Certificates
          </h3>

          {loading ? (
            <div className="py-10 font-mono text-xs text-text-muted">
              Loading certificate records...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {certs.map((cert, index) => (
                <article
                  key={cert._id || `${cert.title}-${index}`}
                  className={`border p-5 flex flex-col justify-between bg-obsidian ${
                    cert.featured ? 'border-signal-amber/50' : 'border-hairline'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-signal-cyan">
                        <ShieldCheck size={14} aria-hidden="true" />
                        <span>{cert.issuer}</span>
                      </span>
                      <span className="font-mono text-xs text-text-muted">{cert.date}</span>
                    </div>
                    <h4 className="text-lg font-display font-bold text-text-primary mb-2">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed mb-5">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-hairline flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openDocument(
                          cert.title,
                          cert.pdfUrl,
                          `${cert.title.replace(/[^a-z0-9]/gi, '_')}.pdf`
                        )
                      }
                      className="font-mono text-xs font-medium text-signal-amber hover:text-signal-cyan underline underline-offset-4"
                    >
                      Preview PDF
                    </button>
                    <a
                      href={encodeURI(cert.pdfUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-text-secondary hover:text-text-primary"
                    >
                      <span>Open Tab</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted border-b border-hairline pb-2 mb-6">
            Awards &amp; Participations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AWARDS_AND_ACTIVITIES.map((item) => (
              <div key={item.title} className="border border-hairline bg-panel/60 p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-signal-amber mb-1.5">
                  <Award size={14} aria-hidden="true" />
                  <span>{item.event}</span>
                </div>
                <h4 className="text-base font-display font-bold text-text-primary">{item.title}</h4>
                <p className="font-mono text-xs text-text-muted mt-0.5 mb-2">{item.organization}</p>
                <p className="text-sm text-text-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="resume" className="border border-signal-cyan/40 bg-obsidian p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal-cyan">
                <FileText size={14} aria-hidden="true" />
                <span>Curriculum Vitae / Résumé</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary">
                {RESUME_CONFIG.available
                  ? 'View or Download Résumé PDF'
                  : 'Engineering Dossier & Résumé'}
              </h3>
              <p className="text-sm sm:text-base text-text-secondary">
                {RESUME_CONFIG.available
                  ? `Updated ${RESUME_CONFIG.lastUpdated}. Available for in-browser viewing or direct PDF download.`
                  : RESUME_CONFIG.note}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              {RESUME_CONFIG.available ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      openDocument('Ansul — Résumé', RESUME_CONFIG.pdfUrl, RESUME_CONFIG.fileName)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong bg-panel text-text-primary hover:border-signal-cyan font-mono text-xs font-medium transition-colors"
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>View Résumé</span>
                  </button>
                  <a
                    href={encodeURI(RESUME_CONFIG.pdfUrl)}
                    download={RESUME_CONFIG.fileName}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-signal-cyan text-void hover:opacity-90 font-mono text-xs font-semibold transition-opacity"
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-signal-amber text-void hover:bg-signal-cyan font-mono text-xs font-semibold transition-colors"
                  >
                    <Printer size={15} aria-hidden="true" />
                    <span>Print Dossier</span>
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}?subject=Request%20for%20Resume%20PDF`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong bg-panel text-text-primary hover:border-signal-cyan font-mono text-xs font-medium transition-colors"
                  >
                    <span>Request PDF via Email</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
          className="fixed inset-0 z-50 bg-void/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="bg-obsidian border border-hairline-strong w-full max-w-4xl h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-hairline flex items-center justify-between gap-4 bg-panel">
              <div className="font-mono text-xs sm:text-sm font-semibold text-text-primary truncate">
                {activeDoc.title}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={activeDoc.url}
                  download={activeDoc.downloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-signal-cyan text-void font-mono text-xs font-semibold"
                >
                  <Download size={13} aria-hidden="true" />
                  <span>Download</span>
                </a>
                <a
                  href={activeDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-obsidian text-text-primary hover:border-signal-cyan font-mono text-xs"
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  <span>New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Close document preview"
                  className="p-1.5 border border-hairline text-text-primary hover:border-signal-rose"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-void">
              <iframe
                src={activeDoc.url}
                title={activeDoc.title}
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
