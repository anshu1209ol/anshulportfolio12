import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);

    float distToMouse = distance(modelPosition.xy, uMouse * vec2(7.0, 4.5));
    float mouseRipple = exp(-distToMouse * 0.45) * 0.85;

    float wave1 = sin(modelPosition.x * 0.65 + uTime * 0.7) * 0.35;
    float wave2 = cos(modelPosition.y * 0.85 - uTime * 0.5) * 0.25;
    float elevation = wave1 + wave2 + mouseRipple;

    modelPosition.z += elevation;
    vElevation = elevation;

    gl_Position = projectionMatrix * viewMatrix * modelPosition;
    gl_PointSize = 2.6;
  }
`;

const FRAGMENT_SHADER = `
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec3 baseColor = vec3(0.11, 0.22, 0.34);
    vec3 cyanSignal = vec3(0.36, 0.88, 0.90);
    vec3 amberSignal = vec3(1.0, 0.69, 0.0);

    float mixFactor = clamp((vElevation + 0.5) * 0.65, 0.0, 1.0);
    vec3 color = mix(baseColor, cyanSignal, mixFactor);
    color = mix(color, amberSignal, smoothstep(0.55, 1.15, vElevation));

    float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                   * smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);

    gl_FragColor = vec4(color, 0.55 * edgeFade);
  }
`;

const HeroCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, -1.6, 8.2);
    camera.lookAt(0, 0, 0);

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const segmentsX = isSmallScreen ? 36 : 68;
    const segmentsY = isSmallScreen ? 24 : 44;
    const geometry = new THREE.PlaneGeometry(18, 12, segmentsX, segmentsY);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const wireframeMaterial = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      wireframe: true,
    });

    const mesh = new THREE.Mesh(geometry, wireframeMaterial);
    mesh.rotation.x = -0.35;
    scene.add(mesh);

    // Subtle orbital ring
    const ringGeo = new THREE.RingGeometry(3.4, 3.43, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffb000,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(2.2, 0.4, -1.2);
    ring.rotation.x = 0.7;
    scene.add(ring);

    const targetMouse = new THREE.Vector2(0, 0);
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId = null;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value.lerp(targetMouse, 0.06);

      ring.rotation.z = elapsed * 0.08;
      camera.position.x = uniforms.uMouse.value.x * 0.35;

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(renderLoop);
      }
    };

    renderLoop();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      wireframeMaterial.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-85"
    />
  );
};

export default HeroCanvas;
