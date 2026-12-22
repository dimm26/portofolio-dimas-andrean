import { useEffect, useRef } from 'react';

export default function MatrixCanvas({ theme, overdrive }) {
  const canvasRef = useRef(null);
  const overdriveRef = useRef(overdrive);
  const themeRef = useRef(theme);

  useEffect(() => {
    overdriveRef.current = overdrive;
  }, [overdrive]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@*+-/<>[]{}():;,.';
    const fontSize = 11;
    let cellW = 18;
    let cellH = 20;

    let cols = 0;
    let rows = 0;
    let cells = [];
    let width = 0;
    let height = 0;
    let rafId = null;
    let lastFrame = 0;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    function buildGrid() {
      cellW = width < 640 ? 22 : 18;
      cellH = width < 640 ? 24 : 20;
      cols = Math.max(1, Math.ceil(width / cellW));
      rows = Math.max(1, Math.ceil(height / cellH));
      cells = Array.from({ length: cols * rows }, () => ({
        char: chars[Math.floor(Math.random() * chars.length)],
        phase: Math.random() * Math.PI * 2,
        speed: 0.038 + Math.random() * 0.055,
        visible: Math.random() > 0.16,
        bright: Math.random() > 0.82,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
    }

    function getBaseRGB() {
      if (overdriveRef.current) return '16, 185, 129';
      return themeRef.current === 'dark' ? '244, 244, 245' : '24, 24, 27';
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';
      const rgb = getBaseRGB();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = cells[r * cols + c];
          if (!cell?.visible) continue;
          ctx.fillStyle = `rgba(${rgb}, ${cell.bright ? 0.14 : 0.06})`;
          ctx.fillText(cell.char, c * cellW + 3, r * cellH + 3);
        }
      }
    }

    function drawFrame(now) {
      if (!isVisible) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(drawFrame);
      const isOverdrive = overdriveRef.current;
      const interval = isOverdrive ? 28 : 38;
      if (now - lastFrame < interval) return;
      lastFrame = now;

      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';

      const rgb = getBaseRGB();
      const baseMax = isOverdrive ? 0.5 : themeRef.current === 'dark' ? 0.22 : 0.24;
      const timeSec = now * 0.0018;

      for (let r = 0; r < rows; r++) {
        const baseY = r * cellH;
        for (let c = 0; c < cols; c++) {
          const cell = cells[r * cols + c];
          if (!cell?.visible) continue;

          cell.phase += isOverdrive ? cell.speed * 2.2 : cell.speed;
          if (Math.random() < (isOverdrive ? 0.09 : 0.045)) {
            cell.char = chars[Math.floor(Math.random() * chars.length)];
          }

          const wave = (Math.sin(cell.phase + r * 0.18 - timeSec) + 1) * 0.5;
          let alpha = (cell.bright ? 0.09 : 0.025) + wave * baseMax;
          let x = c * cellW + 3;
          let y = baseY + 3;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 135) {
              const factor = 1 - dist / 135;
              x += (dx / (dist || 1)) * factor * 7;
              y += (dy / (dist || 1)) * factor * 7;
              alpha = Math.min(0.68, alpha + factor * 0.42);
            }
          }

          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.fillText(cell.char, x, y);
        }
      }
    }

    const onResize = () => {
      resize();
      if (prefersReducedMotion) drawStatic();
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion && !rafId) {
          rafId = requestAnimationFrame(drawFrame);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    resize();

    if (prefersReducedMotion) {
      drawStatic();
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-canvas-mask pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
