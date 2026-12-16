import React, { useEffect, useState } from 'react';
import { Activity, ExternalLink, Pause, Play, RefreshCw, RotateCcw, StepForward } from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';
import { checkHealth, isApiConfigured } from '../lib/api';

const ArchitectureStage = ({ selectedSystemId, onSelectSystem }) => {
  const [activeStep, setActiveStep] = useState('01');
  const [simulating, setSimulating] = useState(false);
  const [probeState, setProbeState] = useState({ loading: false, result: null, error: null });

  const currentSystem =
    WORKBENCH_SYSTEMS.find((s) => s.id === selectedSystemId) || WORKBENCH_SYSTEMS[0];

  const activeIndex = Math.max(
    0,
    currentSystem.nodes.findIndex((n) => n.step === activeStep)
  );
  const activeNode = currentSystem.nodes[activeIndex] || currentSystem.nodes[0];
  const nodeByStep = Object.fromEntries(currentSystem.nodes.map((n) => [n.step, n]));

  useEffect(() => {
    if (!simulating) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        const idx = currentSystem.nodes.findIndex((n) => n.step === prev);
        const nextIdx = (idx + 1) % currentSystem.nodes.length;
        return currentSystem.nodes[nextIdx].step;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [simulating, currentSystem]);

  const handleSystemSwitch = (id) => {
    setSimulating(false);
    onSelectSystem(id);
    setActiveStep('01');
  };

  const handleStep = () => {
    setSimulating(false);
    const nextIdx = (activeIndex + 1) % currentSystem.nodes.length;
    setActiveStep(currentSystem.nodes[nextIdx].step);
  };

  const handleReset = () => {
    setSimulating(false);
    setActiveStep('01');
  };

  const handleKeyDown = (e, idx) => {
    const nodes = currentSystem.nodes;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveStep(nodes[(idx + 1) % nodes.length].step);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveStep(nodes[(idx - 1 + nodes.length) % nodes.length].step);
    }
  };

  const runLiveProbe = async () => {
    setProbeState({ loading: true, result: null, error: null });
    try {
      const health = await checkHealth();
      setProbeState({ loading: false, result: health, error: null });
    } catch (err) {
      setProbeState({
        loading: false,
        result: null,
        error: err.message || 'Backend unreachable.',
      });
    }
  };

  return (
    <section id="architecture" className="border-b border-hairline bg-obsidian py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-cool font-medium">
              System Architecture
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              How the pieces connect.
            </h2>
          </div>
          <p className="text-xs font-mono text-text-muted">
            Illustrative request simulation — based on verified repository code.
          </p>
        </div>

        {/* Project Switcher & Simulation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <div className="flex flex-wrap gap-6" role="tablist" aria-label="Select architecture">
            {WORKBENCH_SYSTEMS.map((sys) => {
              const selected = sys.id === currentSystem.id;
              return (
                <button
                  key={sys.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSystemSwitch(sys.id)}
                  className={`pb-2 text-sm font-medium transition-colors border-b-2 ${
                    selected
                      ? 'text-text-primary border-warm'
                      : 'text-text-muted border-transparent hover:text-text-secondary'
                  }`}
                >
                  {sys.title}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setSimulating((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-primary hover:border-cool font-mono"
            >
              {simulating ? <Pause size={12} /> : <Play size={12} />}
              <span>{simulating ? 'Pause' : 'Simulate Request'}</span>
            </button>
            <button
              type="button"
              onClick={handleStep}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-secondary hover:text-text-primary font-mono"
            >
              <StepForward size={12} />
              <span>Step</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset simulation"
              className="p-1.5 border border-hairline bg-void text-text-secondary hover:text-text-primary"
            >
              <RotateCcw size={12} />
            </button>
            {currentSystem.liveProbeEnabled && (
              <button
                type="button"
                onClick={runLiveProbe}
                disabled={probeState.loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-warm/40 text-warm hover:bg-warm hover:text-void font-mono transition-colors disabled:opacity-50"
              >
                {probeState.loading ? (
                  <RefreshCw size={12} className="animate-spin" />
                ) : (
                  <Activity size={12} />
                )}
                <span>{probeState.loading ? 'Checking...' : 'Test /health'}</span>
              </button>
            )}
            <a
              href={currentSystem.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-text-secondary hover:text-text-primary"
            >
              <span>Repo</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {currentSystem.liveProbeEnabled && (probeState.result || probeState.error || !isApiConfigured) && (
          <div className="text-xs font-mono text-text-secondary">
            {probeState.result ? (
              <span className="text-cool">
                Backend responded 200 OK in {probeState.result.latencyMs}ms (database:{' '}
                {probeState.result.database}).
              </span>
            ) : probeState.error ? (
              <span className="text-warm">Backend check: {probeState.error}</span>
            ) : (
              <span>VITE_API_BASE_URL is not set in this environment.</span>
            )}
          </div>
        )}

        {/* Bespoke SVG Blueprint + Editorial Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="hidden sm:block relative h-[400px] bg-void border border-hairline overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {currentSystem.edges.map((edge) => {
                  const s = nodeByStep[edge.from];
                  const t = nodeByStep[edge.to];
                  if (!s || !t) return null;
                  const connected = activeNode.step === edge.from || activeNode.step === edge.to;
                  const midX = (s.x + t.x) / 2;
                  const d = `M ${s.x} ${s.y} C ${midX} ${s.y}, ${midX} ${t.y}, ${t.x} ${t.y}`;
                  return (
                    <path
                      key={`${edge.from}-${edge.to}`}
                      d={d}
                      fill="none"
                      stroke={connected ? '#2dd4bf' : 'rgba(244,242,237,0.16)'}
                      strokeWidth={connected ? '0.65' : '0.3'}
                      strokeDasharray={connected ? '2 1.2' : 'none'}
                      className={connected ? 'animate-flow-pulse' : ''}
                    />
                  );
                })}
              </svg>

              {currentSystem.nodes.map((node, idx) => {
                const isSelected = node.step === activeNode.step;
                return (
                  <button
                    key={node.step}
                    type="button"
                    onClick={() => {
                      setSimulating(false);
                      setActiveStep(node.step);
                    }}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute w-40 p-3 border text-left transition-colors ${
                      isSelected
                        ? 'bg-panel border-cool z-20'
                        : 'bg-obsidian/95 border-hairline hover:border-hairline-strong z-10'
                    }`}
                  >
                    <div className="text-[11px] font-medium text-text-primary leading-snug">
                      {node.layer}
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5 truncate">
                      {node.module}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="sm:hidden space-y-2">
              {currentSystem.nodes.map((node, idx) => {
                const isSelected = node.step === activeNode.step;
                return (
                  <button
                    key={node.step}
                    type="button"
                    onClick={() => setActiveStep(node.step)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`w-full p-4 border text-left transition-colors ${
                      isSelected ? 'bg-panel border-cool' : 'bg-void border-hairline'
                    }`}
                  >
                    <div className="text-sm font-medium text-text-primary">{node.layer}</div>
                    <div className="text-xs text-text-muted">{node.module}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-widest text-cool">
                Step {activeNode.step} · {activeNode.layer}
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary">
                {activeNode.module}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{activeNode.detail}</p>
            </div>

            <div className="border-t border-hairline pt-4">
              <div className="text-xs uppercase tracking-widest text-text-muted mb-2">
                Verified Files
              </div>
              <div className="flex flex-wrap gap-2">
                {activeNode.artifacts.map((art) => (
                  <code
                    key={art}
                    className="px-2.5 py-1 bg-void border border-hairline text-xs text-text-secondary font-mono"
                  >
                    {art}
                  </code>
                ))}
              </div>
            </div>

            <div className="border-t border-hairline pt-4">
              <div className="text-xs uppercase tracking-widest text-text-muted mb-1">
                Design Decision
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{activeNode.tradeoff}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureStage;
