import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Pause, Play, RotateCcw, ScanLine, StepForward } from 'lucide-react';
import { WORKBENCH_SYSTEMS } from '../data/portfolioData';

const MotionDiv = motion.div;

const ProjectXRay = ({ project, onExit }) => {
  const layers = useMemo(() => {
    const system = WORKBENCH_SYSTEMS.find((s) => s.id === project.workbenchId);
    return system
      ? system.nodes
      : [
          {
            step: '01',
            layer: 'Client Interface',
            module: project.tech.join(' · '),
            detail: project.architecture,
            artifacts: ['Source verification pending'],
            tradeoff: project.decisions,
          },
        ];
  }, [project]);

  const [selectedStep, setSelectedStep] = useState(layers[0].step);
  const [simulating, setSimulating] = useState(false);

  const activeIdx = Math.max(
    0,
    layers.findIndex((l) => l.step === selectedStep)
  );
  const activeLayer = layers[activeIdx] || layers[0];

  useEffect(() => {
    if (!simulating) return;
    const timer = setInterval(() => {
      setSelectedStep((prev) => {
        const idx = layers.findIndex((l) => l.step === prev);
        return layers[(idx + 1) % layers.length].step;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [simulating, layers]);

  return (
    <div className="border border-cool/40 bg-obsidian p-6 sm:p-8 space-y-8">
      {/* X-Ray Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cool uppercase">
            <ScanLine size={14} aria-hidden="true" />
            <span>Project X-Ray // Architectural Dissection</span>
          </div>
          <p className="text-xs text-text-muted">
            Illustrative request trace across verified repository layers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => setSimulating((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-primary hover:border-cool"
          >
            {simulating ? <Pause size={12} /> : <Play size={12} />}
            <span>{simulating ? 'Pause Trace' : 'Trace Request'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSimulating(false);
              setSelectedStep(layers[(activeIdx + 1) % layers.length].step);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-secondary hover:text-text-primary"
          >
            <StepForward size={12} />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSimulating(false);
              setSelectedStep(layers[0].step);
            }}
            aria-label="Reset X-Ray"
            className="p-1.5 border border-hairline bg-void text-text-secondary hover:text-text-primary"
          >
            <RotateCcw size={12} />
          </button>
          <button
            type="button"
            onClick={onExit}
            className="px-3.5 py-1.5 bg-text-primary text-void hover:bg-warm hover:text-text-primary font-semibold transition-colors"
          >
            Exit X-Ray
          </button>
        </div>
      </div>

      {/* Exploded 3D Perspective Layer Stack + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-3 perspective-1200">
          {layers.map((layer, idx) => {
            const isSelected = layer.step === activeLayer.step;
            return (
              <MotionDiv
                key={layer.step}
                initial={{ opacity: 0, y: 16, rotateX: 8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: isSelected ? 0 : 4,
                  x: isSelected ? 10 : 0,
                }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSimulating(false);
                    setSelectedStep(layer.step);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                      e.preventDefault();
                      setSimulating(false);
                      setSelectedStep(layers[(idx + 1) % layers.length].step);
                    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setSimulating(false);
                      setSelectedStep(layers[(idx - 1 + layers.length) % layers.length].step);
                    }
                  }}
                  className={`w-full p-4 border text-left transition-colors relative ${
                    isSelected
                      ? 'bg-panel border-cool'
                      : 'bg-void/90 border-hairline hover:border-hairline-strong'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                    <span className={isSelected ? 'text-cool' : 'text-text-muted'}>
                      LAYER {layer.step} // {layer.layer}
                    </span>
                    <Layers
                      size={13}
                      className={isSelected ? 'text-cool' : 'text-text-muted'}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-display font-bold text-sm text-text-primary">
                    {layer.module}
                  </div>
                </button>
                {idx < layers.length - 1 && (
                  <div className="flex justify-center py-0.5" aria-hidden="true">
                    <div
                      className={`w-px h-3 ${
                        isSelected ? 'bg-cool' : 'bg-hairline-strong'
                      }`}
                    />
                  </div>
                )}
              </MotionDiv>
            );
          })}
        </div>

        {/* Layer Inspector */}
        <div className="lg:col-span-6 border border-hairline bg-void p-6 space-y-5">
          <div className="font-mono text-xs text-cool uppercase">
            Layer {activeLayer.step} · {activeLayer.layer}
          </div>
          <h3 className="text-2xl font-display font-bold text-text-primary">
            {activeLayer.module}
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">{activeLayer.detail}</p>

          <div>
            <div className="font-mono text-[10px] uppercase text-text-muted mb-2">
              Verified Source Artifacts
            </div>
            <div className="flex flex-wrap gap-2">
              {activeLayer.artifacts.map((art) => (
                <code
                  key={art}
                  className="px-2.5 py-1 bg-obsidian border border-hairline font-mono text-xs text-cool"
                >
                  {art}
                </code>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-hairline">
            <div className="font-mono text-[10px] uppercase text-warm mb-1">
              Implementation Decision
            </div>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              {activeLayer.tradeoff}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectXRay;
