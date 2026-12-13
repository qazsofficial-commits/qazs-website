import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroSculpture3DProps {
  compact?: boolean;
}

function detectSoftwareGl(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.04,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(20, 42, 84, 0.55)');
    grad.addColorStop(0.45, 'rgba(8, 14, 27, 0.35)');
    grad.addColorStop(1, 'rgba(8, 14, 27, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function CssFallbackSculpture() {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] flex items-center justify-center"
        style={{ perspective: '1000px' }}
      >
        <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(52,120,246,0.22),rgba(8,14,27,0)_70%)]" />
        <div className="absolute w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] rounded-full border border-[#59A5FF]/30 animate-qazs-orbit-slow" />
        <div className="absolute w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] rounded-full border border-white/15 animate-qazs-orbit-reverse" />
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 animate-qazs-float-core">
          <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-[0_18px_36px_rgba(52,120,246,0.3)]">
            <defs>
              <linearGradient id="qazsFacetA" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#59A5FF" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#142039" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#080E1B" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="qazsFacetB" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#3478F6" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <polygon
              points="80,12 140,46 140,114 80,148 20,114 20,46"
              fill="url(#qazsFacetA)"
              stroke="#59A5FF"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <polygon
              points="80,12 140,46 80,80 20,46"
              fill="url(#qazsFacetB)"
              stroke="#FFFFFF"
              strokeOpacity="0.25"
              strokeWidth="0.9"
            />
            <line x1="80" y1="80" x2="80" y2="148" stroke="#59A5FF" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="80" cy="80" r="10" fill="#3478F6" fillOpacity="0.7" />
          </svg>
        </div>
        <div className="absolute bottom-6 w-48 h-6 rounded-full bg-[#3478F6]/15 blur-xl" />
      </div>
    </div>
  );
}

// Reusable math objects outside render loop to guarantee zero per-frame allocations
const _dummy = new THREE.Object3D();
const _particleColor = new THREE.Color();

export function HeroSculpture3D({ compact = false }: HeroSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = canvasMountRef.current;
    if (!container || !mount) return;

    const { supported, isSoftwareGl } = detectSoftwareGl();
    if (!supported) {
      setWebglFailed(true);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileViewport = window.innerWidth < 768 || compact;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobileViewport ? 1.5 : 2));
    renderer.shadowMap.enabled = !isSoftwareGl && !isMobileViewport;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural Studio RoomEnvironment for crisp metallic and optical glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, isMobileViewport ? 7.4 : 6.6);
    camera.lookAt(0, 0, 0);

    // Balanced Studio 3-Point + Hemisphere Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x8ec5ff, 0x080e1b, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4ea, 2.2);
    keyLight.position.set(4.5, 5.5, 5.0);
    if (!isSoftwareGl && !isMobileViewport) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const electricRimLight = new THREE.PointLight(0x3478f6, 14, 18, 2);
    electricRimLight.position.set(-3.4, 1.4, 2.8);
    scene.add(electricRimLight);

    const backCoolRim = new THREE.DirectionalLight(0x59a5ff, 1.6);
    backCoolRim.position.set(-3.5, -2.0, -4.5);
    scene.add(backCoolRim);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // Materials library (distinct metalness & roughness steps >= 0.25)
    const darkTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x16243f,
      metalness: 0.94,
      roughness: 0.18,
      anisotropy: 0.7,
      clearcoat: 0.45,
      clearcoatRoughness: 0.16,
    });

    const satinSlateMat = new THREE.MeshStandardMaterial({
      color: 0x1b2b4a,
      metalness: 0.68,
      roughness: 0.48,
    });

    const brushedAlloyMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9dbf5,
      metalness: 0.96,
      roughness: 0.14,
      anisotropy: 0.85,
      clearcoat: 0.35,
    });

    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x9ac8ff,
      metalness: 0.04,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 1,
      ior: 1.56,
      thickness: 1.2,
      attenuationColor: new THREE.Color(0x3478f6),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      depthWrite: false,
    });

    const electricAccentMat = new THREE.MeshStandardMaterial({
      color: 0x59a5ff,
      emissive: 0x3478f6,
      emissiveIntensity: 1.45,
      metalness: 0.3,
      roughness: 0.2,
    });

    const wireframeAccentMat = new THREE.LineBasicMaterial({
      color: 0x59a5ff,
      transparent: true,
      opacity: 0.42,
    });

    materials.push(
      darkTitaniumMat,
      satinSlateMat,
      brushedAlloyMat,
      opticalGlassMat,
      electricAccentMat,
      wireframeAccentMat
    );

    // Master Sculpture Assembly (Composite 10+ Part Architectural Group)
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    // 1. Primary Silhouette: Machined Titanium Core
    const coreGroup = new THREE.Group();
    sculptureRoot.add(coreGroup);

    const innerIcosaGeo = new THREE.IcosahedronGeometry(0.92, 0);
    geometries.push(innerIcosaGeo);
    const innerCoreMesh = new THREE.Mesh(innerIcosaGeo, darkTitaniumMat);
    innerCoreMesh.castShadow = !isSoftwareGl;
    innerCoreMesh.receiveShadow = !isSoftwareGl;
    coreGroup.add(innerCoreMesh);

    // Precision Wireframe Cage around Core
    const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.16, 0));
    geometries.push(cageGeo);
    const cageLines = new THREE.LineSegments(cageGeo, wireframeAccentMat);
    coreGroup.add(cageLines);

    // Optical Crystal Faceted Outer Shell
    const glassShellGeo = new THREE.OctahedronGeometry(1.36, 0);
    geometries.push(glassShellGeo);
    const glassShellMesh = new THREE.Mesh(glassShellGeo, opticalGlassMat);
    glassShellMesh.renderOrder = 2;
    coreGroup.add(glassShellMesh);

    // Glowing Inner Equatorial Precision Core Ring
    const coreFilamentGeo = new THREE.TorusGeometry(0.56, 0.025, 16, 64);
    geometries.push(coreFilamentGeo);
    const coreFilament = new THREE.Mesh(coreFilamentGeo, electricAccentMat);
    coreFilament.rotation.x = Math.PI / 2;
    coreGroup.add(coreFilament);

    // 2. Secondary Read: Three Interlocking Machined Gyroscopic Rings with Nodes
    const ringAssembly1 = new THREE.Group();
    const ringAssembly2 = new THREE.Group();
    const ringAssembly3 = new THREE.Group();
    sculptureRoot.add(ringAssembly1, ringAssembly2, ringAssembly3);

    // Outer Satin Structural Ring
    const outerRingGeo = new THREE.TorusGeometry(2.05, 0.042, 20, 96);
    geometries.push(outerRingGeo);
    const outerRing = new THREE.Mesh(outerRingGeo, satinSlateMat);
    outerRing.castShadow = !isSoftwareGl;
    ringAssembly1.add(outerRing);

    // Outer Ring Machined Alloy Collar Arcs / Brackets (4 cardinal mounts)
    const bracketGeo = new THREE.BoxGeometry(0.24, 0.11, 0.14);
    geometries.push(bracketGeo);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const bracket = new THREE.Mesh(bracketGeo, brushedAlloyMat);
      bracket.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 2.05, 0);
      bracket.rotation.z = angle;
      ringAssembly1.add(bracket);
    }
    ringAssembly1.rotation.set(0.68, 0.32, 0.15);

    // Mid Polished Titanium Precision Ring
    const midRingGeo = new THREE.TorusGeometry(1.72, 0.026, 18, 96);
    geometries.push(midRingGeo);
    const midRing = new THREE.Mesh(midRingGeo, brushedAlloyMat);
    ringAssembly2.add(midRing);

    // Electric Blue Telemetry Accent Nodes on Mid Ring
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    geometries.push(nodeGeo);
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3;
      const node = new THREE.Mesh(nodeGeo, electricAccentMat);
      node.position.set(Math.cos(angle) * 1.72, Math.sin(angle) * 1.72, 0);
      ringAssembly2.add(node);
    }
    ringAssembly2.rotation.set(-0.85, 0.62, -0.2);

    // Inner Architectural Hairline Ring
    const innerRingGeo = new THREE.TorusGeometry(1.48, 0.014, 14, 80);
    geometries.push(innerRingGeo);
    const innerRing = new THREE.Mesh(innerRingGeo, electricAccentMat);
    ringAssembly3.add(innerRing);
    ringAssembly3.rotation.set(1.15, -0.45, 0.55);

    // 3. Accent Detail: Orbiting Chamfered Geometric Satellites
    const satelliteGroup = new THREE.Group();
    sculptureRoot.add(satelliteGroup);

    const monolithGeo = new THREE.BoxGeometry(0.22, 0.54, 0.22);
    const crystalGeo = new THREE.OctahedronGeometry(0.22, 0);
    geometries.push(monolithGeo, crystalGeo);

    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }[] = [
      { mesh: new THREE.Mesh(monolithGeo, darkTitaniumMat), radius: 2.38, speed: 0.34, phase: 0.4, yAmp: 0.35 },
      { mesh: new THREE.Mesh(crystalGeo, opticalGlassMat), radius: 2.25, speed: -0.28, phase: 2.3, yAmp: 0.42 },
      { mesh: new THREE.Mesh(monolithGeo, brushedAlloyMat), radius: 2.52, speed: 0.24, phase: 4.1, yAmp: 0.28 },
    ];
    satellites.forEach((sat) => {
      sat.mesh.scale.setScalar(0.88);
      if (sat.mesh.material === opticalGlassMat) sat.mesh.renderOrder = 3;
      satelliteGroup.add(sat.mesh);
    });

    // 4. Floating Instanced Particle Field (72 crisp geometric motes)
    const particleCount = isMobileViewport ? 42 : 72;
    const particleGeo = new THREE.OctahedronGeometry(0.028, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x3478f6,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.4,
    });
    geometries.push(particleGeo);
    materials.push(particleMat);

    const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particleMesh.frustumCulled = false;

    const particleSeeds = Array.from({ length: particleCount }, (_, idx) => {
      const goldenAngle = idx * 2.3999632;
      const radius = 1.9 + ((idx * 37) % 100) / 55;
      const yBase = (((idx * 53) % 100) / 100 - 0.5) * 3.4;
      const scale = 0.72 + ((idx * 29) % 30) / 100;
      const speed = 0.08 + ((idx * 17) % 20) / 140;
      return { angle: goldenAngle, radius, yBase, scale, speed };
    });

    particleSeeds.forEach((seed, idx) => {
      _dummy.position.set(
        Math.cos(seed.angle) * seed.radius,
        seed.yBase,
        Math.sin(seed.angle) * seed.radius
      );
      _dummy.scale.setScalar(seed.scale);
      _dummy.updateMatrix();
      particleMesh.setMatrixAt(idx, _dummy.matrix);
      _particleColor.setHex(idx % 3 === 0 ? 0x59a5ff : idx % 3 === 1 ? 0x3478f6 : 0xdce8fa);
      particleMesh.setColorAt(idx, _particleColor);
    });
    particleMesh.instanceMatrix.needsUpdate = true;
    if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;
    particleMesh.computeBoundingSphere();
    scene.add(particleMesh);

    // 5. Soft Grounding Contact Shadow Plane
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowPlaneGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    geometries.push(shadowPlaneGeo);
    materials.push(shadowPlaneMat);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.35;
    scene.add(shadowPlane);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Gentle Desktop Pointer Interaction State
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    // ResizeObserver for crisp container responsiveness
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with Software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    let isVisible = true;
    const clock = new THREE.Clock();

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    };

    const updateScene = (elapsed: number, delta: number) => {
      const clampedDelta = Math.min(delta, 0.05);

      // Exponentially damped pointer parallax for sculpture and camera perspective
      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 4.4, clampedDelta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 4.4, clampedDelta);

      const motionFactor = reducedMotion ? 0 : 1;

      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        pointerCurrent.x * 0.55 * motionFactor,
        3.6,
        clampedDelta
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        0.25 - pointerCurrent.y * 0.38 * motionFactor,
        3.6,
        clampedDelta
      );
      camera.lookAt(0, 0, 0);

      sculptureRoot.rotation.y = elapsed * 0.18 * motionFactor + pointerCurrent.x * 0.48;
      sculptureRoot.rotation.x = Math.sin(elapsed * 0.38) * 0.07 * motionFactor + pointerCurrent.y * 0.3;
      sculptureRoot.position.y = Math.sin(elapsed * 0.85) * 0.13 * motionFactor;

      coreGroup.rotation.y = -elapsed * 0.26 * motionFactor;
      coreGroup.rotation.z = elapsed * 0.14 * motionFactor;
      glassShellMesh.rotation.y = elapsed * 0.34 * motionFactor;
      glassShellMesh.rotation.x = elapsed * 0.2 * motionFactor;

      ringAssembly1.rotation.z = 0.15 + elapsed * 0.2 * motionFactor;
      ringAssembly1.rotation.x = 0.68 + pointerCurrent.y * 0.12;
      ringAssembly2.rotation.z = -0.2 - elapsed * 0.28 * motionFactor;
      ringAssembly2.rotation.y = 0.62 + pointerCurrent.x * 0.16;
      ringAssembly3.rotation.z = 0.55 + elapsed * 0.36 * motionFactor;

      // Subtle breathing light accent across metallic bevels
      electricRimLight.intensity = 14 + Math.sin(elapsed * 1.4) * 2.4 * motionFactor;

      // Orbit satellites
      satellites.forEach((sat) => {
        const theta = sat.phase + elapsed * sat.speed * motionFactor;
        sat.mesh.position.set(
          Math.cos(theta) * sat.radius,
          Math.sin(theta * 1.4) * sat.yAmp,
          Math.sin(theta) * sat.radius
        );
        sat.mesh.rotation.x = theta * 0.7;
        sat.mesh.rotation.y = theta * 1.1;
      });

      // Gently drift instanced particles
      if (!reducedMotion) {
        for (let i = 0; i < particleCount; i++) {
          const seed = particleSeeds[i];
          const angle = seed.angle + elapsed * seed.speed;
          _dummy.position.set(
            Math.cos(angle) * seed.radius,
            seed.yBase + Math.sin(elapsed * 0.9 + seed.angle) * 0.2,
            Math.sin(angle) * seed.radius
          );
          _dummy.rotation.set(angle * 0.5, angle, 0);
          _dummy.scale.setScalar(seed.scale);
          _dummy.updateMatrix();
          particleMesh.setMatrixAt(i, _dummy.matrix);
        }
        particleMesh.instanceMatrix.needsUpdate = true;
      }
    };

    // Initial render so first paint is immediate
    updateScene(0, 0.016);
    renderer.render(scene, camera);

    const tick = () => {
      if (disposed) return;
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        updateScene(elapsed, delta);
        renderer.render(scene, camera);
      }

      if (reducedMotion) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!reducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[390px] sm:h-[490px] lg:h-[630px] flex items-center justify-center"
      aria-label="Interactive 3D metallic architectural technology sculpture"
    >
      {/* Layered volumetric electric-blue depth halos behind sculpture */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(52,120,246,0.22),rgba(89,165,255,0.06)_42%,rgba(8,14,27,0)_70%)] qazs-ambient-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-16 rounded-full border border-[#59A5FF]/[0.07]"
        aria-hidden="true"
      />
      {webglFailed ? (
        <CssFallbackSculpture />
      ) : (
        <div ref={canvasMountRef} className="relative z-10 w-full h-full" />
      )}
    </div>
  );
}
