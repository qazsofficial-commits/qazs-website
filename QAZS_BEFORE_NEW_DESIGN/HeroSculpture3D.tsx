import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroSculpture3DProps {
  compact?: boolean;
}

function makeScreen(title: string, subtitle: string, main = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 700;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createLinearGradient(0, 0, 1024, 700);
  gradient.addColorStop(0, '#12366b');
  gradient.addColorStop(0.55, '#071a36');
  gradient.addColorStop(1, '#030916');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 700);

  ctx.strokeStyle = '#398bff';
  ctx.lineWidth = 5;
  ctx.strokeRect(18, 18, 988, 664);

  ctx.fillStyle = '#72b8ff';
  ctx.font = 'bold 38px Arial';
  ctx.fillText('QAZS  /  DIGITAL ENGINEERING', 65, 95);

  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${main ? 118 : 76}px Arial`;
  ctx.fillText(title, 65, main ? 330 : 310);

  ctx.fillStyle = '#b8cce8';
  ctx.font = '42px Arial';
  ctx.fillText(subtitle, 70, main ? 410 : 390);

  ctx.fillStyle = '#398bff';
  ctx.fillRect(70, 480, 230, 10);
  ctx.fillRect(320, 480, 150, 10);
  ctx.fillRect(490, 480, 190, 10);

  ctx.fillStyle = '#8dbfff';
  ctx.font = '27px Arial';
  ctx.fillText('ENGINEERING THE FUTURE', 70, 590);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function Fallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative rounded-3xl border border-blue-400/50 bg-gradient-to-br from-blue-950 to-slate-950 p-12 text-center shadow-2xl shadow-blue-500/30">
        <div className="text-5xl font-black tracking-widest text-white">QAZS</div>
        <div className="mt-4 text-sm tracking-widest text-blue-300">
          ENGINEERING THE FUTURE
        </div>
        <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-blue-400" />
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

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, compact ? 1.2 : 1.5)
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setClearColor(0x000000, 0);
    mount.replaceChildren(renderer.domElement);

    Object.assign(renderer.domElement.style, {
      display: 'block',
      width: '100%',
      height: '100%',
    });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.1, 10.5);

    scene.add(new THREE.HemisphereLight(0xb8d8ff, 0x07101e, 2));

    const keyLight = new THREE.DirectionalLight(0xffffff, 3);
    keyLight.position.set(-4, 5, 7);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x287cff, 55, 15);
    blueLight.position.set(-2, 1, 4);
    scene.add(blueLight);

    const rimLight = new THREE.PointLight(0x55aaff, 35, 14);
    rimLight.position.set(4, 2, -3);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);
    // QAZS PCB CIRCUIT BACKGROUND
    // Separate scene layer keeps circuit traces behind every 3D device.
    const circuitBackground = new THREE.Group();
    scene.add(circuitBackground);

    const traceMaterial = new THREE.LineBasicMaterial({
      color: 0x168bff,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });

    const brightTraceMaterial = new THREE.LineBasicMaterial({
      color: 0x48c5ff,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });

    const circuitZ = -2.65;
    const chipX = 0.45;
    const chipY = 2.05;

    const traceRoutes = [
      [[-6.2, 3.0], [-4.8, 3.0], [-4.8, 2.45], [-2.8, 2.45]],
      [[-6.0, 1.9], [-4.9, 1.9], [-4.9, 1.35], [-3.1, 1.35]],
      [[-5.8, 0.35], [-4.4, 0.35], [-4.4, -0.1], [-2.7, -0.1]],
      [[-5.4, -1.5], [-4.5, -1.5], [-4.5, -2.0], [-2.5, -2.0]],
      [[-3.8, -3.0], [-3.0, -3.0], [-3.0, -2.6], [-1.5, -2.6]],
      [[6.0, 3.0], [4.8, 3.0], [4.8, 2.5], [2.9, 2.5]],
      [[6.1, 1.65], [4.9, 1.65], [4.9, 1.1], [3.0, 1.1]],
      [[5.8, 0.0], [4.5, 0.0], [4.5, -0.5], [2.9, -0.5]],
      [[5.7, -1.7], [4.5, -1.7], [4.5, -2.2], [2.8, -2.2]],
      [[3.8, -3.0], [3.0, -3.0], [3.0, -2.65], [1.7, -2.65]],
      [[-2.5, 3.3], [-2.5, 2.9], [-1.7, 2.9], [-1.7, 2.55]],
      [[0.0, 3.5], [0.0, 3.0], [0.45, 3.0], [0.45, 2.65]],
      [[2.7, 3.3], [2.7, 2.9], [1.9, 2.9], [1.9, 2.55]],
    ];

    const circuitNodes: THREE.Mesh[] = [];

    traceRoutes.forEach((route, index) => {
      const points = route.map(
        ([x, y]) => new THREE.Vector3(x, y, circuitZ)
      );

      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(
        geometry,
        index % 3 === 0 ? brightTraceMaterial : traceMaterial
      );

      circuitBackground.add(line);

      const end = points[points.length - 1];
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 12, 12),
        new THREE.MeshBasicMaterial({
          color: index % 3 === 0 ? 0x80e4ff : 0x168bff,
          transparent: true,
          opacity: 0.9,
        })
      );

      node.position.copy(end);
      circuitBackground.add(node);
      circuitNodes.push(node);
    });

    // Main processor chip, positioned behind the laptop and service panels.
    const chip = new THREE.Group();
    chip.position.set(chipX, chipY, circuitZ - 0.08);
    circuitBackground.add(chip);

    const chipBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.72, 0.12),
      new THREE.MeshBasicMaterial({ color: 0x071a35 })
    );
    chip.add(chipBody);

    const chipFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.78, 0.6),
      new THREE.MeshBasicMaterial({
        color: 0x0755a9,
        transparent: true,
        opacity: 0.88,
      })
    );
    chipFace.position.z = 0.067;
    chip.add(chipFace);

    const chipBorder = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.98, 0.8, 0.14)),
      new THREE.LineBasicMaterial({
        color: 0x35baff,
        transparent: true,
        opacity: 0.95,
      })
    );
    chip.add(chipBorder);

    // Processor pins.
    for (let i = 0; i < 6; i++) {
      const offset = -0.3 + i * 0.12;

      for (const side of [-1, 1]) {
        const pin = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.025, 0.035),
          new THREE.MeshBasicMaterial({ color: 0x36aaff })
        );
        pin.position.set(offset, side * 0.39, 0);
        chip.add(pin);
      }

      for (const side of [-1, 1]) {
        const pin = new THREE.Mesh(
          new THREE.BoxGeometry(0.025, 0.12, 0.035),
          new THREE.MeshBasicMaterial({ color: 0x36aaff })
        );
        pin.position.set(side * 0.49, offset, 0);
        chip.add(pin);
      }
    }


    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x101d32,
      metalness: 0.88,
      roughness: 0.22,
    });

    const silver = new THREE.MeshStandardMaterial({
      color: 0x9db8dc,
      metalness: 0.86,
      roughness: 0.2,
    });

    const blueMetal = new THREE.MeshStandardMaterial({
      color: 0x246ff0,
      emissive: 0x104bce,
      emissiveIntensity: 1.4,
      metalness: 0.65,
      roughness: 0.2,
    });

    const screenMaterial = (title: string, subtitle: string, main = false) =>
      new THREE.MeshBasicMaterial({
        map: makeScreen(title, subtitle, main),
      });

    // Main laptop: the largest and foremost object.
    const laptop = new THREE.Group();
    laptop.position.set(-0.15, -0.2, 1.35);
    root.add(laptop);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(3.45, 0.16, 1.95),
      silver
    );
    base.position.set(0, -0.72, 0.12);
    laptop.add(base);

    const keyboard = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.025, 0.9),
      darkMetal
    );
    keyboard.position.set(0, -0.62, 0.1);
    laptop.add(keyboard);

    const keyMaterial = new THREE.MeshStandardMaterial({
      color: 0x607998,
      metalness: 0.45,
      roughness: 0.35,
    });

    const keyGeometry = new THREE.BoxGeometry(0.12, 0.025, 0.095);

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 17; c++) {
        const key = new THREE.Mesh(keyGeometry, keyMaterial);
        key.position.set(-1.28 + c * 0.16, -0.59, -0.27 + r * 0.19);
        laptop.add(key);
      }
    }

    const trackpad = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.018, 0.42),
      silver
    );
    trackpad.position.set(0, -0.61, 0.72);
    laptop.add(trackpad);

    // Screen hinge remains open; scrolling will not hide the display.
    const lid = new THREE.Group();
    lid.position.set(0, -0.64, -0.78);
    laptop.add(lid);

    const displayFrame = new THREE.Mesh(
      new THREE.BoxGeometry(3.34, 2.25, 0.13),
      darkMetal
    );
    displayFrame.position.y = 1.1;
    lid.add(displayFrame);

    const display = new THREE.Mesh(
      new THREE.PlaneGeometry(3.15, 2.06),
      screenMaterial('QAZS', 'Engineering the Future', true)
    );
    display.position.set(0, 1.1, 0.071);
    lid.add(display);

    const cameraDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 16, 16),
      blueMetal
    );
    cameraDot.position.set(0, 2.19, 0.08);
    lid.add(cameraDot);

    // One smartphone on the right, clearly separated from the laptop.
    const phone = new THREE.Group();
    phone.position.set(2.45, -0.05, 1.65);
    phone.rotation.set(0.04, -0.2, -0.1);
    root.add(phone);

    const phoneBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 1.62, 0.12),
      silver
    );
    phone.add(phoneBody);

    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 1.48),
      screenMaterial('QAZS', 'Mobile Apps')
    );
    phoneScreen.position.z = 0.066;
    phone.add(phoneScreen);

    // Two background service panels, deliberately behind the laptop.
    const panels: THREE.Group[] = [];

    const panelSpecs = [
      { x: -2.35, y: 1.35, title: 'WEB DESIGN', sub: 'Digital experiences' },
      { x: 2.25, y: 1.55, title: 'SOFTWARE', sub: 'Business systems' },
    ];

    panelSpecs.forEach((spec) => {
      const panel = new THREE.Group();
      panel.position.set(spec.x, spec.y, -1.45);

      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(1.55, 0.92, 0.09),
        darkMetal
      );
      panel.add(frame);

      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(1.43, 0.8),
        screenMaterial(spec.title, spec.sub)
      );
      face.position.z = 0.05;
      panel.add(face);

      root.add(panel);
      panels.push(panel);
    });

    // Restrained blue orbital ring behind the devices.

    // Low-profile luminous platform.
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(2.45, 2.55, 0.12, 96),
      darkMetal
    );
    platform.position.set(0, -1.63, 0.15);
    root.add(platform);

    const platformRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.43, 0.025, 10, 120),
      blueMetal
    );
    platformRing.rotation.x = Math.PI / 2;
    platformRing.position.set(0, -1.55, 0.15);
    root.add(platformRing);

    // Small, subtle data nodes.
    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < 14; i++) {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.025, 10, 10),
        blueMetal
      );
      const angle = (i / 14) * Math.PI * 2;
      node.position.set(
        Math.cos(angle) * 3.15,
        Math.sin(angle) * 1.9,
        -1.2
      );
      root.add(node);
      nodes.push(node);
    }

    // Sparse background particles.
    const particles: THREE.Points[] = [];
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(180 * 3);

    for (let i = 0; i < 180; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      particlePositions[i * 3 + 2] = -2.5 - Math.random() * 2;
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleField = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0x79baff,
        size: 0.025,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      })
    );
    root.add(particleField);
    particles.push(particleField);

    // Responsive camera: keep the complete sculpture inside its viewport.
    const resize = () => {
      const width = Math.max(container.clientWidth, 280);
      const height = Math.max(container.clientHeight, 280);
      camera.aspect = width / height;

      if (width < 520) {
        camera.position.z = 13.5;
        root.scale.setScalar(0.72);
      } else if (width < 900) {
        camera.position.z = 11.8;
        root.scale.setScalar(0.88);
      } else {
        camera.position.z = 9.5;
        root.scale.setScalar(1.12);
      }

      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();

      pointerTarget.x = THREE.MathUtils.clamp(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -1,
        1
      );
      pointerTarget.y = THREE.MathUtils.clamp(
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
        -1,
        1
      );
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    let disposed = false;
    let visible = true;
    let frameId = 0;

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.01 });

    visibilityObserver.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const motion = reducedMotion ? 0 : 1;

      pointerCurrent.x = THREE.MathUtils.damp(
        pointerCurrent.x, pointerTarget.x, 3.5, delta
      );
      pointerCurrent.y = THREE.MathUtils.damp(
        pointerCurrent.y, pointerTarget.y, 3.5, delta
      );

      // The laptop stays in front and keeps its screen open.
      laptop.position.y = -0.2 + Math.sin(elapsed * 0.8) * 0.035 * motion;
      laptop.rotation.y = pointerCurrent.x * 0.09 * motion;
      laptop.rotation.x = -pointerCurrent.y * 0.035 * motion;

      phone.position.y = -0.05 + Math.sin(elapsed * 1.1 + 1) * 0.06 * motion;
      phone.rotation.y = -0.2 + pointerCurrent.x * 0.045 * motion;

      panels.forEach((panel, index) => {
        panel.position.y =
          panelSpecs[index].y + Math.sin(elapsed * 0.75 + index) * 0.045 * motion;
        panel.rotation.y = pointerCurrent.x * 0.035 * motion;
      });

      root.rotation.y = pointerCurrent.x * 0.018 * motion;
      root.rotation.x = -pointerCurrent.y * 0.012 * motion;
      platformRing.rotation.z = -elapsed * 0.045 * motion;

      nodes.forEach((node, index) => {
        node.scale.setScalar(
          0.85 + Math.sin(elapsed * 1.5 + index) * 0.2 * motion
        );
      });

      particleField.rotation.y = elapsed * 0.008 * motion;
      blueLight.intensity = 55 + Math.sin(elapsed * 1.2) * 5 * motion;

      if (visible) renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    renderer.render(scene, camera);
    frameId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            Object.values(material).forEach((value) => {
              if (value instanceof THREE.Texture) value.dispose();
            });
            material.dispose();
          });
        }
      });

      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[480px] w-full items-center justify-center overflow-visible sm:h-[660px] lg:h-[820px]"
      role="img"
      aria-label="QAZS three-dimensional laptop and mobile technology showcase"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 52% 55%, rgba(37,99,235,.22), rgba(37,99,235,.06) 42%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {failed ? (
        <Fallback />
      ) : (
        <div ref={mountRef} className="relative z-10 h-full w-full" />
      )}
    </div>
  );
}



