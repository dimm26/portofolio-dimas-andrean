import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import MatrixCanvas from './MatrixCanvas';

export default function Hero({ profile, theme, overdrive, onOpenCmd }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [locked, setLocked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const cardRef = useRef(null);

  // Smooth spring 3D tilt for Portrait Card
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-8, 8]), { stiffness: 220, damping: 24 });
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 220, damping: 24 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    const sync = () => setIsTouch(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % profile.roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, [profile.roles.length]);

  const handleCardMove = (e) => {
    if (e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    px.set(nx);
    py.set(ny);
    cardRef.current.style.setProperty('--glare-x', `${nx * 100}%`);
    cardRef.current.style.setProperty('--glare-y', `${ny * 100}%`);
  };

  const handleCardLeave = () => {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
  };

  const toggleLock = () => setLocked((prev) => !prev);

  const statusText = locked
    ? 'GRAPHITE · LOCKED'
    : hovered
      ? 'SKETCH ACTIVE'
      : isTouch
        ? 'TAP FOR GRAPHITE'
        : 'HOVER FOR GRAPHITE';

  const actionText = locked
    ? isTouch
      ? 'Tap to reset'
      : 'Click to reset'
    : isTouch
      ? 'Tap to lock'
      : 'Click to lock';

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-14 pt-24 sm:pb-20 sm:pt-[116px] lg:pt-[120px]"
    >
      <MatrixCanvas theme={theme} overdrive={overdrive} />

      <div className="container-editorial relative z-[1] grid grid-cols-1 items-center gap-9 sm:gap-[clamp(36px,6vw,72px)] lg:grid-cols-[1.2fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mono-label mb-3.5 inline-flex flex-wrap items-center gap-2 sm:mb-4"
          >
            {profile.collection} · {profile.username}
          </motion.p>

          <h1 className="mb-3.5 font-serif text-[clamp(2.85rem,12vw,5.5rem)] italic font-normal leading-[0.98] tracking-[-0.03em] sm:mb-4">
            {profile.name.split(' ').map((word, idx) => (
              <span key={word} className="mr-[0.18em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mb-4 text-[clamp(1.12rem,2.4vw,1.55rem)] font-normal leading-[1.35] text-[var(--text-secondary)]">
            A{' '}
            <span className="inline-block min-w-0 border-b border-[var(--border-strong)] font-serif text-[1.16em] italic text-[var(--text)] sm:min-w-[165px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.roles[roleIdx]}
                  className="inline-block"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {profile.roles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </span>{' '}
            based in <span>{profile.location}</span>.
          </p>

          <p className="mb-6 max-w-[520px] text-[0.94rem] leading-relaxed text-[var(--text-secondary)] sm:mb-7 sm:text-[0.98rem]">
            {profile.description}
          </p>

          <div className="mb-6 flex flex-wrap gap-2.5 sm:mb-7 sm:gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#work"
              onClick={(e) => scrollToSection(e, '#work')}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[var(--btn-primary-bg)] px-5 py-3 text-[0.84rem] font-medium text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-hover-bg)] sm:flex-none sm:px-6"
            >
              See Works
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#stack"
              onClick={(e) => scrollToSection(e, '#stack')}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-full border border-[var(--border-strong)] px-5 py-3 text-[0.84rem] font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] sm:flex-none sm:px-6"
            >
              Tech Stack
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-3.5 py-3 text-[0.84rem] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] sm:px-4"
            >
              Reach out...
            </motion.a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.75rem] text-[var(--text-muted)]">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 transition-colors hover:text-[var(--text)]"
              >
                {s.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenCmd}
              className="inline-flex min-h-[36px] items-center gap-1 transition-colors hover:text-[var(--text)]"
            >
              ⌘K Quick Jump
            </button>
          </div>
        </div>

        <div className="flex justify-center [perspective:1100px]">
          <motion.div
            ref={cardRef}
            style={{ rotateX: isTouch ? 0 : rotateX, rotateY: isTouch ? 0 : rotateY, transformStyle: 'preserve-3d' }}
            whileHover={isTouch ? undefined : { scale: 1.015 }}
            whileTap={{ scale: 0.99 }}
            onPointerMove={handleCardMove}
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch') setHovered(true);
            }}
            onPointerLeave={handleCardLeave}
            onClick={toggleLock}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleLock();
              }
            }}
            role="button"
            tabIndex={0}
            aria-pressed={locked}
            aria-label="Portrait card. Tap or hover for graphite mode, click to lock or unlock."
            className="portrait-grid-bg group relative aspect-[4/5] w-full max-w-[340px] cursor-pointer select-none overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] shadow-[var(--shadow-lg)] sm:max-w-[390px]"
          >
            <img
              src={profile.portraitPath}
              alt={`Portrait of ${profile.name}`}
              width="600"
              height="760"
              className={`relative z-[1] h-full w-full object-cover object-top transition-transform duration-500 ${
                hovered || locked ? 'scale-[1.03]' : ''
              }`}
            />
            <img
              src={profile.portraitPath}
              alt=""
              aria-hidden="true"
              width="600"
              height="760"
              className={`portrait-sketch-mask pointer-events-none absolute inset-0 z-[2] h-full w-full object-cover object-top ${
                locked ? 'is-locked opacity-100' : hovered ? 'opacity-100' : 'opacity-0'
              } ${hovered || locked ? 'scale-[1.03]' : ''}`}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[3] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.22) 0%, transparent 60%)',
              }}
            />

            <div className="pointer-events-none absolute left-3 right-3 top-3 z-[4] flex justify-between gap-2 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--text)] sm:left-4 sm:right-4 sm:top-3.5 sm:text-[0.64rem] sm:tracking-[0.14em]">
              <span className="truncate rounded-md border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-0.5 backdrop-blur-md">
                {profile.username.toUpperCase()}
              </span>
              <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-0.5 backdrop-blur-md">
                00 · PORTRAIT
              </span>
            </div>

            <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[4] flex justify-between gap-2 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--text)] sm:bottom-3.5 sm:left-4 sm:right-4 sm:text-[0.64rem] sm:tracking-[0.14em]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={statusText}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="truncate rounded-md border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-0.5 backdrop-blur-md"
                >
                  {statusText}
                </motion.span>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.span
                  key={actionText}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-0.5 backdrop-blur-md"
                >
                  {actionText}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#work"
        onClick={(e) => scrollToSection(e, '#work')}
        aria-label="Scroll to Work section"
        className="relative z-[1] mx-auto mt-10 flex flex-col items-center gap-1.5 text-[var(--text-muted)] lg:absolute lg:bottom-4 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        <span className="mono-label">SCROLL</span>
        <span className="block h-6 w-px bg-[var(--border-strong)] lg:h-7" />
      </a>
    </section>
  );
}
