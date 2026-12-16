import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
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
import {
  Activity,
  ExternalLink,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  StepForward,
} from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';
import { checkHealth, isApiConfigured } from '../lib/api';
import { useRouteMeta } from '../lib/useRouteMeta';

const ArchNode = ({ data }) => {
  const { step, layer, module, accent, isSelected, isNeighbor } = data;
  return (
    <div
      className="px-4 py-3 min-w-[185px] max-w-[220px] bg-panel border text-left transition-all"
      style={{
        borderColor: isSelected
          ? accent
          : isNeighbor
          ? 'rgba(244,242,237,0.45)'
          : 'rgba(244,242,237,0.14)',
        boxShadow: isSelected ? `0 0 24px ${accent}38` : '0 8px 24px rgba(0,0,0,0.45)',
      }}
    >
      <Handle type="target" position={Position.Left} className="!bg-silver !w-2 !h-2" />
      <div className="font-mono text-[10px] mb-1" style={{ color: isSelected ? accent : '#84827c' }}>
        NODE {step}
      </div>
      <div className="font-display font-bold text-xs text-text-primary leading-snug">{layer}</div>
      <div className="font-mono text-[11px] text-text-secondary mt-0.5 truncate">{module}</div>
      <Handle type="source" position={Position.Right} className="!bg-silver !w-2 !h-2" />
    </div>
  );
};

const NODE_TYPES = { archNode: ArchNode };

const WorkbenchInner = () => {
  useRouteMeta(
    'Systems Workbench',
    'Fullscreen interactive architecture explorer with zoom, pan, draggable nodes, and request simulation.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('project') || WORKBENCH_SYSTEMS[0].id;
  const [selectedSystemId, setSelectedSystemId] = useState(
    WORKBENCH_SYSTEMS.some((s) => s.id === initialId) ? initialId : WORKBENCH_SYSTEMS[0].id
  );
  const [activeStep, setActiveStep] = useState('01');
  const [simulating, setSimulating] = useState(false);
  const [probeState, setProbeState] = useState({ loading: false, result: null, error: null });
  const { fitView } = useReactFlow();

  const currentSystem =
    WORKBENCH_SYSTEMS.find((s) => s.id === selectedSystemId) || WORKBENCH_SYSTEMS[0];

  const activeIndex = Math.max(
    0,
    currentSystem.nodes.findIndex((n) => n.step === activeStep)
  );
  const activeNode = currentSystem.nodes[activeIndex] || currentSystem.nodes[0];

  useEffect(() => {
    if (!simulating) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        const idx = currentSystem.nodes.findIndex((n) => n.step === prev);
        return currentSystem.nodes[(idx + 1) % currentSystem.nodes.length].step;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [simulating, currentSystem]);

  const handleSystemChange = (id) => {
    setSimulating(false);
    setSelectedSystemId(id);
    setSearchParams({ project: id });
    setActiveStep('01');
    setTimeout(() => fitView({ padding: 0.22, duration: 350 }), 60);
  };

  const handleReset = useCallback(() => {
    setSimulating(false);
    setActiveStep('01');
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
        const connected = e.from === activeNode.step || e.to === activeNode.step;
        return {
          id: `${e.from}-${e.to}`,
          source: e.from,
          target: e.to,
          label: e.label,
          animated: connected,
          style: {
            stroke: connected ? currentSystem.accent : 'rgba(244,242,237,0.2)',
            strokeWidth: connected ? 2.2 : 1.2,
          },
          labelStyle: { fill: connected ? '#f4f2ed' : '#84827c', fontSize: 10 },
          labelBgStyle: { fill: '#0b0b0d', fillOpacity: 0.9 },
        };
      }),
    [currentSystem, activeNode.step]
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
        error: err.message || 'Backend unreachable.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-void pt-16 flex flex-col">
      {/* Top Toolbar */}
      <div className="border-b border-hairline bg-obsidian px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {WORKBENCH_SYSTEMS.map((sys) => {
            const active = sys.id === currentSystem.id;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => handleSystemChange(sys.id)}
                className={`px-3 py-1.5 text-xs font-mono border transition-colors ${
                  active
                    ? 'bg-void text-text-primary border-hairline-strong'
                    : 'bg-panel/40 text-text-muted border-hairline hover:text-text-primary'
                }`}
                style={active ? { borderColor: sys.accent } : undefined}
              >
                {sys.title}
              </button>
            );
          })}
          <span className="hidden xl:inline-block font-mono text-[11px] text-text-muted ml-2">
            Illustrative simulation · Drag nodes, zoom &amp; pan
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={() => setSimulating((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-primary hover:border-cool"
          >
            {simulating ? <Pause size={12} /> : <Play size={12} />}
            <span>{simulating ? 'Pause' : 'Simulate'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSimulating(false);
              setActiveStep(currentSystem.nodes[(activeIndex + 1) % currentSystem.nodes.length].step);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-secondary hover:text-text-primary"
          >
            <StepForward size={12} />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-secondary hover:text-text-primary"
          >
            <RotateCcw size={12} />
            <span>Fit / Reset</span>
          </button>
          {currentSystem.liveProbeEnabled && (
            <button
              type="button"
              onClick={runLiveProbe}
              disabled={probeState.loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-warm/50 text-warm hover:bg-warm hover:text-void"
            >
              {probeState.loading ? <RefreshCw size={12} className="animate-spin" /> : <Activity size={12} />}
              <span>{probeState.loading ? 'Probing...' : 'Live /health'}</span>
            </button>
          )}
        </div>
      </div>

      {currentSystem.liveProbeEnabled && (probeState.result || probeState.error || !isApiConfigured) && (
        <div className="px-6 py-2 border-b border-hairline bg-panel font-mono text-xs">
          {probeState.result ? (
            <span className="text-cool">
              Live Production Probe: HTTP 200 OK · {probeState.result.latencyMs}ms · DB:{' '}
              {probeState.result.database}
            </span>
          ) : probeState.error ? (
            <span className="text-warm">Probe Error: {probeState.error}</span>
          ) : (
            <span className="text-text-muted">VITE_API_BASE_URL not configured in this environment.</span>
          )}
        </div>
      )}

      {/* Fullscreen Split: Graph Canvas + Contextual Inspector */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-[600px]">
        <div className="xl:col-span-8 h-[520px] xl:h-[calc(100vh-130px)] border-b xl:border-b-0 xl:border-r border-hairline">
          <ReactFlow
            nodes={rfNodes}
            edges={rfEdges}
            nodeTypes={NODE_TYPES}
            onNodeClick={(_, node) => {
              setSimulating(false);
              setActiveStep(node.id);
            }}
            fitView
            fitViewOptions={{ padding: 0.22 }}
            minZoom={0.4}
            maxZoom={2}
            proOptions={{ hideAttribution: true }}
            colorMode="dark"
          >
            <Background color="rgba(244,242,237,0.06)" gap={28} />
            <Controls showInteractive={false} />
            <MiniMap
              nodeColor={(n) => (n.data?.isSelected ? currentSystem.accent : '#2a3342')}
              maskColor="rgba(11,11,13,0.75)"
              style={{ backgroundColor: '#131317', border: '1px solid rgba(244,242,237,0.12)' }}
            />
          </ReactFlow>
        </div>

        <aside className="xl:col-span-4 p-6 bg-obsidian flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="font-mono text-xs" style={{ color: currentSystem.accent }}>
              NODE {activeNode.step} // {activeNode.layer}
            </div>
            <h1 className="text-2xl font-display font-bold text-text-primary">
              {activeNode.module}
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed">{activeNode.detail}</p>

            <div>
              <div className="font-mono text-[10px] uppercase text-text-muted mb-2">
                Source References
              </div>
              <div className="flex flex-wrap gap-2">
                {activeNode.artifacts.map((art) => (
                  <code
                    key={art}
                    className="px-2.5 py-1 bg-void border border-hairline font-mono text-xs text-cool"
                  >
                    {art}
                  </code>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-hairline">
              <div className="font-mono text-[10px] uppercase text-warm mb-1">
                Architectural Decision
              </div>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {activeNode.tradeoff}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-hairline flex flex-wrap justify-between gap-3 text-xs font-mono">
            <a
              href={currentSystem.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
            >
              <span>Repository</span>
              <ExternalLink size={12} />
            </a>
            <Link to="/projects" className="text-cool hover:underline">
              Browse Case Studies →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};

const WorkbenchPage = () => (
  <ReactFlowProvider>
    <WorkbenchInner />
  </ReactFlowProvider>
);

export default WorkbenchPage;
