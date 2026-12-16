import React, { useState, useEffect, useCallback } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Printer,
  RefreshCw,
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
    <section id="credentials" className="border-b border-hairline bg-void py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
              Credentials
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Certificates, Awards &amp; Résumé
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 border border-hairline bg-obsidian text-text-secondary">
              {loading ? 'Checking...' : dataSource === 'live' ? 'MongoDB Live' : 'Verified Archive'}
            </span>
            <button
              type="button"
              onClick={loadCertificates}
              disabled={loading}
              aria-label="Refresh certificates"
              className="p-2 border border-hairline bg-obsidian hover:border-accent text-text-primary transition-colors disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
            </button>
          </div>
        </div>

        {apiNotice && (
          <div className="px-4 py-2.5 border border-hairline bg-obsidian text-xs text-text-secondary">
            {apiNotice}
          </div>
        )}

        {loading ? (
          <div className="py-10 text-xs text-text-muted">Loading certificates...</div>
        ) : (
          <div className="border-t border-hairline divide-y divide-hairline">
            {certs.map((cert, index) => (
              <div
                key={cert._id || `${cert.title}-${index}`}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-5">
                  <h3 className="text-lg font-display font-bold text-text-primary">{cert.title}</h3>
                  <div className="text-xs text-text-muted mt-0.5">
                    {cert.issuer} · {cert.date}
                  </div>
                </div>
                <p className="md:col-span-5 text-sm text-text-secondary">{cert.description}</p>
                <div className="md:col-span-2 md:text-right flex md:justify-end gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      openDocument(
                        cert.title,
                        cert.pdfUrl,
                        `${cert.title.replace(/[^a-z0-9]/gi, '_')}.pdf`
                      )
                    }
                    className="text-text-primary border-b border-accent pb-0.5 hover:text-accent transition-colors"
                  >
                    Preview
                  </button>
                  <a
                    href={encodeURI(cert.pdfUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-text-secondary hover:text-text-primary"
                  >
                    <span>Open</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div>
          <h3 className="text-xs uppercase tracking-widest text-text-muted mb-6">
            Awards &amp; Community
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AWARDS_AND_ACTIVITIES.map((item) => (
              <div key={item.title} className="border-t border-hairline pt-4 space-y-1">
                <div className="text-xs text-accent">{item.event}</div>
                <h4 className="text-base font-display font-bold text-text-primary">{item.title}</h4>
                <div className="text-xs text-text-muted">{item.organization}</div>
                <p className="text-sm text-text-secondary pt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="resume" className="border border-hairline bg-obsidian p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs uppercase tracking-widest text-accent">Résumé</div>
              <h3 className="text-2xl font-display font-bold text-text-primary">
                {RESUME_CONFIG.available
                  ? 'View or Download Résumé PDF'
                  : 'Engineering Dossier & Résumé'}
              </h3>
              <p className="text-sm text-text-secondary">
                {RESUME_CONFIG.available
                  ? `Updated ${RESUME_CONFIG.lastUpdated}. Available for viewing or PDF download.`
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
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-text-primary hover:border-accent text-xs transition-colors"
                  >
                    <FileText size={14} aria-hidden="true" />
                    <span>View Résumé</span>
                  </button>
                  <a
                    href={encodeURI(RESUME_CONFIG.pdfUrl)}
                    download={RESUME_CONFIG.fileName}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void hover:bg-accent hover:text-text-primary text-xs font-medium transition-colors"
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
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void hover:bg-accent hover:text-text-primary text-xs font-medium transition-colors"
                  >
                    <Printer size={14} aria-hidden="true" />
                    <span>Print Dossier</span>
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}?subject=Request%20for%20Resume%20PDF`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong text-text-primary hover:border-accent text-xs transition-colors"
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
            <div className="px-4 py-3 border-b border-hairline flex items-center justify-between gap-4">
              <div className="text-xs sm:text-sm font-medium text-text-primary truncate">
                {activeDoc.title}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={activeDoc.url}
                  download={activeDoc.downloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-text-primary text-void hover:bg-accent hover:text-text-primary text-xs font-medium transition-colors"
                >
                  <Download size={13} aria-hidden="true" />
                  <span>Download</span>
                </a>
                <a
                  href={activeDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline text-text-primary hover:border-accent text-xs"
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  <span>Open</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Close document preview"
                  className="p-1.5 text-text-secondary hover:text-text-primary"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-void">
              <iframe src={activeDoc.url} title={activeDoc.title} className="w-full h-full border-0" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CredentialsSection;
