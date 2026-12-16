import React, { lazy, Suspense, useMemo, useState } from 'react';
import { Eye, EyeOff, FlaskConical, Lock, Shapes, Waves } from 'lucide-react';

const ProcessSculpture = lazy(() => import('./ProcessSculpture'));

function analyzePassword(pwd) {
  if (!pwd) {
    return {
      score: 0,
      label: 'Enter a password',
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
  if (/(.)\1{2,}|123|abc|qwerty|password/i.test(pwd)) {
    score = Math.min(score, 40);
  }

  const label =
    score >= 80 ? 'Strong' : score >= 55 ? 'Moderate' : score >= 30 ? 'Weak' : 'Very Weak';

  return { score, label, entropy, tips };
}

const LAB_TABS = [
  { id: 'password', label: 'Password Analyser', icon: Lock },
  { id: 'flood', label: 'Flood Risk Explorer', icon: Waves },
  { id: 'geometry', label: 'Geometry Playground', icon: Shapes },
];

const InnovationLab = () => {
  const [activeTab, setActiveTab] = useState('password');

  // Password Analyser State (local-only, never transmitted)
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const pwdResult = useMemo(() => analyzePassword(passwordInput), [passwordInput]);

  // Flood Explorer State (Illustrative Simulation)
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

  const floodSeverity =
    floodProb < 0.4
      ? { label: 'Low Risk', color: 'text-cool' }
      : floodProb <= 0.7
      ? { label: 'Moderate Risk', color: 'text-warm' }
      : { label: 'High Risk (Alert Threshold)', color: 'text-[#f43f5e]' };

  // Geometry Playground State
  const [geoComplexity, setGeoComplexity] = useState(7);
  const [geoSpeed, setGeoSpeed] = useState(1);
  const [geoWireframe, setGeoWireframe] = useState(false);
  const [geoLight, setGeoLight] = useState('dual');

  return (
    <section id="lab" className="border-b border-hairline bg-void py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cool font-medium">
              <FlaskConical size={14} aria-hidden="true" />
              <span>Innovation Lab</span>
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Functional Technical Demos.
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Interactive tools grounded in my repositories. Try each demonstration directly in the
            browser.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Innovation Lab Demos">
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono border transition-colors ${
                  active
                    ? 'bg-panel text-text-primary border-cool'
                    : 'bg-obsidian text-text-secondary border-hairline hover:border-hairline-strong'
                }`}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Demonstration Panel */}
        <div className="border border-hairline-strong bg-obsidian p-6 sm:p-10">
          {activeTab === 'password' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-2xl font-display font-bold text-text-primary">
                    Local Password Strength Analyser
                  </h3>
                  <p className="text-xs text-text-muted">
                    Inspired by `Password-Strength-Analyzer`. Evaluated 100% locally in your browser
                    — never sent, logged, or stored.
                  </p>
                </div>

                <div className="relative">
                  <label htmlFor="lab-password" className="sr-only">
                    Test password input
                  </label>
                  <input
                    id="lab-password"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Type a sample password to test..."
                    autoComplete="off"
                    className="w-full px-4 py-3 pr-12 bg-void border border-hairline text-text-primary font-mono text-sm focus:border-cool focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-text-secondary">Strength: {pwdResult.label}</span>
                    <span className="text-cool">~{pwdResult.entropy} bits entropy</span>
                  </div>
                  <div className="h-2 bg-void border border-hairline overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${pwdResult.score}%`,
                        backgroundColor:
                          pwdResult.score >= 80
                            ? '#2dd4bf'
                            : pwdResult.score >= 55
                            ? '#e86a42'
                            : '#f43f5e',
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-hairline pt-6 lg:pt-0 lg:pl-8 space-y-3">
                <div className="font-mono text-xs uppercase text-text-muted">
                  Improvement Suggestions
                </div>
                {pwdResult.tips.length === 0 ? (
                  <p className="text-sm text-cool">
                    Good character diversity and length with no common sequence patterns detected.
                  </p>
                ) : (
                  <ul className="space-y-2 text-sm text-text-secondary">
                    {pwdResult.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <span className="text-warm">—</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {activeTab === 'flood' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-2xl font-display font-bold text-text-primary">
                    Flood Risk Explorer
                  </h3>
                  <p className="text-xs text-text-muted">
                    Illustrative simulation based on `FloodFeatures` parameters in `FloodGuardAi` —
                    not an active meteorological forecast.
                  </p>
                </div>

                <div className="space-y-4">
                  {Object.entries(factors).map(([key, val]) => (
                    <div key={key} className="space-y-1">
                      <div className="flex justify-between font-mono text-xs">
                        <span className="text-text-secondary">{key}</span>
                        <span className="text-cool">{val} / 10</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={val}
                        onChange={(e) =>
                          setFactors((prev) => ({ ...prev, [key]: Number(e.target.value) }))
                        }
                        aria-label={key}
                        className="w-full accent-cool cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 border border-hairline bg-void p-6 space-y-4">
                <div className="font-mono text-[11px] uppercase text-text-muted">
                  Illustrative Simulation Output
                </div>
                <div className="text-4xl font-display font-bold text-text-primary">
                  {Math.round(floodProb * 100)}%
                </div>
                <div className={`font-mono text-sm font-semibold ${floodSeverity.color}`}>
                  {floodSeverity.label}
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Thresholds mirror `calculate_severity()` in `FloodGuardAi/backend/main.py`
                  (&lt;0.40 Low, 0.40–0.70 Moderate, &gt;0.70 High).
                </p>
              </div>
            </div>
          )}

          {activeTab === 'geometry' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-2xl font-display font-bold text-text-primary">
                    Creative Geometry Playground
                  </h3>
                  <p className="text-xs text-text-muted">
                    Interact with the procedural folded-surface Three.js sculpture directly.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between font-mono text-xs mb-1">
                      <span className="text-text-secondary">Facet Complexity</span>
                      <span className="text-warm">{geoComplexity} facets</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="10"
                      value={geoComplexity}
                      onChange={(e) => setGeoComplexity(Number(e.target.value))}
                      className="w-full accent-warm"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono text-xs mb-1">
                      <span className="text-text-secondary">Rotation Speed</span>
                      <span className="text-cool">{geoSpeed.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="2.5"
                      step="0.1"
                      value={geoSpeed}
                      onChange={(e) => setGeoSpeed(Number(e.target.value))}
                      className="w-full accent-cool"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setGeoWireframe((p) => !p)}
                      className={`px-3 py-1.5 font-mono text-xs border ${
                        geoWireframe
                          ? 'bg-cool text-void border-cool font-semibold'
                          : 'bg-void text-text-secondary border-hairline'
                      }`}
                    >
                      {geoWireframe ? 'Wireframe: ON' : 'Wireframe: OFF'}
                    </button>

                    {['dual', 'warm', 'cool'].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setGeoLight(mode)}
                        className={`px-3 py-1.5 font-mono text-xs border uppercase ${
                          geoLight === mode
                            ? 'bg-text-primary text-void border-text-primary font-semibold'
                            : 'bg-void text-text-secondary border-hairline'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 relative h-[320px] sm:h-[380px] border border-hairline bg-void overflow-hidden">
                <Suspense fallback={null}>
                  <ProcessSculpture
                    phase="assemble"
                    complexity={geoComplexity}
                    speed={geoSpeed}
                    wireframeOnly={geoWireframe}
                    lightMode={geoLight}
                  />
                </Suspense>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InnovationLab;
