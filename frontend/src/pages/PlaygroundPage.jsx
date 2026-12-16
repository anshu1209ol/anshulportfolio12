import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Compass, Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import { useRouteMeta } from '../lib/useRouteMeta';

const ProcessSculpture = lazy(() => import('../components/ProcessSculpture'));

function generateArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 15);
}

function buildSortSteps(initialArr, algorithm) {
  const arr = [...initialArr];
  const steps = [{ array: [...arr], active: [], comparisons: 0, swaps: 0 }];
  let comparisons = 0;
  let swaps = 0;

  if (algorithm === 'bubble') {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comparisons++;
        steps.push({ array: [...arr], active: [j, j + 1], comparisons, swaps });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swaps++;
          steps.push({ array: [...arr], active: [j, j + 1], comparisons, swaps });
        }
      }
    }
  } else if (algorithm === 'selection') {
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        comparisons++;
        steps.push({ array: [...arr], active: [minIdx, j], comparisons, swaps });
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        swaps++;
        steps.push({ array: [...arr], active: [i, minIdx], comparisons, swaps });
      }
    }
  } else {
    // Insertion sort
    for (let i = 1; i < arr.length; i++) {
      let j = i;
      while (j > 0) {
        comparisons++;
        steps.push({ array: [...arr], active: [j - 1, j], comparisons, swaps });
        if (arr[j - 1] > arr[j]) {
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          swaps++;
          steps.push({ array: [...arr], active: [j - 1, j], comparisons, swaps });
          j--;
        } else {
          break;
        }
      }
    }
  }

  steps.push({ array: [...arr], active: [], comparisons, swaps });
  return steps;
}

const MotionCanvasDemo = () => {
  const canvasRef = useRef(null);
  const [frequency, setFrequency] = useState(0.04);
  const [amplitude, setAmplitude] = useState(24);
  const paramsRef = useRef({ frequency, amplitude });

  useEffect(() => {
    paramsRef.current = { frequency, amplitude };
  }, [frequency, amplitude]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pointer = { x: -999, y: -999 };

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => {
      pointer = { x: -999, y: -999 };
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    let visible = true;
    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    obs.observe(canvas);

    let t = 0;
    let frameId = null;

    const draw = () => {
      if (visible && !document.hidden) {
        t += 0.03;
        const { frequency: freq, amplitude: amp } = paramsRef.current;
        const w = canvas.width;
        const h = canvas.height;

        ctx.fillStyle = '#0b0b0d';
        ctx.fillRect(0, 0, w, h);

        const cols = 28;
        const rows = 14;
        const dx = w / (cols + 1);
        const dy = h / (rows + 1);

        for (let r = 1; r <= rows; r++) {
          for (let c = 1; c <= cols; c++) {
            const bx = c * dx;
            const by = r * dy;
            const dist = Math.hypot(bx - pointer.x, by - pointer.y);
            const pull = dist < 130 ? (1 - dist / 130) * 26 : 0;
            const wave = Math.sin(bx * freq + t) * Math.cos(by * freq - t) * amp;

            ctx.fillStyle = dist < 130 ? '#e86a42' : '#2dd4bf';
            ctx.beginPath();
            ctx.arc(bx, by + wave - pull, dist < 130 ? 3 : 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      if (!reduced) frameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-6 text-xs font-mono">
        <label className="flex items-center gap-3">
          <span className="text-text-secondary">Frequency</span>
          <input
            type="range"
            min="0.01"
            max="0.09"
            step="0.005"
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="accent-cool"
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="text-text-secondary">Amplitude</span>
          <input
            type="range"
            min="6"
            max="42"
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="accent-warm"
          />
        </label>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full h-[320px] border border-hairline bg-void block cursor-crosshair"
      />
    </div>
  );
};

const PlaygroundPage = () => {
  useRouteMeta(
    'Creative Playground',
    'Procedural 3D geometry studio, interactive sorting algorithm visualizer, and responsive motion canvas.'
  );

  // A. Geometry Studio
  const [geoComplexity, setGeoComplexity] = useState(7);
  const [geoSpeed, setGeoSpeed] = useState(1);
  const [geoWireframe, setGeoWireframe] = useState(false);
  const [geoLight, setGeoLight] = useState('dual');

  // B. Algorithm Visualizer
  const [algo, setAlgo] = useState('bubble');
  const [sortSpeedMs, setSortSpeedMs] = useState(70);
  const [steps, setSteps] = useState(() => buildSortSteps(generateArray(22), 'bubble'));
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      return;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => {
        const next = Math.min(prev + 1, steps.length - 1);
        if (next === steps.length - 1) setPlaying(false);
        return next;
      });
    }, sortSpeedMs);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, steps.length, sortSpeedMs]);

  const resetSort = (newAlgo = algo) => {
    setPlaying(false);
    setAlgo(newAlgo);
    setSteps(buildSortSteps(generateArray(22), newAlgo));
    setStepIdx(0);
  };

  const currentSort = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <div className="min-h-screen bg-void pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-warm font-medium">
            <Compass size={14} />
            <span>Creative Playground</span>
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-text-primary">
            Interactive Creative Coding.
          </h1>
        </div>

        {/* A. Procedural Geometry Studio */}
        <section className="border border-hairline-strong bg-obsidian p-6 sm:p-8 space-y-6">
          <h2 className="text-2xl font-display font-bold text-text-primary">
            A. Procedural Geometry Studio
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-4">
              <div>
                <div className="flex justify-between font-mono text-xs mb-1">
                  <span className="text-text-secondary">Complexity</span>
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
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setGeoWireframe((p) => !p)}
                  className={`px-3 py-1.5 font-mono text-xs border ${
                    geoWireframe ? 'bg-cool text-void border-cool' : 'bg-void text-text-secondary border-hairline'
                  }`}
                >
                  {geoWireframe ? 'Wireframe: ON' : 'Wireframe: OFF'}
                </button>
                {['dual', 'warm', 'cool'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setGeoLight(m)}
                    className={`px-3 py-1.5 font-mono text-xs border uppercase ${
                      geoLight === m ? 'bg-text-primary text-void border-text-primary' : 'bg-void text-text-secondary border-hairline'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-8 relative h-[320px] border border-hairline bg-void overflow-hidden">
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
        </section>

        {/* B. Interactive Algorithm Visualizer */}
        <section className="border border-hairline-strong bg-obsidian p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-display font-bold text-text-primary">
              B. Sorting Algorithm Visualizer
            </h2>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {['bubble', 'selection', 'insertion'].map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => resetSort(a)}
                  className={`px-3 py-1.5 border capitalize ${
                    algo === a ? 'bg-cool text-void border-cool font-semibold' : 'bg-void text-text-secondary border-hairline'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-text-primary text-void font-semibold"
              >
                {playing ? <Pause size={12} /> : <Play size={12} />}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((p) => Math.min(p + 1, steps.length - 1));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-primary"
              >
                <StepForward size={12} />
                <span>Step</span>
              </button>
              <button
                type="button"
                onClick={() => resetSort(algo)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-void text-text-secondary"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex items-center gap-4 text-text-secondary">
              <span>Comparisons: {currentSort.comparisons}</span>
              <span>Swaps: {currentSort.swaps}</span>
              <label className="inline-flex items-center gap-2">
                <span>Delay</span>
                <input
                  type="range"
                  min="20"
                  max="200"
                  value={sortSpeedMs}
                  onChange={(e) => setSortSpeedMs(Number(e.target.value))}
                  className="w-20 accent-warm"
                />
              </label>
            </div>
          </div>

          <div className="h-52 border border-hairline bg-void p-4 flex items-end gap-1.5">
            {currentSort.array.map((val, idx) => {
              const isHighlighted = currentSort.active.includes(idx);
              return (
                <div
                  key={idx}
                  className="flex-1 transition-all duration-75"
                  style={{
                    height: `${val}%`,
                    backgroundColor: isHighlighted ? '#e86a42' : '#2dd4bf',
                    opacity: isHighlighted ? 1 : 0.65,
                  }}
                />
              );
            })}
          </div>
        </section>

        {/* C. Creative Motion Canvas */}
        <section className="border border-hairline-strong bg-obsidian p-6 sm:p-8 space-y-6">
          <h2 className="text-2xl font-display font-bold text-text-primary">
            C. Creative Motion Canvas
          </h2>
          <p className="text-sm text-text-secondary">
            Move your pointer across the field to perturb the wave lattice.
          </p>
          <MotionCanvasDemo />
        </section>
      </div>
    </div>
  );
};

export default PlaygroundPage;
