import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

const SPARKLES = [
  { x: -115, y: -128, size: 4, delay: 0 },
  { x: 118, y: -114, size: 3, delay: 0.4 },
  { x: -92, y: -42, size: 3.5, delay: 0.8 },
  { x: 108, y: -36, size: 4, delay: 1.2 },
  { x: 0, y: -156, size: 3, delay: 0.6 },
];

export default function CredentialsSection({ items }) {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [folderOpen, setFolderOpen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [proximity, setProximity] = useState(0); // 0..1 as cursor approaches folder
  const [isMobile, setIsMobile] = useState(false);
  const folderStageRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Smooth 3D cursor tilt + specular light tracking for the folder
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const smoothX = useSpring(rawX, { stiffness: 200, damping: 22 });
  const smoothY = useSpring(rawY, { stiffness: 200, damping: 22 });

  const folderRotateY = useTransform(smoothX, [0, 1], [-16, 16]);
  const folderRotateX = useTransform(smoothY, [0, 1], [14, -14]);
  const folderGlare = useTransform([smoothX, smoothY], ([px, py]) => {
    const gx = Math.round(px * 100);
    const gy = Math.round(py * 100);
    return `radial-gradient(circle at ${gx}% ${gy}%, rgba(110, 231, 183, 0.28) 0%, rgba(255, 255, 255, 0.12) 32%, transparent 68%)`;
  });

  const handleStageMove = (e) => {
    if (prefersReduced || e.pointerType === 'touch' || !folderStageRef.current) return;
    const rect = folderStageRef.current.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    rawX.set(nx);
    rawY.set(ny);

    // Distance from folder center (approx lower-center of stage)
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.72;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    const prox = Math.max(0, Math.min(1, 1 - dist / 210));
    setProximity(prox);
  };

  const handleStageLeave = () => {
    setFolderOpen(false);
    setProximity(0);
    rawX.set(0.5);
    rawY.set(0.5);
  };

  const total = items.length;
  const activeItem = items[activeIdx] || items[0];

  useEffect(() => {
    if (!autoPlay || folderOpen || prefersReduced) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 4800);
    return () => clearInterval(id);
  }, [autoPlay, folderOpen, prefersReduced, total]);

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const glowIntensity = folderOpen ? 1 : proximity;

  return (
    <section id="credentials" className="overflow-x-clip py-[clamp(72px,11vw,140px)]">
      <div className="container-editorial">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-[clamp(48px,7vw,80px)] flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <span className="mono-label">CLIENTS, TEAMMATES &amp; COLLABORATORS</span>
            <h2 className="mt-2.5 text-[clamp(2.2rem,4.6vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.03em]">
              Trusted by <span className="serif-italic">clients, teammates &amp; more</span>
            </h2>
          </div>

          <p className="max-w-[340px] font-mono text-[0.72rem] leading-relaxed text-[var(--text-muted)] md:text-right">
            Explore the interactive dossier or let the carousel cycle through perspectives from
            teammates, leads, and clients.
          </p>
        </motion.div>

        {/* 2-Column Interactive 3D Dossier + Carousel */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          {/* Left: 3D Folder + Proximity Glow + Floating Draggable Notes */}
          <div className="flex flex-col items-center">
            <div
              ref={folderStageRef}
              onPointerMove={handleStageMove}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') setFolderOpen(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'touch') handleStageLeave();
              }}
              className="relative flex h-[320px] w-full max-w-[340px] items-end justify-center pb-5 pt-10 [perspective:1100px] sm:h-[295px]"
            >
              {/* Reactive Ambient Glow Aura (brightens as cursor approaches folder) */}
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: 0.25 + glowIntensity * 0.75,
                  scale: 0.92 + glowIntensity * 0.16,
                }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none absolute inset-x-4 bottom-0 h-52 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(16,185,129,0.28) 0%, rgba(110,231,183,0.10) 42%, transparent 72%)',
                }}
              />

              {/* Subtle Orbiting Light Sparkles near Folder */}
              {!prefersReduced &&
                SPARKLES.map((sp, i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    animate={{
                      opacity: glowIntensity > 0.15 ? [0.2, 0.95, 0.2] : 0.08,
                      scale: glowIntensity > 0.15 ? [0.8, 1.35, 0.8] : 0.7,
                      y: [sp.y, sp.y - 8, sp.y],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      delay: sp.delay,
                      ease: 'easeInOut',
                    }}
                    style={{
                      left: '50%',
                      bottom: '18px',
                      x: sp.x,
                      width: sp.size,
                      height: sp.size,
                      boxShadow: '0 0 10px 2px rgba(110, 231, 183, 0.8)',
                    }}
                    className="pointer-events-none absolute z-10 rounded-full bg-emerald-300"
                  />
                ))}

              {/* Floating Draggable Note Pills */}
              <div className="pointer-events-none absolute inset-x-0 bottom-[114px] z-30 flex justify-center">
                {items.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      drag={folderOpen}
                      dragSnapToOrigin
                      dragElastic={0.35}
                      whileDrag={{ scale: 1.06, zIndex: 40, cursor: 'grabbing' }}
                      whileHover={{ scale: 1.05, zIndex: 35 }}
                      whileTap={{ scale: 0.97 }}
                      initial={false}
                      animate={
                        folderOpen
                          ? {
                              x: isMobile ? item.pos.x * 0.72 : item.pos.x,
                              y: isMobile ? item.pos.y * 0.88 : item.pos.y,
                              rotate: item.pos.rotate,
                              opacity: 1,
                              scale: 1,
                            }
                          : {
                              x: 0,
                              y: 26,
                              rotate: 0,
                              opacity: 0,
                              scale: 0.72,
                            }
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                        delay: folderOpen ? idx * 0.03 : 0,
                      }}
                      onClick={() => setActiveIdx(idx)}
                      style={{ pointerEvents: folderOpen ? 'auto' : 'none' }}
                      className={`absolute max-w-[165px] cursor-grab truncate whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono text-[0.66rem] shadow-[0_10px_25px_rgba(0,0,0,0.45)] transition-colors sm:max-w-none sm:text-[0.68rem] ${
                        isActive
                          ? 'z-30 border-white bg-white font-semibold text-zinc-950'
                          : 'border-white/15 bg-[#1b1b22] text-zinc-200 hover:border-emerald-400/50'
                      }`}
                    >
                      {item.tag}
                    </motion.button>
                  );
                })}
              </div>

              {/* 3D Layered Folder Assembly */}
              <motion.button
                type="button"
                onClick={() => setFolderOpen((o) => !o)}
                aria-expanded={folderOpen}
                aria-label="Toggle Trust & Feedback 3D dossier folder"
                style={{
                  rotateX: prefersReduced ? 0 : folderRotateX,
                  rotateY: prefersReduced ? 0 : folderRotateY,
                  transformStyle: 'preserve-3d',
                }}
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                className="relative z-20 h-[132px] w-[206px] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {/* Floor contact shadow */}
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(-24px)' }}
                  className="pointer-events-none absolute -bottom-3 inset-x-3 h-5 rounded-full bg-black/70 blur-md"
                />

                {/* Folder Back Tab (pushed back in Z) */}
                <div
                  style={{ transform: 'translateZ(-14px)' }}
                  className="absolute -top-3.5 left-0 h-6 w-22 rounded-t-xl border border-b-0 border-white/20 bg-gradient-to-b from-[#23232c] to-[#17171d]"
                />

                {/* Folder Back Cover (pushed back in Z) */}
                <div
                  style={{ transform: 'translateZ(-14px)' }}
                  className="absolute inset-0 rounded-xl border border-white/15 bg-[#121217] shadow-[0_24px_54px_rgba(0,0,0,0.75)]"
                />

                {/* Back Paper Sheet */}
                <motion.div
                  animate={{
                    y: folderOpen ? -30 : 4,
                    rotateZ: folderOpen ? -2 : 0,
                    z: -4,
                  }}
                  transition={{ type: 'spring', stiffness: 250, damping: 22 }}
                  className="absolute inset-x-3.5 top-3 h-24 rounded-lg border border-white/30 bg-gradient-to-b from-slate-200 to-slate-400 shadow-sm"
                />

                {/* Front Paper Sheet */}
                <motion.div
                  animate={{
                    y: folderOpen ? -22 : 6,
                    rotateZ: folderOpen ? 1.5 : 0,
                    z: 2,
                  }}
                  transition={{ type: 'spring', stiffness: 250, damping: 22, delay: 0.03 }}
                  className="absolute inset-x-3 top-3.5 h-24 rounded-lg border border-white/40 bg-gradient-to-b from-white to-slate-200 shadow-md"
                />

                {/* Folder Front Flap (3D hinged + specular cursor light + glowing edge) */}
                <motion.div
                  animate={{
                    rotateX: folderOpen ? -32 : 0,
                    z: 14,
                  }}
                  transition={{ type: 'spring', stiffness: 230, damping: 20 }}
                  style={{
                    transformOrigin: 'bottom center',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute inset-0 z-10 flex flex-col justify-end overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#23232b] via-[#17171e] to-[#0f0f13] p-4 shadow-[0_18px_38px_rgba(0,0,0,0.7)]"
                >
                  {/* Top bevel rim highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"
                  />

                  {/* Cursor-tracking specular light sheen on 3D folder */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: 0.25 + glowIntensity * 0.75 }}
                    style={{ background: folderGlare }}
                    className="pointer-events-none absolute inset-0"
                  />

                  <div className="relative z-10 font-serif text-[1.12rem] italic leading-tight text-zinc-100">
                    Trust &amp; Feedback
                  </div>
                  <div className="relative z-10 mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-zinc-400">
                    {total} PERSPECTIVES
                  </div>
                </motion.div>
              </motion.button>
            </div>

            <p className="mt-1 text-center font-mono text-[0.68rem] text-[var(--text-muted)]">
              {isMobile ? 'Tap folder to open · tap notes to switch' : 'Hover folder · drag or click floating notes'}
            </p>
          </div>

          {/* Right: Quote Carousel */}
          <div className="flex flex-col">
            {/* Carousel Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-3.5">
              <div className="relative flex flex-wrap items-center gap-3 font-mono text-[0.72rem]">
                <span className="text-[var(--text)]">
                  {activeItem.num} / {String(total).padStart(2, '0')}
                </span>
                <span className="text-[var(--text-secondary)]">{activeItem.roleType}</span>
                <span className="text-[var(--text-muted)]">{activeItem.tag}</span>

                {/* Active progress indicator bar */}
                <motion.span
                  key={activeItem.id}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -bottom-[15px] left-0 h-[1.5px] w-14 origin-left bg-[var(--text)]"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  aria-pressed={!autoPlay}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[0.68rem] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:min-h-0 sm:px-2.5 sm:text-[0.66rem]"
                >
                  <span>{autoPlay ? '⏸' : '▶'}</span>
                  <span>{autoPlay ? 'Auto' : 'Hold'}</span>
                </button>

                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous endorsement"
                  className="grid h-9 w-9 place-items-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:h-7 sm:w-7 sm:text-xs"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next endorsement"
                  className="grid h-9 w-9 place-items-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:h-7 sm:w-7 sm:text-xs"
                >
                  ›
                </button>
              </div>
            </div>

            {/* Animated Quote Body */}
            <div className="min-h-[190px] py-7">
              <div
                aria-hidden="true"
                className="mb-2 font-serif text-2xl leading-none text-[var(--text-muted)]"
              >
                “
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="mb-7 font-serif text-[clamp(1.35rem,2.4vw,1.72rem)] italic leading-[1.35] text-[var(--text)]">
                    {activeItem.quote}
                  </blockquote>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[0.72rem] font-medium text-[var(--text)]">
                        {activeItem.initials}
                      </div>
                      <div>
                        <div className="text-[0.88rem] font-medium text-[var(--text)]">
                          {activeItem.author}
                        </div>
                        <div className="font-mono text-[0.68rem] text-[var(--text-muted)]">
                          {activeItem.context}
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-[var(--text-muted)]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 rounded-full border border-[var(--accent)]"
                      />
                      <span>Verified Endorsement</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
