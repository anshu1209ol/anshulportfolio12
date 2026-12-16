import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Procedural 3D folded-surface sculpture representing "A Process in Motion":
 * - 0.0-0.5s: single point of light + expanding vector lines
 * - 0.5-1.5s: interlocking folded metallic facets assemble with sweeping specular light
 * - 1.5-2.5s: sculpture recedes into the homepage ambient motif
 */
const hasWebGLSupport = () => {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
};

const ProcessSculpture = ({ phase = 'resting' }) => {
  const containerRef = useRef(null);
  const phaseRef = useRef(phase);
  const [webglSupported] = useState(hasWebGLSupport);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (!webglSupported) return;
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSmallScreen,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      60
    );
    camera.position.set(0, 0.15, 6.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Lighting: single warm-silver key light + subtle cool rim
    const keyLight = new THREE.PointLight(0xf4f2ed, 18, 22);
    keyLight.position.set(0, 0, 2.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc8c6c0, 1.4);
    rimLight.position.set(-4, 3, -2);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.18);
    scene.add(ambient);

    // Sculpture root group
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Central point-of-light core
    const coreGeo = new THREE.OctahedronGeometry(0.08, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf4f2ed,
      transparent: true,
      opacity: 0.95,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // Expanding architectural guide lines
    const linePositions = new Float32Array([
      -2.6, 0, 0, 2.6, 0, 0,
      0, -2.2, 0, 0, 2.2, 0,
      -1.6, -1.6, -1.0, 1.6, 1.6, 1.0,
      -1.6, 1.6, 1.0, 1.6, -1.6, -1.0,
    ]);
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const linesMat = new THREE.LineBasicMaterial({
      color: 0xc8c6c0,
      transparent: true,
      opacity: 0.28,
    });
    const guideLines = new THREE.LineSegments(linesGeo, linesMat);
    sculptureGroup.add(guideLines);

    // Procedural folded metallic facets (6 interlocking folded planes)
    const facetMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4d2cc,
      metalness: 0.88,
      roughness: 0.24,
      flatShading: true,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0xf4f2ed,
      transparent: true,
      opacity: 0.38,
    });

    const foldedUnits = [];
    const facetCount = isSmallScreen ? 5 : 7;

    for (let i = 0; i < facetCount; i++) {
      const unitGroup = new THREE.Group();
      const angle = (i / facetCount) * Math.PI * 2;

      // Custom folded-ribbon geometry (4 vertices forming 2 angled triangles)
      const geom = new THREE.BufferGeometry();
      const vertices = new Float32Array([
        0.0, 0.0, 0.0,
        1.15, 0.48, 0.28,
        0.62, 1.18, -0.34,
        1.15, 0.48, 0.28,
        1.65, -0.32, -0.18,
        0.62, 1.18, -0.34,
      ]);
      geom.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geom.computeVertexNormals();

      const mesh = new THREE.Mesh(geom, facetMaterial);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geom), edgeMaterial);

      unitGroup.add(mesh);
      unitGroup.add(edges);

      unitGroup.rotation.set(
        Math.sin(angle) * 0.55,
        angle,
        Math.cos(angle) * 0.45
      );
      unitGroup.position.set(
        Math.cos(angle) * 0.18,
        Math.sin(angle) * 0.14,
        (i - facetCount / 2) * 0.08
      );

      sculptureGroup.add(unitGroup);
      foldedUnits.push({ group: unitGroup, baseRot: unitGroup.rotation.clone(), geom });
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause rendering when outside viewport
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let frameId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      if (isVisible) {
        const t = clock.getElapsedTime();
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        const currentPhase = phaseRef.current;

        // Smoothly interpolate sculpture position/scale based on intro phase
        let targetX = 0;
        let targetZ = 0;
        let targetScale = 1;
        let targetOpacity = 0.92;

        if (currentPhase === 'spark') {
          targetScale = 0.18;
          targetOpacity = 0.25;
        } else if (currentPhase === 'assemble') {
          targetScale = 1.05;
          targetOpacity = 0.95;
        } else if (currentPhase === 'dissolve' || currentPhase === 'resting') {
          targetX = isSmallScreen ? 0.2 : 1.15;
          targetZ = -1.6;
          targetScale = isSmallScreen ? 0.78 : 0.92;
          targetOpacity = 0.42;
        }

        sculptureGroup.position.x += (targetX - sculptureGroup.position.x) * 0.06;
        sculptureGroup.position.z += (targetZ - sculptureGroup.position.z) * 0.06;
        const s = sculptureGroup.scale.x + (targetScale - sculptureGroup.scale.x) * 0.07;
        sculptureGroup.scale.setScalar(s);

        facetMaterial.opacity += (targetOpacity - facetMaterial.opacity) * 0.06;
        edgeMaterial.opacity = facetMaterial.opacity * 0.48;

        // Slow, deliberate rotation + pointer responsiveness
        sculptureGroup.rotation.y = t * 0.16 + pointer.x * 0.35;
        sculptureGroup.rotation.x = Math.sin(t * 0.25) * 0.12 + pointer.y * 0.2;

        // Sweep specular light across metallic facets
        keyLight.position.x = Math.sin(t * 0.9) * 3.5 + pointer.x * 2.0;
        keyLight.position.y = Math.cos(t * 0.7) * 2.5 + pointer.y * 2.0;

        foldedUnits.forEach((unit, idx) => {
          unit.group.rotation.z = unit.baseRot.z + Math.sin(t * 0.6 + idx * 0.7) * 0.08;
        });

        renderer.render(scene, camera);
      }

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      coreGeo.dispose();
      coreMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      facetMaterial.dispose();
      edgeMaterial.dispose();
      foldedUnits.forEach((u) => {
        u.geom.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported]);

  if (!webglSupported) {
    // Optimized 2D SVG fallback when WebGL is unavailable
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-35"
      >
        <svg viewBox="0 0 400 400" className="w-[340px] sm:w-[480px] h-auto">
          <polygon
            points="200,40 330,130 280,310 120,310 70,130"
            fill="none"
            stroke="#c8c6c0"
            strokeWidth="1"
          />
          <polygon
            points="200,85 295,165 235,280 140,250 115,150"
            fill="rgba(212,210,204,0.08)"
            stroke="#f4f2ed"
            strokeWidth="1"
          />
          <line x1="200" y1="40" x2="200" y2="280" stroke="#c8c6c0" strokeWidth="0.7" />
          <line x1="70" y1="130" x2="295" y2="165" stroke="#c8c6c0" strokeWidth="0.7" />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
};

export default ProcessSculpture;
