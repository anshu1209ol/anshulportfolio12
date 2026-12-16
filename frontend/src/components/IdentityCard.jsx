import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Github, Linkedin, RotateCw, UserCheck } from 'lucide-react';
import profilePic from '../assets/Anshul.png';
import { PROFILE, RESUME_CONFIG } from '../data/portfolioData';

const IdentityCard = () => {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 50 });

  const handlePointerMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 12,
      ry: (nx - 0.5) * 14,
      lx: nx * 100,
      ly: ny * 100,
    });
  };

  const downloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${PROFILE.name}`,
      `TITLE:${PROFILE.role}`,
      `EMAIL:${PROFILE.email}`,
      'URL:https://www.anshulsingh.me/',
      'ADR;TYPE=WORK:;;Gwalior;Madhya Pradesh;;India',
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ansul_Identity.vcf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="font-mono text-xs uppercase tracking-widest text-cool">
          Interactive Identity Card
        </div>
        <button
          type="button"
          onClick={() => setFlipped((p) => !p)}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-text-primary"
        >
          <RotateCw size={12} />
          <span>{flipped ? 'Front' : 'Back & QR'}</span>
        </button>
      </div>

      <div className="perspective-1200">
        <div
          role="button"
          tabIndex={0}
          aria-label="Interactive developer identity card. Press Enter or Space to flip."
          onClick={() => setFlipped((p) => !p)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((p) => !p);
            }
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0, lx: 50, ly: 50 })}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${flipped ? 180 + tilt.ry : tilt.ry}deg)`,
            transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="preserve-3d relative w-full h-[270px] cursor-pointer select-none"
        >
          {/* FRONT */}
          <div className="backface-hidden absolute inset-0 border border-hairline-strong bg-gradient-to-br from-obsidian via-panel to-void p-6 flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(280px circle at ${tilt.lx}% ${tilt.ly}%, rgba(45,212,191,0.14), rgba(232,106,66,0.08) 45%, transparent 72%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={profilePic}
                  alt="Ansul"
                  className="w-16 h-16 rounded-full object-cover object-top border border-hairline-strong"
                />
                <div>
                  <div className="font-display text-xl font-bold text-text-primary">
                    {PROFILE.name}
                  </div>
                  <div className="text-xs text-warm font-medium">{PROFILE.role}</div>
                  <div className="text-[11px] text-text-muted mt-0.5">{PROFILE.location}</div>
                </div>
              </div>
              <span className="font-mono text-xs text-cool">ANSUL.EXE</span>
            </div>

            <div className="relative z-10 border-t border-hairline pt-4 flex items-center justify-between text-xs font-mono text-text-secondary">
              <span>B.Tech IT · Amity Univ. Gwalior (2024–2028)</span>
              <span className="text-text-muted">Click to flip</span>
            </div>
          </div>

          {/* BACK */}
          <div
            className="backface-hidden rotate-y-180 absolute inset-0 border border-cool/50 bg-obsidian p-6 flex items-center justify-between gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-3">
              <div className="font-mono text-[10px] uppercase text-cool">Verified Access</div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-xs text-text-primary hover:border-cool"
                >
                  <Github size={13} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-xs text-text-primary hover:border-cool"
                >
                  <Linkedin size={13} />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={downloadVCard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-text-primary text-void text-xs font-semibold hover:bg-cool transition-colors"
                >
                  <UserCheck size={13} />
                  <span>Save vCard</span>
                </button>
                {RESUME_CONFIG.available && (
                  <a
                    href={RESUME_CONFIG.pdfUrl}
                    download={RESUME_CONFIG.fileName}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-warm text-warm hover:bg-warm hover:text-void text-xs font-mono transition-colors"
                  >
                    <Download size={13} />
                    <span>Résumé PDF</span>
                  </a>
                )}
              </div>
            </div>

            <div className="bg-white p-2 shrink-0">
              <QRCodeSVG value="https://www.anshulsingh.me/" size={108} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdentityCard;
