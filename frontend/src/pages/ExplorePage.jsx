import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { ArrowUpRight, Compass } from 'lucide-react';
import { useRouteMeta } from '../lib/useRouteMeta';

const UNIVERSE_NODES = [
  {
    id: 'agrolink',
    title: 'AgroLink AI',
    kind: 'Project',
    route: '/projects/agrolink-ai',
    color: '#22c55e',
    pos: [-2.4, 1.1, 0.4],
    desc: 'Multi-tier farmer-to-consumer platform (React, TS, Express, Supabase, Firebase, Flask).',
  },
  {
    id: 'floodguard',
    title: 'FloodGuard AI',
    kind: 'Project',
    route: '/projects/floodguard-ai',
    color: '#38bdf8',
    pos: [2.2, 1.3, -0.5],
    desc: '20-factor ML flood prediction system (FastAPI, Scikit-learn, XGBoost, Leaflet).',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    kind: 'Verification Pending',
    route: '/projects/taskflow-ai',
    color: '#a78bfa',
    pos: [-2.1, -1.2, -0.6],
    desc: 'Cloud-synced task manager listed on résumé (public repository pending).',
  },
  {
    id: 'workbench',
    title: 'Systems Workbench',
    kind: 'Architecture',
    route: '/workbench',
    color: '#e86a42',
    pos: [0.0, 0.0, 0.8],
    desc: 'Interactive node-graph explorer with zoom, pan, and request simulation.',
  },
  {
    id: 'lab',
    title: 'Innovation Lab',
    kind: 'Experiments',
    route: '/lab',
    color: '#2dd4bf',
    pos: [2.4, -1.0, 0.3],
    desc: 'Local password entropy analyser and flood risk threshold research.',
  },
  {
    id: 'playground',
    title: 'Creative Playground',
    kind: 'Demos',
    route: '/playground',
    color: '#f4f2ed',
    pos: [0.2, 1.9, -0.8],
    desc: 'Procedural 3D geometry studio, sorting visualizer, and motion canvas.',
  },
  {
    id: 'about',
    title: 'About & Passport',
    kind: 'Profile',
    route: '/about',
    color: '#c8c6c0',
    pos: [-0.2, -1.8, 0.2],
    desc: 'B.Tech IT at Amity University Gwalior (2024–2028) & Arunya NGO.',
  },
];

const EDGES = [
  ['workbench', 'agrolink'],
  ['workbench', 'floodguard'],
  ['workbench', 'taskflow'],
  ['workbench', 'lab'],
  ['workbench', 'playground'],
  ['workbench', 'about'],
  ['floodguard', 'lab'],
];

const ExplorePage = () => {
  useRouteMeta(
    'Explore Spatial Universe',
    'Interactive 3D spatial map connecting Ansul.exe projects, experiments, architecture, and profile.'
  );

  const canvasWrapRef = useRef(null);
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState('workbench');
  const selectedIdRef = useRef(selectedId);

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  const selectedNode = UNIVERSE_NODES.find((n) => n.id === selectedId) || UNIVERSE_NODES[0];

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 7.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const light = new THREE.PointLight(0xf4f2ed, 20, 25);
    light.position.set(2, 3, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const meshes = [];
    const nodeMap = {};

    UNIVERSE_NODES.forEach((node) => {
      const geo = new THREE.OctahedronGeometry(node.id === 'workbench' ? 0.34 : 0.24, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: node.color,
        metalness: 0.6,
        roughness: 0.28,
        flatShading: true,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...node.pos);
      mesh.userData = { id: node.id };
      rootGroup.add(mesh);
      meshes.push({ mesh, geo, mat, id: node.id });
      nodeMap[node.id] = mesh;
    });

    const lineGeos = [];
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xc8c6c0,
      transparent: true,
      opacity: 0.24,
    });

    EDGES.forEach(([a, b]) => {
      const ma = nodeMap[a];
      const mb = nodeMap[b];
      if (!ma || !mb) return;
      const g = new THREE.BufferGeometry().setFromPoints([ma.position, mb.position]);
      rootGroup.add(new THREE.Line(g, lineMat));
      lineGeos.push(g);
    });

    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();
    const camTarget = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      const r = container.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      camTarget.x = nx * 0.7;
      camTarget.y = ny * 0.45;
    };

    const onClick = (e) => {
      const r = container.getBoundingClientRect();
      pointerVec.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointerVec.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObjects(meshes.map((m) => m.mesh));
      if (hits.length > 0 && hits[0].object.userData?.id) {
        setSelectedId(hits[0].object.userData.id);
      }
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let frameId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!document.hidden) {
        const t = clock.getElapsedTime();
        camera.position.x += (camTarget.x - camera.position.x) * 0.05;
        camera.position.y += (camTarget.y - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        rootGroup.rotation.y = Math.sin(t * 0.18) * 0.18;

        meshes.forEach((m, idx) => {
          const isSel = m.id === selectedIdRef.current;
          const targetScale = isSel ? 1.45 : 1.0;
          m.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
          m.mesh.rotation.y = t * 0.5 + idx;
        });

        renderer.render(scene, camera);
      }
      if (!reduced) frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      meshes.forEach((m) => {
        m.geo.dispose();
        m.mat.dispose();
      });
      lineGeos.forEach((g) => g.dispose());
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-void pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cool font-medium">
              <Compass size={14} />
              <span>Explore Mode</span>
            </p>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-text-primary">
              Spatial Ecosystem Map.
            </h1>
          </div>
          <p className="text-xs font-mono text-text-muted">
            Click any 3D node or select from the directory below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 3D Spatial Viewport */}
          <div
            ref={canvasWrapRef}
            className="lg:col-span-8 h-[420px] sm:h-[520px] border border-hairline-strong bg-obsidian cursor-pointer relative overflow-hidden"
          />

          {/* Accessible Directory & Selected Node Inspector */}
          <div className="lg:col-span-4 border border-hairline bg-obsidian p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="font-mono text-xs uppercase" style={{ color: selectedNode.color }}>
                {selectedNode.kind}
              </div>
              <h2 className="text-2xl font-display font-bold text-text-primary">
                {selectedNode.title}
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed">{selectedNode.desc}</p>

              <button
                type="button"
                onClick={() => navigate(selectedNode.route)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-text-primary text-void hover:bg-cool text-xs font-semibold transition-colors"
              >
                <span>Open {selectedNode.title}</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="border-t border-hairline pt-4 space-y-2">
              <div className="font-mono text-[10px] uppercase text-text-muted">
                Keyboard &amp; Direct Directory
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {UNIVERSE_NODES.map((node) => (
                  <div key={node.id} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      className={`text-left text-xs py-1 px-2 flex-1 transition-colors ${
                        node.id === selectedId
                          ? 'bg-panel text-text-primary font-medium'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      <span
                        className="inline-block w-2 h-2 rounded-full mr-2"
                        style={{ backgroundColor: node.color }}
                      />
                      {node.title}
                    </button>
                    <Link
                      to={node.route}
                      className="text-[11px] font-mono text-text-muted hover:text-cool px-1"
                    >
                      Go
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
