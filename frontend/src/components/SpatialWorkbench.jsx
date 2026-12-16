import React, { useState } from 'react';
import { Activity, ExternalLink, Layers, RefreshCw } from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';
import { checkHealth, isApiConfigured } from '../lib/api';

const SpatialWorkbench = ({ selectedSystemId, onSelectSystem }) => {
  const [activeNodeStep, setActiveNodeStep] = useState('01');
  const [probeState, setProbeState] = useState({
    loading: false,
    result: null,
    error: null,
  });

  const currentSystem =
    WORKBENCH_SYSTEMS.find((s) => s.id === selectedSystemId) || WORKBENCH_SYSTEMS[0];

  const activeNode =
    currentSystem.nodes.find((n) => n.step === activeNodeStep) || currentSystem.nodes[0];

  const handleSystemChange = (id) => {
    onSelectSystem(id);
    setActiveNodeStep('01');
  };

  const handleNodeKeyDown = (e, index) => {
    const nodes = currentSystem.nodes;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveNodeStep(nodes[(index + 1) % nodes.length].step);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveNodeStep(nodes[(index - 1 + nodes.length) % nodes.length].step);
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
        error: err.message || 'Unable to reach backend server.',
      });
    }
  };

  const nodeByStep = Object.fromEntries(currentSystem.nodes.map((n) => [n.step, n]));

  return (
    <section
      id="workbench"
      className="relative border-b border-hairline bg-obsidian spatial-grid py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-cyan mb-2">
              01 // Interactive Spatial Workbench
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Inspect the live system topology.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-text-secondary max-w-md">
            Select any architecture node to trace active data flows, verified repository modules,
            and engineering trade-offs.
          </p>
        </div>

        {/* System Switcher */}
        <div
          role="tablist"
          aria-label="Select system architecture"
          className="flex flex-wrap gap-2.5 mb-6"
        >
          {WORKBENCH_SYSTEMS.map((sys) => {
            const isSelected = sys.id === currentSystem.id;
            return (
              <button
                key={sys.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSystemChange(sys.id)}
                className={`px-4 py-2.5 border font-mono text-xs sm:text-sm transition-all ${
                  isSelected
                    ? 'bg-elevated text-text-primary border-hairline-strong shadow-lg'
                    : 'bg-void/60 text-text-secondary border-hairline hover:border-hairline-strong hover:text-text-primary'
                }`}
                style={
                  isSelected ? { borderColor: sys.accent, boxShadow: `0 0 24px ${sys.accent}22` } : undefined
                }
              >
                <span
                  className="inline-block w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: sys.accent }}
                  aria-hidden="true"
                />
                <span className="font-semibold">{sys.title}</span>
                <span className="ml-2 text-[11px] text-text-muted">[{sys.status}]</span>
              </button>
            );
          })}
        </div>

        {/* Workbench Container */}
        <div className="border border-hairline-strong bg-void/90">
          {/* Top Bar */}
          <div className="p-5 border-b border-hairline flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-panel/60">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase text-text-muted">
                <Layers size={13} aria-hidden="true" />
                <span>Verified Repository Architecture</span>
              </div>
              <p className="text-sm text-text-secondary">{currentSystem.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {currentSystem.liveProbeEnabled && (
                <button
                  type="button"
                  onClick={runLiveProbe}
                  disabled={probeState.loading}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-signal-amber/50 bg-signal-amber/10 text-signal-amber hover:bg-signal-amber hover:text-void transition-colors font-mono text-xs font-medium disabled:opacity-50"
                >
                  {probeState.loading ? (
                    <RefreshCw size={13} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <Activity size={13} aria-hidden="true" />
                  )}
                  <span>{probeState.loading ? 'Probing /health...' : 'Ping Live Backend'}</span>
                </button>
              )}
              <a
                href={currentSystem.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-hairline bg-obsidian text-text-primary hover:border-signal-cyan font-mono text-xs transition-colors"
              >
                <span>Source Repository</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Live Probe Output */}
          {currentSystem.liveProbeEnabled && (probeState.result || probeState.error || !isApiConfigured) && (
            <div className="px-5 py-2.5 border-b border-hairline bg-obsidian font-mono text-xs flex flex-wrap items-center justify-between gap-2">
              {probeState.result ? (
                <div className="flex flex-wrap items-center gap-4 text-signal-emerald">
                  <span className="font-semibold">HTTP 200 OK</span>
                  <span>Latency: {probeState.result.latencyMs}ms</span>
                  <span>DB State: {probeState.result.database}</span>
                </div>
              ) : probeState.error ? (
                <span className="text-signal-rose">Probe Error: {probeState.error}</span>
              ) : (
                <span className="text-text-muted">
                  VITE_API_BASE_URL is not configured; live backend probing is inactive.
                </span>
              )}
            </div>
          )}

          {/* Main Spatial Grid: Left Node Graph, Right Inspector */}
          <div className="grid grid-cols-1 xl:grid-cols-12">
            {/* Spatial Node Graph (Desktop) */}
            <div className="xl:col-span-8 border-b xl:border-b-0 xl:border-r border-hairline p-4 sm:p-6">
              {/* Desktop Interactive SVG + Positioned Nodes */}
              <div className="hidden md:block relative h-[430px] border border-hairline bg-obsidian/75 overflow-hidden">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {currentSystem.edges.map((edge) => {
                    const source = nodeByStep[edge.from];
                    const target = nodeByStep[edge.to];
                    if (!source || !target) return null;

                    const isConnected =
                      activeNode.step === edge.from || activeNode.step === edge.to;

                    const midX = (source.x + target.x) / 2;
                    const d = `M ${source.x} ${source.y} C ${midX} ${source.y}, ${midX} ${target.y}, ${target.x} ${target.y}`;

                    return (
                      <g key={`${edge.from}-${edge.to}`}>
                        <path
                          d={d}
                          fill="none"
                          stroke={isConnected ? currentSystem.accent : 'rgba(255,255,255,0.14)'}
                          strokeWidth={isConnected ? '0.55' : '0.3'}
                          strokeDasharray={isConnected ? '1.8 1.2' : 'none'}
                          className={isConnected ? 'animate-flow-dash' : ''}
                        />
                      </g>
                    );
                  })}
                </svg>

                {currentSystem.nodes.map((node, index) => {
                  const isActive = node.step === activeNode.step;
                  const isNeighbor = currentSystem.edges.some(
                    (e) =>
                      (e.from === activeNode.step && e.to === node.step) ||
                      (e.to === activeNode.step && e.from === node.step)
                  );

                  return (
                    <button
                      key={node.step}
                      type="button"
                      onClick={() => setActiveNodeStep(node.step)}
                      onKeyDown={(e) => handleNodeKeyDown(e, index)}
                      style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: 'translate(-50%, -50%)',
                        borderColor: isActive
                          ? currentSystem.accent
                          : isNeighbor
                          ? 'rgba(255,255,255,0.35)'
                          : undefined,
                        boxShadow: isActive ? `0 0 28px ${currentSystem.accent}33` : undefined,
                      }}
                      className={`absolute w-44 p-3 border text-left transition-all bg-panel/95 hover:bg-elevated ${
                        isActive ? 'z-20 scale-[1.03]' : 'z-10 border-hairline'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                        <span style={{ color: isActive ? currentSystem.accent : '#697586' }}>
                          NODE {node.step}
                        </span>
                        {isActive && (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: currentSystem.accent }}
                          />
                        )}
                      </div>
                      <div className="font-display font-bold text-xs text-text-primary leading-snug">
                        {node.layer}
                      </div>
                      <div className="font-mono text-[11px] text-text-secondary mt-0.5 truncate">
                        {node.module}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Intentional Vertical Pipeline */}
              <div className="md:hidden space-y-3">
                {currentSystem.nodes.map((node, index) => {
                  const isActive = node.step === activeNode.step;
                  return (
                    <button
                      key={node.step}
                      type="button"
                      onClick={() => setActiveNodeStep(node.step)}
                      onKeyDown={(e) => handleNodeKeyDown(e, index)}
                      style={isActive ? { borderColor: currentSystem.accent } : undefined}
                      className={`w-full p-4 border text-left transition-colors ${
                        isActive ? 'bg-panel' : 'bg-obsidian border-hairline'
                      }`}
                    >
                      <div className="font-mono text-[10px] mb-1" style={{ color: currentSystem.accent }}>
                        NODE {node.step} // {node.layer}
                      </div>
                      <div className="font-display font-bold text-sm text-text-primary">
                        {node.module}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Node Inspector */}
            <div className="xl:col-span-4 p-5 sm:p-6 bg-panel/40 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span style={{ color: currentSystem.accent }}>
                    NODE {activeNode.step} // {activeNode.layer}
                  </span>
                </div>

                <h3 className="text-2xl font-display font-bold text-text-primary">
                  {activeNode.module}
                </h3>

                <p className="text-sm text-text-secondary leading-relaxed">{activeNode.detail}</p>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted mb-2">
                    Verified Modules &amp; Files
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.artifacts.map((art) => (
                      <code
                        key={art}
                        className="px-2.5 py-1 bg-obsidian border border-hairline font-mono text-xs text-signal-cyan"
                      >
                        {art}
                      </code>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline">
                <div className="font-mono text-[10px] uppercase tracking-wider text-signal-amber mb-1.5">
                  Architectural Trade-Off
                </div>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {activeNode.tradeoff}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpatialWorkbench;
