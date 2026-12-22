import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

function SpaceOrbitCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = false;
    let bgStars = [];
    let galaxyParticles = [];

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

    // Pre-render soft glow sprites once for 60fps performance
    const makeGlowSprite = (innerColor, midColor) => {
      const c = document.createElement('canvas');
      c.width = 32;
      c.height = 32;
      const gctx = c.getContext('2d');
      const grad = gctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.28, midColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 32, 32);
      return c;
    };

    const sprites = {
      white: makeGlowSprite('rgba(255,255,255,1)', 'rgba(236,253,245,0.48)'),
      mint: makeGlowSprite('rgba(236,253,245,1)', 'rgba(110,231,183,0.48)'),
      emerald: makeGlowSprite('rgba(209,250,229,1)', 'rgba(16,185,129,0.45)'),
      deepGreen: makeGlowSprite('rgba(167,243,208,1)', 'rgba(5,150,105,0.42)'),
    };

    function buildGalaxy() {
      const isSmall = width < 640;
      const bgCount = isSmall
        ? 85
        : Math.min(240, Math.max(120, Math.floor((width * height) / 6500)));
      bgStars = Array.from({ length: bgCount }, () => {
        const roll = Math.random();
        const sprite =
          roll > 0.82 ? sprites.emerald : roll > 0.65 ? sprites.mint : sprites.white;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.5,
          flare: Math.random() > 0.91,
          depth: 0.25 + Math.random() * 0.95,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.015 + Math.random() * 0.025,
          sprite,
        };
      });

      // Build 3D logarithmic spiral galaxy (lighter count on mobile for 60fps battery efficiency)
      const count = isSmall ? 460 : 1150;
      const arms = 2;
      galaxyParticles = Array.from({ length: count }, (_, i) => {
        const isCore = i < 200;
        const t = isCore ? Math.pow(Math.random(), 2.2) * 0.22 : 0.08 + Math.pow(Math.random(), 0.82) * 0.92;
        const radius = t * 440;
        const armIndex = i % arms;
        const spinAngle = t * 4.6;
        const armAngle = (armIndex / arms) * Math.PI * 2;
        const scatter = (Math.random() - 0.5) * (isCore ? 1.8 : 0.52 + t * 0.48);
        const angle = armAngle + spinAngle + scatter;
        const radialJitter = (Math.random() - 0.5) * (isCore ? 24 : 38 * t + 10);
        const rFinal = Math.max(2, radius + radialJitter);
        const yHeight = (Math.random() - 0.5) * (isCore ? 26 : 14 * (1 - t * 0.6));

        let sprite = sprites.white;
        if (t < 0.24) sprite = Math.random() > 0.35 ? sprites.white : sprites.mint;
        else if (t < 0.58) sprite = Math.random() > 0.4 ? sprites.mint : sprites.emerald;
        else sprite = Math.random() > 0.35 ? sprites.emerald : sprites.deepGreen;

        return {
          baseAngle: angle,
          radius: rFinal,
          y: yHeight,
          size: isCore ? 2.2 + Math.random() * 3.2 : 1.4 + Math.random() * 2.8,
          alpha: isCore ? 0.65 + Math.random() * 0.35 : 0.35 + Math.random() * 0.65,
          sprite,
        };
      });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGalaxy();
    }

    function draw(now) {
      if (!isVisible) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(draw);

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // Deep outer space backdrop
      ctx.fillStyle = '#040407';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5 + pointer.x * 42;
      const cy = height * 0.52 + pointer.y * 30;
      const scale = Math.min(1.18, Math.max(0.58, width / 1080));

      // Soft emerald-white spiral nebula haze behind galaxy
      const outerHaze = ctx.createRadialGradient(cx, cy, 10, cx, cy, 420 * scale);
      outerHaze.addColorStop(0, 'rgba(236, 253, 245, 0.22)');
      outerHaze.addColorStop(0.28, 'rgba(16, 185, 129, 0.14)');
      outerHaze.addColorStop(0.6, 'rgba(5, 150, 105, 0.07)');
      outerHaze.addColorStop(1, 'rgba(4, 4, 7, 0)');
      ctx.fillStyle = outerHaze;
      ctx.fillRect(0, 0, width, height);

      // Background twinkling stars with cursor parallax
      for (let i = 0; i < bgStars.length; i++) {
        const s = bgStars[i];
        if (!prefersReduced) s.phase += s.twinkleSpeed;
        const alpha = 0.28 + ((Math.sin(s.phase) + 1) * 0.5) * 0.72;
        let sx = s.x + pointer.x * 60 * s.depth;
        let sy = s.y + pointer.y * 44 * s.depth;
        sx = ((sx % width) + width) % width;
        sy = ((sy % height) + height) % height;

        ctx.globalAlpha = alpha;
        const d = s.r * (s.flare ? 8 : 4.2);
        ctx.drawImage(s.sprite, sx - d * 0.5, sy - d * 0.5, d, d);

        if (s.flare) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.45).toFixed(2)})`;
          ctx.lineWidth = 0.8;
          const fl = s.r * 5.5;
          ctx.beginPath();
          ctx.moveTo(sx - fl, sy);
          ctx.lineTo(sx + fl, sy);
          ctx.moveTo(sx, sy - fl);
          ctx.lineTo(sx, sy + fl);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // 3D tilted spiral galaxy projection (interactive with cursor)
      const spin = prefersReduced ? 0 : now * 0.00008;
      const pitch = 0.58 + pointer.y * 0.22; // tilted ~33 deg + cursor tilt
      const roll = -0.24 + pointer.x * 0.14; // diagonal galaxy angle
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      const cosRoll = Math.cos(roll);
      const sinRoll = Math.sin(roll);
      const fov = 820 * scale;

      for (let i = 0; i < galaxyParticles.length; i++) {
        const p = galaxyParticles[i];
        const a = p.baseAngle + spin;
        const r = p.radius * scale;
        const ox = Math.cos(a) * r;
        const oz = Math.sin(a) * r;
        const oy = p.y * scale;

        const ty = oy * cosPitch - oz * sinPitch;
        const tz = oy * sinPitch + oz * cosPitch;
        const rx = ox * cosRoll - ty * sinRoll;
        const ry = ox * sinRoll + ty * cosRoll;

        const persp = fov / (fov + tz);
        const sx = cx + rx * persp;
        const sy = cy + ry * persp;
        const drawSize = p.size * scale * persp * 2.6;
        const depthFade = Math.max(0.28, Math.min(1, 0.72 + (-tz / (360 * scale)) * 0.32));

        ctx.globalAlpha = p.alpha * depthFade;
        ctx.drawImage(p.sprite, sx - drawSize * 0.5, sy - drawSize * 0.5, drawSize, drawSize);
      }

      // Luminous emerald-white galactic core
      ctx.globalAlpha = 0.95;
      const coreSize = 96 * scale;
      ctx.drawImage(sprites.mint, cx - coreSize * 0.5, cy - coreSize * 0.5, coreSize, coreSize);
      const coreInner = 46 * scale;
      ctx.drawImage(sprites.white, cx - coreInner * 0.5, cy - coreInner * 0.5, coreInner, coreInner);
      ctx.globalAlpha = 1;
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(draw);
        }
      },
      { rootMargin: '180px 0px' }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    resize();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}

const SCOPES = [
  'Full-Stack Web App',
  'UI/UX & Design',
  'Data Pipeline / ETL',
  'IT Systems & Simulation',
];

const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: (Math.sin(i * 1.9) * 220).toFixed(0),
  y: (Math.cos(i * 2.3) * 160 - 40).toFixed(0),
  rot: (i * 47) % 360,
  color: i % 3 === 0 ? '#10b981' : i % 3 === 1 ? '#f4f4f5' : '#6ee7b7',
}));

export default function ResumeSection({ profile, resumeUrl, onToast }) {
  const prefersReduced = useReducedMotion();
  const [torn, setTorn] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Direct Inquiry form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [timeline, setTimeline] = useState('1-2 Months');
  const [scope, setScope] = useState(SCOPES[0]);
  const [brief, setBrief] = useState('');
  const [copied, setCopied] = useState(false);

  // Drag motion values for tearable stub
  const stubX = useMotionValue(0);
  const stubY = useMotionValue(0);
  const stubRotate = useTransform(stubX, [0, 120], [0, 16]);
  const perfGlow = useTransform(stubX, [0, 75], [0.25, 1]);

  const triggerTear = () => {
    setTorn(true);
    setShowConfetti(true);
    setTimeout(() => setModalOpen(true), 260);
    setTimeout(() => setShowConfetti(false), 1300);
  };

  const handleStubDragEnd = (_, info) => {
    if (info.offset.x > 65 || info.offset.y > 55 || info.velocity.x > 320) {
      triggerTear();
    }
  };

  const handleResetTicket = () => {
    stubX.set(0);
    stubY.set(0);
    setTorn(false);
  };

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [modalOpen]);

  const readinessCount =
    (name.trim() ? 1 : 0) +
    (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? 1 : 0) +
    (scope ? 1 : 0) +
    (brief.trim().length >= 8 ? 1 : 0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmitInquiry = (e) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || brief.trim().length < 8) {
      onToast?.('Please complete all required fields.');
      return;
    }
    const subject = encodeURIComponent(`[${scope}] Project Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nCompany/Team: ${company.trim() || '-'}\nTimeline: ${timeline}\nScope: ${scope}\n\n${brief.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onToast?.('Opening your email client...');
    setModalOpen(false);
  };

  return (
    <section
      id="resume"
      className="relative overflow-x-clip bg-[#050508] py-[clamp(80px,13vw,165px)] text-zinc-100"
    >
      {/* Interactive Dotted-Light Space & Orbiting Planets Background */}
      <SpaceOrbitCanvas />

      <div className="container-editorial relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col items-center"
        >
          <span className="mb-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-zinc-400">
            READY TO COLLABORATE?
          </span>
          <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.03em] text-zinc-100">
            Let&apos;s build your next
            <br />
            <span className="serif-italic">digital product</span> together.
          </h2>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218]/90 px-3.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-zinc-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>DRAG &amp; TEAR THE STUB TO SEND A DIRECT MESSAGE</span>
          </div>
        </motion.div>

        {/* Interactive Tearable Ticket Pass */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative my-4 flex w-full max-w-[490px] items-stretch justify-center select-none"
        >
          {/* Main Left Ticket Body */}
          <div className="relative flex w-[61%] flex-col justify-between overflow-hidden rounded-l-2xl border border-r-0 border-white/15 bg-gradient-to-br from-[#191920] via-[#121217] to-[#0c0c10] p-3.5 text-left text-zinc-100 shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:w-[66%] sm:p-5">
            {/* Subtle 3D geometric ambient shapes inside ticket */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-8 h-28 w-28 rounded-full border-[10px] border-white/[0.06] shadow-[inset_0_0_24px_rgba(16,185,129,0.16)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 top-12 h-20 w-20 rotate-12 rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-400/10 to-transparent"
            />

            <div className="relative z-10 flex items-start justify-between gap-2 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-zinc-400">
              <div>
                <div>{profile.collection}</div>
                <div>{profile.username}</div>
              </div>
              <div className="text-right">
                <div>INFORMATICS</div>
                <div>UNSIL · ID</div>
              </div>
            </div>

            <div className="relative z-10 my-9 h-12" />

            <div className="relative z-10">
              <div className="font-serif text-[clamp(1.35rem,3vw,1.8rem)] italic leading-tight text-white">
                {profile.name}
              </div>
              <div className="mt-1.5 flex items-end justify-between gap-2 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-zinc-400">
                <span>PROJECT COLLABORATION PASS</span>
                <span className="text-right">TASIKMALAYA, ID</span>
              </div>
            </div>
          </div>

          {/* Perforated Tear Line with Top & Bottom Semicircle Notches */}
          <div className="relative z-20 flex w-0 flex-col items-center justify-between">
            <span className="-mt-2.5 h-5 w-5 rounded-full border border-white/15 bg-[var(--bg)]" />
            <motion.span
              style={{ opacity: perfGlow }}
              className="my-1 w-px flex-1 border-l border-dashed border-emerald-400/70"
            />
            <span className="-mb-2.5 h-5 w-5 rounded-full border border-white/15 bg-[var(--bg)]" />
          </div>

          {/* Tearable Right Stub ("Admit One") */}
          <AnimatePresence mode="wait">
            {!torn ? (
              <motion.div
                key="stub-intact"
                drag={prefersReduced ? false : true}
                dragConstraints={{ left: 0, right: 160, top: -30, bottom: 110 }}
                dragElastic={0.35}
                dragSnapToOrigin
                onDragEnd={handleStubDragEnd}
                onTap={() => triggerTear()}
                style={{
                  x: stubX,
                  y: stubY,
                  rotate: prefersReduced ? 0 : stubRotate,
                }}
                whileHover={prefersReduced ? undefined : { x: 6, rotate: 2 }}
                whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerTear();
                  }
                }}
                aria-label="Drag or click stub to tear ticket and send a direct message"
                className="relative flex w-[39%] cursor-grab touch-none flex-col justify-between overflow-hidden rounded-r-2xl border border-l-0 border-white/15 bg-gradient-to-b from-[#1e1e26] to-[#121217] p-3 text-left text-zinc-100 shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:w-[34%] sm:p-4"
              >
                <div className="flex items-start justify-between gap-1 font-mono text-[0.54rem] uppercase tracking-[0.1em] text-zinc-400 sm:text-[0.55rem] sm:tracking-[0.12em]">
                  <span>
                    DIRECT
                    <br />
                    PASS
                  </span>
                  <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 text-[0.5rem] text-emerald-300">
                    OPEN
                  </span>
                </div>

                <div className="my-3 sm:my-4">
                  <div className="font-serif text-[1.08rem] italic leading-tight text-white sm:text-[1.2rem]">
                    Admit One
                  </div>
                  <div className="mt-1 font-mono text-[0.55rem] leading-snug text-zinc-400 sm:text-[0.58rem]">
                    IT Junior, Data Eng &amp; UI/UX
                  </div>
                </div>

                <div>
                  {/* Mini Barcode */}
                  <div className="mb-1.5 flex h-4 items-stretch gap-[2px] opacity-70" aria-hidden="true">
                    {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1].map((w, i) => (
                      <span
                        key={i}
                        style={{ width: `${w * 1.5}px` }}
                        className="bg-zinc-300"
                      />
                    ))}
                  </div>
                  <div className="font-mono text-[0.5rem] text-zinc-400 sm:text-[0.54rem]">← Tear Stub · DA-2026</div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="stub-torn"
                initial={{ x: 24, y: 12, rotate: 12, opacity: 1 }}
                animate={{ x: 140, y: 110, rotate: 32, opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none flex w-[39%] flex-col justify-between rounded-r-2xl border border-l-0 border-white/15 bg-[#191920] p-3 text-left text-zinc-100 sm:w-[34%] sm:p-4"
              >
                <div className="font-serif text-lg italic text-white">Admit One</div>
                <div className="font-mono text-[0.55rem] text-emerald-300">Torn ✓</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Confetti Sparkle Burst on Tear */}
          <AnimatePresence>
            {showConfetti &&
              !prefersReduced &&
              CONFETTI.map((c) => (
                <motion.span
                  key={c.id}
                  initial={{ opacity: 1, x: 120, y: 60, scale: 0.4, rotate: 0 }}
                  animate={{
                    opacity: 0,
                    x: 120 + Number(c.x),
                    y: 60 + Number(c.y),
                    scale: 1,
                    rotate: c.rot,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  style={{ backgroundColor: c.color }}
                  className="pointer-events-none absolute z-30 h-1.5 w-1.5 rounded-sm"
                />
              ))}
          </AnimatePresence>
        </motion.div>

        {torn && (
          <button
            type="button"
            onClick={handleResetTicket}
            className="mb-2 font-mono text-[0.68rem] text-[var(--text-muted)] underline-offset-4 hover:text-[var(--text)] hover:underline"
          >
            Reset ticket stub
          </button>
        )}

        {/* Bottom Pill Action Row */}
        <div className="mt-6 flex w-full max-w-[490px] flex-col items-stretch justify-center gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-[#121218]/90 px-4 py-2.5 font-mono text-[0.72rem] text-zinc-100 backdrop-blur-md transition-colors hover:border-white sm:px-5 sm:text-[0.76rem]"
          >
            <span className="truncate">{profile.email}</span>
            <span aria-hidden="true" className="shrink-0">↗</span>
          </a>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setModalOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[0.82rem] font-medium text-zinc-950 transition-opacity hover:opacity-90 sm:text-[0.8rem]"
          >
            <span>Send Interactive Message</span>
            <span aria-hidden="true">→</span>
          </motion.button>

          <a
            href={resumeUrl}
            download
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-4 py-2.5 font-mono text-[0.74rem] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            View Resume
          </a>
        </div>
      </div>

      {/* Direct Inquiry Card Modal (revealed after tearing stub or clicking Send Interactive Message) */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiryModalTitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
            className="fixed inset-0 z-[900] grid place-items-center bg-black/65 p-2.5 backdrop-blur-md sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="no-scrollbar relative grid max-h-[92dvh] w-full max-w-[780px] grid-cols-1 overflow-y-auto overscroll-contain rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-left shadow-[var(--shadow-lg)] md:grid-cols-[0.88fr_1.12fr]"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close inquiry modal"
                className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] sm:right-4 sm:top-4 sm:h-8 sm:w-8"
              >
                ✕
              </button>

              {/* Left Info Panel */}
              <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] bg-[var(--bg-subtle)]/55 p-5 sm:gap-6 sm:p-7 md:border-b-0 md:border-r">
                <div>
                  <div className="mono-label mb-2">DIRECT INQUIRY</div>
                  <h3
                    id="inquiryModalTitle"
                    className="mb-3 text-[1.95rem] font-normal leading-tight tracking-[-0.02em]"
                  >
                    Start a <span className="serif-italic">conversation.</span>
                  </h3>
                  <p className="text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                    Share your project goals, internship opportunity, or data &amp; UI/UX needs.
                    Every inquiry goes directly to{' '}
                    <span className="font-medium text-[var(--text)]">{profile.email}</span>.
                  </p>
                </div>

                <div className="grid gap-2.5 font-mono text-[0.7rem] text-[var(--text-secondary)]">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                    <span className="truncate">{profile.email}</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 text-[0.65rem] text-[var(--accent)] hover:underline"
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="px-1">{profile.location}</div>
                  <div className="px-1 text-[var(--text-muted)]">
                    Replies within 24 hours · UTC+7
                  </div>
                </div>

                <div className="border-t border-[var(--border)] pt-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[0.64rem] text-[var(--text-muted)]">
                    <span>BRIEF READINESS</span>
                    <span>
                      {String(readinessCount).padStart(2, '0')} / 04
                    </span>
                  </div>
                  <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
                    <div
                      className="h-full bg-[var(--accent)] transition-all duration-300"
                      style={{ width: `${(readinessCount / 4) * 100}%` }}
                    />
                  </div>
                  <div className="flex gap-3 font-mono text-[0.68rem] text-[var(--text-muted)]">
                    {profile.socials.slice(0, 2).map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--text)]"
                      >
                        {s.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Form Panel */}
              <form onSubmit={handleSubmitInquiry} className="grid gap-4 p-5 sm:p-7">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="grid gap-1">
                    <label className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      required
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5 text-base focus:border-[var(--text)] focus:outline-none sm:py-2 sm:text-[0.84rem]"
                    />
                  </div>
                  <div className="grid gap-1">
                    <label className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      required
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5 text-base focus:border-[var(--text)] focus:outline-none sm:py-2 sm:text-[0.84rem]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="grid gap-1">
                    <label className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      COMPANY / TEAM
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Studio, Startup or Self"
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5 text-base focus:border-[var(--text)] focus:outline-none sm:py-2 sm:text-[0.84rem]"
                    />
                  </div>
                  <div className="grid gap-1">
                    <label className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      TARGET TIMELINE
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5 text-base focus:border-[var(--text)] focus:outline-none sm:py-2 sm:text-[0.84rem]"
                    >
                      <option value="1-2 Months">1–2 Months</option>
                      <option value="2-4 Weeks">2–4 Weeks</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-1.5">
                  <label className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    PROJECT SCOPE
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {SCOPES.map((sc) => {
                      const active = sc === scope;
                      return (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => setScope(sc)}
                          className={`min-h-[36px] rounded-full border px-3 py-1.5 text-[0.74rem] transition-colors sm:min-h-0 sm:py-1 sm:text-[0.72rem] ${
                            active
                              ? 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-text)]'
                              : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text)]'
                          }`}
                        >
                          {sc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-1">
                  <div className="flex items-center justify-between font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    <span>PROJECT BRIEF / MESSAGE *</span>
                    <span>{brief.length} / 1000</span>
                  </div>
                  <textarea
                    rows={4}
                    maxLength={1000}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share what you are building, key deliverables, or collaboration details..."
                    required
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5 text-base focus:border-[var(--text)] focus:outline-none sm:py-2 sm:text-[0.84rem]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-[0.64rem] text-[var(--text-muted)]">
                    * Required fields
                  </span>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 sm:w-auto sm:text-[0.8rem]"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
