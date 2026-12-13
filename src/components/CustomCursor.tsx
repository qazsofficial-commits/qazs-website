import { useEffect, useRef } from 'react';

type CursorVariant =
  | 'default'
  | 'nav'
  | 'button'
  | 'card'
  | 'image'
  | 'project'
  | 'external'
  | 'text';

interface ParticleState {
  el: HTMLSpanElement | null;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

const PARTICLE_POOL_SIZE = 7;

function resolveTarget(node: EventTarget | null): {
  variant: CursorVariant;
  magnetEl: HTMLElement | null;
} {
  if (!(node instanceof Element)) {
    return { variant: 'default', magnetEl: null };
  }

  // 1. Text inputs, selects, editable fields, or explicit text zones restore system cursor
  const textEl = node.closest(
    'input, textarea, select, [contenteditable="true"], [data-cursor="text"]'
  );
  if (textEl) {
    return { variant: 'text', magnetEl: null };
  }

  // 2. Explicit data-cursor priority (closest interactive element wins)
  const explicit = node.closest<HTMLElement>('[data-cursor]');
  if (explicit) {
    const type = explicit.dataset.cursor as CursorVariant | undefined;
    if (type === 'external') {
      return { variant: 'external', magnetEl: null };
    }
    if (type === 'button') {
      return { variant: 'button', magnetEl: explicit };
    }
    if (type === 'nav') {
      return { variant: 'nav', magnetEl: null };
    }
    if (type === 'project') {
      // If user hovers a button inside a project card, still honor button or keep project VIEW
      const innerBtn = node.closest<HTMLElement>('button');
      if (innerBtn && explicit.contains(innerBtn) && innerBtn !== explicit) {
        return { variant: 'project', magnetEl: null };
      }
      return { variant: 'project', magnetEl: null };
    }
    if (type === 'image') {
      return { variant: 'image', magnetEl: null };
    }
    if (type === 'card') {
      // Allow nested buttons/links inside cards to take precedence over card spotlight
      const innerBtn = node.closest<HTMLElement>('button, [role="tab"]');
      if (innerBtn && explicit.contains(innerBtn)) {
        return { variant: 'button', magnetEl: innerBtn };
      }
      const innerLink = node.closest<HTMLElement>('a');
      if (innerLink && explicit.contains(innerLink)) {
        const href = innerLink.getAttribute('href') || '';
        const isExt =
          innerLink.getAttribute('target') === '_blank' ||
          href.startsWith('http://') ||
          href.startsWith('https://') ||
          href.startsWith('mailto:');
        return { variant: isExt ? 'external' : 'nav', magnetEl: null };
      }
      return { variant: 'card', magnetEl: null };
    }
  }

  // 3. Semantic HTML fallbacks for any element without explicit data-cursor
  const buttonEl = node.closest<HTMLElement>('button, [role="button"], [role="tab"]');
  if (buttonEl && !buttonEl.hasAttribute('disabled')) {
    return { variant: 'button', magnetEl: buttonEl };
  }

  const linkEl = node.closest<HTMLElement>('a[href]');
  if (linkEl) {
    const href = linkEl.getAttribute('href') || '';
    const isExt =
      linkEl.getAttribute('target') === '_blank' ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:');
    if (isExt) {
      return { variant: 'external', magnetEl: null };
    }
    return { variant: 'nav', magnetEl: null };
  }

  const imgEl = node.closest<HTMLElement>('img, picture, figure');
  if (imgEl) {
    return { variant: 'image', magnetEl: null };
  }

  return { variant: 'default', magnetEl: null };
}

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const finePointerMq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId = 0;
    let active = false;
    let isVisible = false;
    let isPressed = false;
    let isSelectingText = false;
    let currentVariant: CursorVariant = 'default';
    let magnetTarget: HTMLElement | null = null;

    // Position & physics state (zero React state updates)
    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let lastEmitX = -200;
    let lastEmitY = -200;
    let lastTime = performance.now();
    let rippleTimeout = 0;

    const particles: ParticleState[] = Array.from({ length: PARTICLE_POOL_SIZE }, (_, idx) => ({
      el: particlesRef.current[idx] ?? null,
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0.34,
    }));
    let nextParticleIdx = 0;

    const setCursorStateOnDom = (variant: CursorVariant) => {
      const root = rootRef.current;
      if (!root) return;
      if (root.dataset.state !== variant) {
        root.dataset.state = variant;
      }
      if (variant === 'text') {
        document.documentElement.classList.add('qazs-cursor-native');
      } else {
        document.documentElement.classList.remove('qazs-cursor-native');
      }
    };

    const setVisibleOnDom = (visible: boolean) => {
      isVisible = visible;
      if (rootRef.current) {
        rootRef.current.dataset.visible = visible ? 'true' : 'false';
      }
    };

    const emitParticle = (x: number, y: number, dx: number, dy: number) => {
      const p = particles[nextParticleIdx];
      nextParticleIdx = (nextParticleIdx + 1) % PARTICLE_POOL_SIZE;
      if (!p || !p.el) return;
      p.x = x;
      p.y = y;
      p.vx = -dx * 0.14 + (Math.random() - 0.5) * 14;
      p.vy = -dy * 0.14 + (Math.random() - 0.5) * 14;
      p.maxLife = 0.28 + Math.random() * 0.12;
      p.life = p.maxLife;
    };

    const tick = (now: number) => {
      if (!active) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Subtle magnetic attraction toward button center when hovering a button
      let targetRingX = mouseX;
      let targetRingY = mouseY;
      if (currentVariant === 'button' && magnetTarget && magnetTarget.isConnected) {
        const rect = magnetTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const pullX = Math.max(-12, Math.min(12, (cx - mouseX) * 0.22));
        const pullY = Math.max(-9, Math.min(9, (cy - mouseY) * 0.22));
        targetRingX = mouseX + pullX;
        targetRingY = mouseY + pullY;
      }

      // Smooth frame-rate independent trailing ring
      const followLambda = currentVariant === 'card' ? 11 : currentVariant === 'button' ? 16 : 13.5;
      const alpha = 1 - Math.exp(-followLambda * dt);
      ringX += (targetRingX - ringX) * alpha;
      ringY += (targetRingY - ringY) * alpha;

      const dotEl = dotRef.current;
      const ringEl = ringRef.current;

      if (dotEl) {
        const dotScale = isPressed ? 0.72 : 1;
        dotEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      if (ringEl) {
        const pressScale = isPressed ? 0.86 : 1;
        ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
      }

      // Update sparse particle trail
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p.el) continue;
        if (p.life > 0) {
          p.life -= dt;
          if (p.life <= 0) {
            p.life = 0;
            p.el.style.opacity = '0';
          } else {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            const ratio = p.life / p.maxLife;
            p.el.style.opacity = String((ratio * 0.62).toFixed(3));
            p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${(0.45 + ratio * 0.55).toFixed(3)})`;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        if (active) disableCursor();
        return;
      }

      if (!isVisible) {
        ringX = e.clientX;
        ringY = e.clientY;
        lastEmitX = e.clientX;
        lastEmitY = e.clientY;
        setVisibleOnDom(true);
      }

      mouseX = e.clientX;
      mouseY = e.clientY;

      // Restore system cursor during active text selection drag
      const selection = window.getSelection();
      const hasActiveSelection = Boolean(selection && !selection.isCollapsed && isPressed);

      if (hasActiveSelection || isSelectingText) {
        currentVariant = 'text';
        magnetTarget = null;
        setCursorStateOnDom('text');
        return;
      }

      const resolved = resolveTarget(e.target);
      currentVariant = resolved.variant;
      magnetTarget = resolved.magnetEl;
      setCursorStateOnDom(currentVariant);

      // Emit tiny electric-blue particle sparingly when moving across open background/cards
      if (currentVariant === 'default' || currentVariant === 'nav') {
        const dx = mouseX - lastEmitX;
        const dy = mouseY - lastEmitY;
        const distSq = dx * dx + dy * dy;
        if (distSq > 950) {
          emitParticle(mouseX, mouseY, dx, dy);
          lastEmitX = mouseX;
          lastEmitY = mouseY;
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      isPressed = true;

      // Detect if user begins dragging over selectable prose (non-interactive text)
      const target = e.target;
      if (target instanceof Element) {
        const isInteractive = Boolean(
          target.closest('button, a, [role="button"], [role="tab"], [data-cursor="project"]')
        );
        const isTextNodeContainer = Boolean(
          target.closest('p, li, td, th, h1, h2, h3, h4, span, label, input, textarea')
        );
        if (!isInteractive && isTextNodeContainer) {
          isSelectingText = false;
        }
      }

      if (currentVariant !== 'text' && rippleRef.current) {
        const ripple = rippleRef.current;
        ripple.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        ripple.classList.remove('qazs-cursor-ripple-active');
        void ripple.offsetWidth;
        ripple.classList.add('qazs-cursor-ripple-active');
        window.clearTimeout(rippleTimeout);
        rippleTimeout = window.setTimeout(() => {
          ripple.classList.remove('qazs-cursor-ripple-active');
        }, 380);
      }
    };

    const handlePointerUp = () => {
      isPressed = false;
      isSelectingText = false;
    };

    const handleSelectionChange = () => {
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) {
        isSelectingText = true;
        currentVariant = 'text';
        setCursorStateOnDom('text');
      } else if (isSelectingText) {
        isSelectingText = false;
      }
    };

    const handleMouseLeaveWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        setVisibleOnDom(false);
      }
    };

    const handleWindowBlur = () => {
      isPressed = false;
      isSelectingText = false;
      setVisibleOnDom(false);
    };

    const enableCursor = () => {
      if (active) return;
      active = true;
      document.documentElement.classList.add('qazs-custom-cursor-active');
      document.documentElement.classList.remove('qazs-cursor-native');
      setCursorStateOnDom('default');

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      document.addEventListener('selectionchange', handleSelectionChange);
      document.addEventListener('mouseout', handleMouseLeaveWindow);
      window.addEventListener('blur', handleWindowBlur);

      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const disableCursor = () => {
      if (!active) return;
      active = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(rippleTimeout);
      document.documentElement.classList.remove('qazs-custom-cursor-active');
      document.documentElement.classList.remove('qazs-cursor-native');
      setVisibleOnDom(false);

      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('mouseout', handleMouseLeaveWindow);
      window.removeEventListener('blur', handleWindowBlur);
    };

    const evaluateCapability = () => {
      if (finePointerMq.matches && !reducedMotionMq.matches) {
        enableCursor();
      } else {
        disableCursor();
      }
    };

    evaluateCapability();
    finePointerMq.addEventListener('change', evaluateCapability);
    reducedMotionMq.addEventListener('change', evaluateCapability);

    return () => {
      finePointerMq.removeEventListener('change', evaluateCapability);
      reducedMotionMq.removeEventListener('change', evaluateCapability);
      disableCursor();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-state="default"
      data-visible="false"
      aria-hidden="true"
      className="qazs-cursor-root pointer-events-none fixed inset-0 z-[100] overflow-hidden select-none"
    >
      {/* Sparse blue micro-particle trail */}
      {Array.from({ length: PARTICLE_POOL_SIZE }).map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            particlesRef.current[idx] = el;
          }}
          className="qazs-cursor-particle"
        />
      ))}

      {/* Click feedback ripple */}
      <div ref={rippleRef} className="qazs-cursor-ripple" />

      {/* Smooth trailing interactive ring / spotlight / badge */}
      <div ref={ringRef} className="qazs-cursor-ring">
        <span className="qazs-cursor-view-label">VIEW</span>
        <svg
          className="qazs-cursor-ext-arrow"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Exact-position glowing electric-blue core dot */}
      <div ref={dotRef} className="qazs-cursor-dot" />
    </div>
  );
}
