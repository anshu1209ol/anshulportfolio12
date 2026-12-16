import React, { useState } from 'react';
import { Activity, ArrowRight, ExternalLink, Layers, RefreshCw } from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';
import { checkHealth, isApiConfigured } from '../lib/api';

const SystemsWorkbench = () => {
  const [selectedSystemId, setSelectedSystemId] = useState(WORKBENCH_SYSTEMS[0].id);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [probeState, setProbeState] = useState({
    loading: false,
    result: null,
    error: null,
  });

  const currentSystem =
    WORKBENCH_SYSTEMS.find((s) => s.id === selectedSystemId) || WORKBENCH_SYSTEMS[0];
  const safeNodeIndex = Math.min(activeNodeIndex, currentSystem.nodes.length - 1);
  const activeNode = currentSystem.nodes[safeNodeIndex];

  const handleSystemSelect = (id) => {
    setSelectedSystemId(id);
    setActiveNodeIndex(0);
  };

  const handleNodeKeyDown = (e, index) => {
    const total = currentSystem.nodes.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveNodeIndex((index + 1) % total);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveNodeIndex((index - 1 + total) % total);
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

  return (
    <section id="workbench" className="border-b border-rule bg-surface/60 drafting-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-vermilion mb-2">
              01 // Interactive Systems Workbench
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ink">
              Inspect how each system is wired.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md">
            Select a build and step through its execution pipeline to review modules, artifacts,
            and engineering trade-offs.
          </p>
        </div>

        {/* System Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select system architecture to inspect"
          className="flex flex-wrap gap-2 mb-6"
        >
          {WORKBENCH_SYSTEMS.map((sys) => {
            const isSelected = sys.id === currentSystem.id;
            return (
              <button
                key={sys.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSystemSelect(sys.id)}
                className={`px-4 py-2.5 font-mono text-xs sm:text-sm border transition-colors text-left ${
                  isSelected
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-elevated text-ink-secondary border-rule hover:border-ink hover:text-ink'
                }`}
              >
                <span className="font-semibold">{sys.title}</span>
                <span className="ml-2 opacity-75 text-[11px] uppercase">[{sys.status}]</span>
              </button>
            );
          })}
        </div>

        {/* Main Workbench Frame */}
        <div className="border border-rule bg-elevated">
          {/* System Summary Bar */}
          <div className="p-5 sm:p-6 border-b border-rule flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-paper/70">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-ink-muted uppercase mb-1">
                <Layers size={14} aria-hidden="true" />
                <span>System Overview</span>
              </div>
              <p className="text-sm sm:text-base text-ink-secondary">{currentSystem.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {currentSystem.liveProbeEnabled && (
                <button
                  type="button"
                  onClick={runLiveProbe}
                  disabled={probeState.loading}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-cobalt text-cobalt bg-elevated hover:bg-cobalt hover:text-paper transition-colors font-mono text-xs font-medium disabled:opacity-60"
                >
                  {probeState.loading ? (
                    <RefreshCw size={14} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <Activity size={14} aria-hidden="true" />
                  )}
                  <span>{probeState.loading ? 'Probing /health...' : 'Ping Live Backend'}</span>
                </button>
              )}
              <a
                href={currentSystem.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-rule text-ink hover:border-ink transition-colors font-mono text-xs"
              >
                <span>Source Repo</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Live Telemetry Readout (only shown when probed) */}
          {currentSystem.liveProbeEnabled && (probeState.result || probeState.error || !isApiConfigured) && (
            <div className="px-5 sm:px-6 py-3 border-b border-rule bg-surface/70 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
              {probeState.result ? (
                <div className="flex flex-wrap items-center gap-4 text-olive">
                  <span className="font-semibold">HTTP 200 OK</span>
                  <span>Latency: {probeState.result.latencyMs}ms</span>
                  <span>DB State: {probeState.result.database}</span>
                </div>
              ) : probeState.error ? (
                <div className="text-vermilion">
                  Backend Probe: {probeState.error}
                </div>
              ) : (
                <div className="text-ink-muted">
                  VITE_API_BASE_URL is not set in this environment; live backend probing is inactive.
                </div>
              )}
            </div>
          )}

          {/* Pipeline Nodes Stepper */}
          <div className="p-5 sm:p-6 border-b border-rule">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-3">
              Execution Pipeline (click or use arrow keys to inspect)
            </p>
            <div
              role="tablist"
              aria-label="Execution pipeline stages"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
            >
              {currentSystem.nodes.map((node, index) => {
                const isActive = index === safeNodeIndex;
                return (
                  <button
                    key={node.step}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveNodeIndex(index)}
                    onKeyDown={(e) => handleNodeKeyDown(e, index)}
                    className={`p-4 border text-left transition-colors relative flex flex-col justify-between ${
                      isActive
                        ? 'border-vermilion bg-paper'
                        : 'border-rule bg-elevated hover:border-ink-muted'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isActive ? 'text-vermilion' : 'text-ink-muted'
                        }`}
                      >
                        STAGE {node.step}
                      </span>
                      {index < currentSystem.nodes.length - 1 && (
                        <ArrowRight
                          size={14}
                          className="hidden lg:block text-ink-muted"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div>
                      <div className="font-display font-semibold text-sm text-ink">
                        {node.layer}
                      </div>
                      <div className="font-mono text-xs text-ink-secondary mt-1">
                        {node.module}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Node Inspector */}
          <div role="tabpanel" className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-cobalt">
                Stage {activeNode.step} // {activeNode.layer}
              </div>
              <h3 className="text-xl font-display font-bold text-ink">{activeNode.module}</h3>
              <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
                {activeNode.detail}
              </p>
              <div className="pt-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2">
                  Verified Artifacts &amp; Modules
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeNode.artifacts.map((artifact) => (
                    <code
                      key={artifact}
                      className="px-2.5 py-1 bg-surface border border-rule font-mono text-xs text-ink"
                    >
                      {artifact}
                    </code>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-rule pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-center">
              <div className="font-mono text-[11px] uppercase tracking-wider text-vermilion mb-2">
                Engineering Trade-Off
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">{activeNode.tradeoff}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemsWorkbench;
