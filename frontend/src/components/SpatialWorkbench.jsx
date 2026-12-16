import React, { useMemo, useState, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Activity, ExternalLink, Layers, Play, Pause, RefreshCw, RotateCcw } from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';
import { checkHealth, isApiConfigured } from '../lib/api';

const ArchitectureNode = ({ data }) => {
  const { step, layer, module, accent, isSelected, isNeighbor } = data;
  return (
    <div
      className="px-4 py-3 min-w-[190px] max-w-[220px] bg-panel border text-left transition-all"
      style={{
        borderColor: isSelected
          ? accent
          : isNeighbor
          ? 'rgba(255,255,255,0.45)'
          : 'rgba(255,255,255,0.14)',
        boxShadow: isSelected ? `0 0 26px ${accent}38` : '0 8px 24px rgba(0,0,0,0.45)',
      }}
    >
      <Handle type="target" position={Position.Left} className="!bg-text-muted !w-2 !h-2" />
      <div className="flex items-center justify-between font-mono text-[10px] mb-1">
        <span style={{ color: isSelected ? accent : '#697586' }}>NODE {step}</span>
        {isSelected && (
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
        )}
      </div>
      <div className="font-display font-bold text-xs text-text-primary leading-snug">{layer}</div>
      <div className="font-mono text-[11px] text-text-secondary mt-0.5 truncate">{module}</div>
      <Handle type="source" position={Position.Right} className="!bg-text-muted !w-2 !h-2" />
    </div>
  );
};

const NODE_TYPES = { archNode: ArchitectureNode };

const WorkbenchInner = ({ selectedSystemId, onSelectSystem }) => {
  const { fitView } = useReactFlow();
  const [activeNodeStep, setActiveNodeStep] = useState('01');
  const [animateFlow, setAnimateFlow] = useState(true);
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
    setTimeout(() => fitView({ padding: 0.22, duration: 350 }), 60);
  };

  const handleResetView = useCallback(() => {
    setActiveNodeStep('01');
    fitView({ padding: 0.22, duration: 350 });
  }, [fitView]);

  const neighborSteps = useMemo(() => {
    const set = new Set();
    currentSystem.edges.forEach((e) => {
      if (e.from === activeNode.step) set.add(e.to);
      if (e.to === activeNode.step) set.add(e.from);
    });
    return set;
  }, [currentSystem, activeNode.step]);

  const rfNodes = useMemo(
    () =>
      currentSystem.nodes.map((n) => ({
        id: n.step,
        type: 'archNode',
        position: { x: n.x * 8.2, y: n.y * 4.2 },
        data: {
          step: n.step,
          layer: n.layer,
          module: n.module,
          accent: currentSystem.accent,
          isSelected: n.step === activeNode.step,
          isNeighbor: neighborSteps.has(n.step),
        },
      })),
    [currentSystem, activeNode.step, neighborSteps]
  );

  const rfEdges = useMemo(
    () =>
      currentSystem.edges.map((e) => {
        const isConnected = e.from === activeNode.step || e.to === activeNode.step;
        return {
          id: `${e.from}-${e.to}`,
          source: e.from,
          target: e.to,
          label: e.label,
          animated: animateFlow && isConnected,
          style: {
            stroke: isConnected ? currentSystem.accent : 'rgba(255,255,255,0.2)',
            strokeWidth: isConnected ? 2.2 : 1.2,
          },
          labelStyle: {
            fill: isConnected ? '#f4f6f8' : '#697586',
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 10,
          },
          labelBgStyle: {
            fill: '#07090d',
            fillOpacity: 0.85,
          },
        };
      }),
    [currentSystem, activeNode.step, animateFlow]
  );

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
    <section
      id="workbench"
      className="relative border-b border-hairline bg-obsidian py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-cyan mb-2">
              03 // Interactive Systems Workbench
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Zoom, pan, and trace dependencies.
            </h2>
          </div>
          <div className="font-mono text-[11px] px-3 py-1.5 border border-hairline bg-panel text-text-secondary">
            ARCHITECTURAL DEMONSTRATION — REPRESENTATIVE DATA FLOW
          </div>
        </div>

        {/* System Switcher & Graph Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div role="tablist" aria-label="Select system architecture" className="flex flex-wrap gap-2">
            {WORKBENCH_SYSTEMS.map((sys) => {
              const isSelected = sys.id === currentSystem.id;
              return (
                <button
                  key={sys.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSystemChange(sys.id)}
                  className={`px-3.5 py-2 border font-mono text-xs transition-all ${
                    isSelected
                      ? 'bg-panel text-text-primary border-hairline-strong'
                      : 'bg-void text-text-secondary border-hairline hover:border-hairline-strong'
                  }`}
                  style={isSelected ? { borderColor: sys.accent } : undefined}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full mr-2"
                    style={{ backgroundColor: sys.accent }}
                    aria-hidden="true"
                  />
                  <span>{sys.title}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAnimateFlow((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-hairline bg-panel text-text-secondary hover:text-text-primary font-mono text-xs"
            >
              {animateFlow ? <Pause size={13} /> : <Play size={13} />}
              <span>{animateFlow ? 'Pause Flow' : 'Animate Flow'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-hairline bg-panel text-text-secondary hover:text-text-primary font-mono text-xs"
            >
              <RotateCcw size={13} />
              <span>Reset View</span>
            </button>
          </div>
        </div>

        {/* Main Workbench Frame */}
        <div className="border border-hairline-strong bg-void">
          {/* Summary + Live Probe Bar */}
          <div className="p-4 sm:p-5 border-b border-hairline flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-panel/50">
            <div className="flex items-start gap-2.5 text-sm text-text-secondary">
              <Layers size={16} className="text-signal-cyan mt-0.5 shrink-0" aria-hidden="true" />
              <span>{currentSystem.summary}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {currentSystem.liveProbeEnabled && (
                <button
                  type="button"
                  onClick={runLiveProbe}
                  disabled={probeState.loading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-signal-amber/50 bg-signal-amber/10 text-signal-amber hover:bg-signal-amber hover:text-void font-mono text-xs transition-colors"
                >
                  {probeState.loading ? (
                    <RefreshCw size={13} className="animate-spin" />
                  ) : (
                    <Activity size={13} />
                  )}
                  <span>{probeState.loading ? 'Probing...' : 'Ping Live /health'}</span>
                </button>
              )}
              <a
                href={currentSystem.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-obsidian text-text-primary hover:border-signal-cyan font-mono text-xs"
              >
                <span>Repository</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {currentSystem.liveProbeEnabled && (probeState.result || probeState.error || !isApiConfigured) && (
            <div className="px-5 py-2 border-b border-hairline bg-obsidian font-mono text-xs">
              {probeState.result ? (
                <span className="text-signal-emerald">
                  Live Telemetry: HTTP 200 OK · Latency {probeState.result.latencyMs}ms · DB State:{' '}
                  {probeState.result.database}
                </span>
              ) : probeState.error ? (
                <span className="text-signal-rose">Live Probe Error: {probeState.error}</span>
              ) : (
                <span className="text-text-muted">
                  VITE_API_BASE_URL is not configured; live backend probe is inactive.
                </span>
              )}
            </div>
          )}

          {/* Graph + Inspector */}
          <div className="grid grid-cols-1 xl:grid-cols-12">
            <div className="xl:col-span-8 h-[460px] sm:h-[520px] border-b xl:border-b-0 xl:border-r border-hairline relative">
              <ReactFlow
                nodes={rfNodes}
                edges={rfEdges}
                nodeTypes={NODE_TYPES}
                onNodeClick={(_, node) => setActiveNodeStep(node.id)}
                fitView
                fitViewOptions={{ padding: 0.22 }}
                minZoom={0.45}
                maxZoom={1.8}
                proOptions={{ hideAttribution: true }}
                colorMode="dark"
              >
                <Background color="rgba(255,255,255,0.06)" gap={28} />
                <Controls showInteractive={false} />
                <MiniMap
                  nodeColor={(n) => (n.data?.isSelected ? currentSystem.accent : '#2a3342')}
                  maskColor="rgba(7,9,13,0.75)"
                  style={{ backgroundColor: '#0d1118', border: '1px solid rgba(255,255,255,0.12)' }}
                />
              </ReactFlow>
            </div>

            {/* Inspector */}
            <div className="xl:col-span-4 p-6 bg-panel/40 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="font-mono text-xs" style={{ color: currentSystem.accent }}>
                  NODE {activeNode.step} // {activeNode.layer}
                </div>
                <h3 className="text-2xl font-display font-bold text-text-primary">
                  {activeNode.module}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">{activeNode.detail}</p>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted mb-2">
                    Verified Artifacts
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.artifacts.map((art) => (
                      <code
                        key={art}
                        className="px-2.5 py-1 bg-void border border-hairline font-mono text-xs text-signal-cyan"
                      >
                        {art}
                      </code>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted mb-2">
                    Quick Node Selector (Keyboard / Touch)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {currentSystem.nodes.map((n) => (
                      <button
                        key={n.step}
                        type="button"
                        onClick={() => setActiveNodeStep(n.step)}
                        className={`px-2.5 py-1 font-mono text-[11px] border ${
                          n.step === activeNode.step
                            ? 'bg-text-primary text-void border-text-primary font-semibold'
                            : 'bg-void text-text-secondary border-hairline hover:border-hairline-strong'
                        }`}
                      >
                        {n.step}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline">
                <div className="font-mono text-[10px] uppercase tracking-wider text-signal-amber mb-1.5">
                  Engineering Trade-Off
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

const SpatialWorkbench = (props) => (
  <ReactFlowProvider>
    <WorkbenchInner {...props} />
  </ReactFlowProvider>
);

export default SpatialWorkbench;
