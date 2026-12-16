import React, { useMemo, useState } from 'react';
import { ExternalLink, Eye, EyeOff, FlaskConical } from 'lucide-react';
import { EXPERIMENTS } from '../data/portfolioData';
import { useRouteMeta } from '../lib/useRouteMeta';

function analyzePassword(pwd) {
  if (!pwd) {
    return {
      score: 0,
      label: 'Enter a sample password',
      entropy: 0,
      tips: ['Use at least 12 characters with mixed case, numbers, and symbols.'],
    };
  }
  let pool = 0;
  if (/[a-z]/.test(pwd)) pool += 26;
  if (/[A-Z]/.test(pwd)) pool += 26;
  if (/[0-9]/.test(pwd)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pwd)) pool += 32;

  const entropy = Math.round(pwd.length * Math.log2(Math.max(pool, 1)));
  const tips = [];
  if (pwd.length < 12) tips.push('Increase length to 12+ characters.');
  if (!/[A-Z]/.test(pwd)) tips.push('Add uppercase letters.');
  if (!/[0-9]/.test(pwd)) tips.push('Include digits.');
  if (!/[^a-zA-Z0-9]/.test(pwd)) tips.push('Add special characters.');
  if (/(.)\1{2,}/.test(pwd)) tips.push('Avoid repeating the same character 3+ times.');
  if (/123|abc|qwerty|password/i.test(pwd)) tips.push('Avoid predictable sequences or common words.');

  let score = Math.min(100, Math.round((entropy / 80) * 100));
  if (/(.)\1{2,}|123|abc|qwerty|password/i.test(pwd)) score = Math.min(score, 40);

  const label =
    score >= 80 ? 'Strong' : score >= 55 ? 'Moderate' : score >= 30 ? 'Weak' : 'Very Weak';

  return { score, label, entropy, tips };
}

const LabPage = () => {
  useRouteMeta(
    'Innovation Lab',
    'Verified ongoing technical experiments and interactive research demonstrations by Ansul.'
  );

  const [passwordInput, setPasswordInput] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const pwdResult = useMemo(() => analyzePassword(passwordInput), [passwordInput]);

  const [factors, setFactors] = useState({
    MonsoonIntensity: 7,
    TopographyDrainage: 6,
    DrainageSystems: 4,
    Deforestation: 6,
    Urbanization: 7,
  });

  const floodProb = useMemo(() => {
    const weighted =
      factors.MonsoonIntensity * 0.28 +
      factors.TopographyDrainage * 0.18 +
      (11 - factors.DrainageSystems) * 0.22 +
      factors.Deforestation * 0.16 +
      factors.Urbanization * 0.16;
    return Math.min(0.96, Math.max(0.08, Number((weighted / 10).toFixed(2))));
  }, [factors]);

  return (
    <div className="min-h-screen bg-void pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cool font-medium">
            <FlaskConical size={14} />
            <span>Innovation Lab</span>
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-text-primary">
            Experiments &amp; Applied Research.
          </h1>
          <p className="text-text-secondary">
            Ongoing technical experiments with documented objectives, findings, and known
            limitations.
          </p>
        </div>

        <div className="space-y-12">
          {EXPERIMENTS.map((exp) => (
            <article key={exp.id} className="border border-hairline-strong bg-obsidian p-6 sm:p-10 space-y-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <span className="font-mono text-xs text-warm uppercase">{exp.stage}</span>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-text-primary mt-1">
                    {exp.title}
                  </h2>
                </div>
                <a
                  href={exp.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-hairline bg-void text-xs font-mono text-text-primary hover:border-cool"
                >
                  <span>Repository</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div>
                  <div className="font-mono text-[11px] uppercase text-text-muted mb-1">
                    Research Objective
                  </div>
                  <p className="text-text-secondary">{exp.objective}</p>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase text-text-muted mb-1">
                    Technical Approach
                  </div>
                  <p className="text-text-secondary">{exp.approach}</p>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase text-cool mb-1">Findings</div>
                  <p className="text-text-primary">{exp.findings}</p>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase text-warm mb-1">
                    Known Limitations
                  </div>
                  <p className="text-text-secondary">{exp.limitations}</p>
                </div>
              </div>

              {/* Interactive Demo */}
              {exp.demoKey === 'password' && (
                <div className="border border-hairline bg-void p-6 space-y-4">
                  <div className="font-mono text-xs text-cool uppercase">
                    Interactive Demo — Local Only (Never Transmitted)
                  </div>
                  <div className="relative max-w-md">
                    <input
                      type={showPwd ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Enter sample password..."
                      aria-label="Sample password input"
                      autoComplete="off"
                      className="w-full px-4 py-2.5 pr-10 bg-obsidian border border-hairline text-sm font-mono text-text-primary focus:border-cool focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((p) => !p)}
                      aria-label={showPwd ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
                    >
                      {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-6 font-mono text-xs">
                    <span>Strength: {pwdResult.label}</span>
                    <span className="text-cool">~{pwdResult.entropy} bits entropy</span>
                  </div>
                  {pwdResult.tips.length > 0 && (
                    <ul className="text-xs text-text-secondary space-y-1">
                      {pwdResult.tips.map((t) => (
                        <li key={t}>— {t}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {exp.demoKey === 'flood' && (
                <div className="border border-hairline bg-void p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="font-mono text-xs text-cool uppercase">
                      Illustrative Simulation (Not an Active Forecast)
                    </div>
                    {Object.entries(factors).map(([k, v]) => (
                      <div key={k}>
                        <div className="flex justify-between font-mono text-xs mb-1">
                          <span className="text-text-secondary">{k}</span>
                          <span className="text-cool">{v} / 10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={v}
                          aria-label={k}
                          onChange={(e) =>
                            setFactors((prev) => ({ ...prev, [k]: Number(e.target.value) }))
                          }
                          className="w-full accent-cool"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="lg:col-span-5 border border-hairline bg-obsidian p-6 space-y-2">
                    <div className="font-mono text-xs text-text-muted">SIMULATED PROBABILITY</div>
                    <div className="text-4xl font-display font-bold text-text-primary">
                      {Math.round(floodProb * 100)}%
                    </div>
                    <div className="font-mono text-xs text-warm">
                      {floodProb < 0.4 ? 'Low Risk' : floodProb <= 0.7 ? 'Moderate Risk' : 'High Risk (>0.70)'}
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LabPage;
