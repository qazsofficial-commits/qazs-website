import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroSculpture3DProps {
  compact?: boolean;
}

function Fallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-64 w-64 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="relative grid h-56 w-56 place-items-center rounded-[42px] border border-sky-300/40 bg-gradient-to-br from-sky-300/20 via-blue-900/60 to-slate-950 shadow-[0_0_90px_rgba(42,130,255,.25)]">
        <div className="absolute inset-3 rounded-[32px] border border-white/10" />
        <div className="text-center">
          <div className="text-5xl font-black tracking-[-.12em] text-white">Q.</div>
          <div className="mt-3 text-[9px] font-bold tracking-[.24em] text-sky-200">DIGITAL ENGINEERING</div>
        </div>
      </div>
    </div>
  );
}

export function HeroSculpture3D({ compact = false }: HeroSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.innerWidth > 700,
        powerPreference: 'high-performance',
      });
    } catch {
      setFailed(true);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.2 : 1.6));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x000000, 0);
    Object.assign(renderer.domElement.style, { display: 'block', width: '100%', height: '100%' });
    mount.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 9.2);

    scene.add(new THREE.HemisphereLight(0xc5e4ff, 0x07101e, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.2);
    key.position.set(-4, 5, 7);
    scene.add(key);
    const cyanLight = new THREE.PointLight(0x26c6ff, 42, 13);
    cyanLight.position.set(-2.5, 1.5, 3.5);
    scene.add(cyanLight);
    const blueLight = new THREE.PointLight(0x315cff, 48, 15);
    blueLight.position.set(3, -1, -2);
    scene.add(blueLight);

    const root = new THREE.Group();
    scene.add(root);

    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x6caeff, metalness: 0.55, roughness: 0.12,
      transmission: 0.18, thickness: 1.1, transparent: true, opacity: 0.78,
      clearcoat: 1, clearcoatRoughness: 0.08,
    });
    const darkGlass = new THREE.MeshPhysicalMaterial({
      color: 0x071a35, metalness: 0.82, roughness: 0.19,
      clearcoat: 1, clearcoatRoughness: 0.12,
    });
    const edge = new THREE.MeshBasicMaterial({ color: 0x54caff });
    const glow = new THREE.MeshBasicMaterial({ color: 0x247dff });
    const white = new THREE.MeshStandardMaterial({ color: 0xd7efff, metalness: 0.8, roughness: 0.18 });

    // A floating architectural portal: no laptop, device mockups, cards or circuit traces.
    const portal = new THREE.Group();
    root.add(portal);

    const outer = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.075, 18, 160), edge);
    outer.scale.set(1, 1.13, 1);
    portal.add(outer);

    const inner = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.025, 12, 140), white);
    inner.scale.set(1, 1.13, 1);
    inner.position.z = 0.12;
    portal.add(inner);

    const verticalRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.035, 14, 120), glow);
    verticalRing.rotation.y = Math.PI / 2.6;
    verticalRing.rotation.x = 0.25;
    verticalRing.scale.set(0.82, 1.22, 1);
    portal.add(verticalRing);

    const core = new THREE.Group();
    portal.add(core);
    const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), glass);
    crystal.rotation.set(0.2, 0.25, 0.1);
    core.add(crystal);

    const coreInner = new THREE.Mesh(new THREE.OctahedronGeometry(0.57, 1), darkGlass);
    coreInner.rotation.set(0.3, 0.1, 0.2);
    core.add(coreInner);

    const emblemCanvas = document.createElement('canvas');
    emblemCanvas.width = 512;
    emblemCanvas.height = 512;
    const ctx = emblemCanvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 512, 512);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#56caff';
      ctx.shadowBlur = 28;
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 190px Arial';
      ctx.fillText('Q', 256, 250);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#9edcff';
      ctx.font = 'bold 25px Arial';
      ctx.fillText('QAZS', 256, 390);
    }
    const emblemTexture = new THREE.CanvasTexture(emblemCanvas);
    emblemTexture.colorSpace = THREE.SRGBColorSpace;
    const emblem = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.9),
      new THREE.MeshBasicMaterial({ map: emblemTexture, transparent: true, depthWrite: false })
    );
    emblem.position.z = 0.72;
    core.add(emblem);

    // Three small satellites suggest connected services without UI panels.
    const satellites: THREE.Group[] = [];
    const satelliteSpecs = [
      { angle: 0.25, radius: 2.65, y: 0.95, size: 0.22 },
      { angle: 2.35, radius: 2.55, y: -0.72, size: 0.17 },
      { angle: 4.55, radius: 2.72, y: 0.15, size: 0.2 },
    ];
    satelliteSpecs.forEach((spec, i) => {
      const group = new THREE.Group();
      const shape = new THREE.Mesh(
        new THREE.IcosahedronGeometry(spec.size, 1),
        i === 1 ? white : (i === 2 ? glass : glow)
      );
      group.add(shape);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(spec.size * 1.5, 0.012, 8, 48), edge);
      halo.rotation.x = Math.PI / 2.4;
      group.add(halo);
      group.position.set(Math.cos(spec.angle) * spec.radius, spec.y, 0.1);
      root.add(group);
      satellites.push(group);
    });

    // Floating metallic shards add silhouette and scale.
    const shards: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const shard = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.07 + (i % 3) * 0.025, 0),
        i % 2 ? white : edge
      );
      const a = (i / 7) * Math.PI * 2;
      shard.position.set(Math.cos(a) * (2.5 + (i % 2) * 0.35), Math.sin(a) * 2.0, -0.25);
      root.add(shard);
      shards.push(shard);
    }

    // Soft, non-linear energy halo beneath the portal.
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.012, 8, 160),
      new THREE.MeshBasicMaterial({ color: 0x328dff, transparent: true, opacity: 0.55 })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -2.15;
    root.add(halo);

    const particleCount = compact ? 90 : 150;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7.4;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      positions[i * 3 + 2] = -2.2 - Math.random() * 2.5;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x9bdcff, size: 0.025, transparent: true, opacity: 0.68,
      sizeAttenuation: true, depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    root.add(particles);

    const resize = () => {
      const width = Math.max(container.clientWidth, 280);
      const height = Math.max(container.clientHeight, 300);
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 10.8 : width < 900 ? 9.8 : 8.8;
      root.scale.setScalar(width < 520 ? 0.76 : width < 900 ? 0.9 : 1.05);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const interactionArea = container.closest('#home') as HTMLElement | null || container;

    // Track the cursor across the complete hero, including the navbar.
    const onWindowPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = interactionArea.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      pointer.tx = THREE.MathUtils.clamp(
        ((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1
      );
      pointer.ty = THREE.MathUtils.clamp(
        ((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1
      );
    };

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });

    let visible = true;
    let disposed = false;
    let frame = 0;
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.01 });
    visibilityObserver.observe(container);
    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;
      const movement = reducedMotion ? 0 : 1;
      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.tx, 5.5, delta);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.ty, 5.5, delta);

      portal.rotation.y = time * 0.12 * movement + pointer.x * 0.16;
      portal.rotation.x = pointer.y * 0.09;
      portal.position.y = Math.sin(time * 0.75) * 0.08 * movement;
      verticalRing.rotation.z = time * 0.16 * movement;
      core.rotation.y = -time * 0.2 * movement + pointer.x * 0.14;
      core.rotation.x = Math.sin(time * 0.5) * 0.12 * movement - pointer.y * 0.085;
      crystal.rotation.y += delta * 0.08 * movement;
      coreInner.rotation.y -= delta * 0.12 * movement;
      satellites.forEach((satellite, i) => {
        const a = time * (0.16 + i * 0.035) + satelliteSpecs[i].angle;
        satellite.position.x = Math.cos(a) * satelliteSpecs[i].radius;
        satellite.position.y = satelliteSpecs[i].y + Math.sin(time * 0.9 + i) * 0.12 * movement;
        satellite.rotation.x = time * 0.24 * movement;
        satellite.rotation.y = -time * 0.28 * movement;
      });
      shards.forEach((shard, i) => {
        shard.rotation.x = time * (0.2 + i * 0.02) * movement;
        shard.rotation.y = time * (0.3 + i * 0.015) * movement;
      });
      halo.rotation.z = -time * 0.08 * movement;
      particles.rotation.y = time * 0.012 * movement;
      cyanLight.intensity = 42 + Math.sin(time * 1.4) * 5 * movement;
      if (visible) renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', onWindowPointerMove);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            Object.values(material).forEach((value) => {
              if (value instanceof THREE.Texture) value.dispose();
            });
            material.dispose();
          });
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [compact]);

  return (
    <div ref={containerRef}
      className="relative h-[430px] w-full overflow-visible sm:h-[560px] lg:h-[690px]"
      role="img" aria-label="QAZS interactive three-dimensional digital portal sculpture">
      <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(ellipse,rgba(29,112,255,.18),rgba(29,112,255,.05)_42%,transparent_72%)] blur-xl" />
      {failed ? <Fallback /> : <div ref={mountRef} className="relative z-10 h-full w-full" />}
    </div>
  );
}


