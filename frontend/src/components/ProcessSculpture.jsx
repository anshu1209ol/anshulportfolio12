import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const hasWebGLSupport = () => {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
};

/**
 * Continuous interactive 3D folded-surface sculpture.
 * Supports smooth pointer rotation, resting-state return, warm/cool dynamic lighting,
 * slow geometry deformation, and viewport/tab-visibility pausing.
 */
const ProcessSculpture = ({
  phase = 'resting',
  complexity = 7,
  speed = 1,
  wireframeOnly = false,
  lightMode = 'dual',
}) => {
  const containerRef = useRef(null);
  const propsRef = useRef({ phase, speed, wireframeOnly, lightMode });
  const [webglSupported] = useState(hasWebGLSupport);

  useEffect(() => {
    propsRef.current = { phase, speed, wireframeOnly, lightMode };
  }, [phase, speed, wireframeOnly, lightMode]);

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
    camera.position.set(0, 0.15, 6.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Dual warm & cool chromatic lights
    const warmLight = new THREE.PointLight(0xe86a42, 24, 24);
    warmLight.position.set(-2.5, 1.8, 2.8);
    scene.add(warmLight);

    const coolLight = new THREE.PointLight(0x2dd4bf, 22, 24);
    coolLight.position.set(2.5, -1.4, 2.6);
    scene.add(coolLight);

    const ambient = new THREE.AmbientLight(0xf4f2ed, 0.28);
    scene.add(ambient);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Core point of light
    const coreGeo = new THREE.OctahedronGeometry(0.09, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf4f2ed,
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    const facetMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4d2cc,
      metalness: 0.85,
      roughness: 0.24,
      flatShading: true,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
      wireframe: propsRef.current.wireframeOnly,
    });

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0xf4f2ed,
      transparent: true,
      opacity: 0.42,
    });

    const foldedUnits = [];
    const facetCount = isSmallScreen ? Math.min(complexity, 6) : complexity;

    for (let i = 0; i < facetCount; i++) {
      const unitGroup = new THREE.Group();
      const angle = (i / facetCount) * Math.PI * 2;

      const geom = new THREE.BufferGeometry();
      const baseVertices = new Float32Array([
        0.0, 0.0, 0.0,
        1.15, 0.5, 0.28,
        0.6, 1.22, -0.35,
        1.15, 0.5, 0.28,
        1.68, -0.34, -0.18,
        0.6, 1.22, -0.35,
      ]);
      geom.setAttribute('position', new THREE.BufferAttribute(baseVertices.slice(), 3));
      geom.computeVertexNormals();

      const mesh = new THREE.Mesh(geom, facetMaterial);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geom), edgeMaterial);

      unitGroup.add(mesh);
      unitGroup.add(edges);

      unitGroup.rotation.set(Math.sin(angle) * 0.55, angle, Math.cos(angle) * 0.45);
      unitGroup.position.set(
        Math.cos(angle) * 0.18,
        Math.sin(angle) * 0.14,
        (i - facetCount / 2) * 0.09
      );

      sculptureGroup.add(unitGroup);
      foldedUnits.push({
        group: unitGroup,
        baseRot: unitGroup.rotation.clone(),
        geom,
        baseVertices,
      });
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    let isTabActive = !document.hidden;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let frameId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      if (isVisible && isTabActive) {
        const { phase: curPhase, speed: curSpeed, wireframeOnly: wf, lightMode: lm } =
          propsRef.current;
        const t = clock.getElapsedTime() * curSpeed;

        // Smooth pointer interpolation & resting return
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        facetMaterial.wireframe = wf;

        if (lm === 'warm') {
          warmLight.intensity = 28;
          coolLight.intensity = 6;
        } else if (lm === 'cool') {
          warmLight.intensity = 6;
          coolLight.intensity = 28;
        } else {
          warmLight.intensity = 24;
          coolLight.intensity = 22;
        }

        let targetX = 0;
        let targetZ = 0;
        let targetScale = 1;
        let targetOpacity = 0.88;

        if (curPhase === 'spark') {
          targetScale = 0.2;
          targetOpacity = 0.35;
        } else if (curPhase === 'assemble') {
          targetScale = 1.06;
          targetOpacity = 0.94;
        } else if (curPhase === 'dissolve' || curPhase === 'resting') {
          targetX = isSmallScreen ? 0.15 : 1.05;
          targetZ = -1.4;
          targetScale = isSmallScreen ? 0.8 : 0.94;
          targetOpacity = 0.56;
        }

        sculptureGroup.position.x += (targetX - sculptureGroup.position.x) * 0.05;
        sculptureGroup.position.z += (targetZ - sculptureGroup.position.z) * 0.05;
        const s = sculptureGroup.scale.x + (targetScale - sculptureGroup.scale.x) * 0.06;
        sculptureGroup.scale.setScalar(s);

        facetMaterial.opacity += (targetOpacity - facetMaterial.opacity) * 0.06;
        edgeMaterial.opacity = facetMaterial.opacity * 0.52;

        // Continuous ambient rotation + pointer parallax + camera interpolation
        sculptureGroup.rotation.y = t * 0.18 + pointer.x * 0.4;
        sculptureGroup.rotation.x = Math.sin(t * 0.25) * 0.14 + pointer.y * 0.24;

        camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.04;
        camera.position.y += (0.15 + pointer.y * 0.25 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        warmLight.position.x = Math.sin(t * 0.7) * 3.5 + pointer.x * 2.0;
        warmLight.position.y = Math.cos(t * 0.5) * 2.2 + pointer.y * 2.0;
        coolLight.position.x = Math.cos(t * 0.6) * 3.2 - pointer.x * 1.8;
        coolLight.position.y = Math.sin(t * 0.8) * 2.2 - pointer.y * 1.8;

        // Subtle continuous geometry deformation
        foldedUnits.forEach((unit, idx) => {
          unit.group.rotation.z = unit.baseRot.z + Math.sin(t * 0.55 + idx * 0.8) * 0.09;
          const posAttr = unit.geom.getAttribute('position');
          const arr = posAttr.array;
          const base = unit.baseVertices;
          arr[11] = base[11] + Math.sin(t * 0.9 + idx) * 0.08;
          arr[14] = base[14] + Math.cos(t * 0.8 + idx) * 0.08;
          posAttr.needsUpdate = true;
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
      document.removeEventListener('visibilitychange', onVisibilityChange);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      coreGeo.dispose();
      coreMat.dispose();
      facetMaterial.dispose();
      edgeMaterial.dispose();
      foldedUnits.forEach((u) => u.geom.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported, complexity]);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40"
      >
        <svg viewBox="0 0 400 400" className="w-[340px] sm:w-[460px] h-auto">
          <defs>
            <linearGradient id="fallbackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e86a42" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <polygon
            points="200,40 330,130 280,310 120,310 70,130"
            fill="none"
            stroke="url(#fallbackGrad)"
            strokeWidth="1.2"
          />
          <polygon
            points="200,85 295,165 235,280 140,250 115,150"
            fill="rgba(232,106,66,0.08)"
            stroke="#f4f2ed"
            strokeWidth="0.9"
          />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
};

export default ProcessSculpture;
