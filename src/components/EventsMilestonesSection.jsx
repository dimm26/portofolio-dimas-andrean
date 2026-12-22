import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let stars = [];
    let rafId = null;
    let lastScrollY = window.scrollY;
    let smoothVelocity = 0;
    let isVisible = false;
    let needsIdleDraw = true;

    function buildStars() {
      const cap = width < 640 ? 130 : 480;
      const floor = width < 640 ? 80 : 280;
      const count = Math.min(cap, Math.max(floor, Math.floor((width * height) / 2800)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.75 + Math.random() * 1.45,
        bucket: Math.floor(Math.random() * 3), // 3 opacity buckets for batched rendering
        speed: 0.55 + Math.random() * 1.15,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      needsIdleDraw = true;
    }

    const bucketAlphas = [0.35, 0.6, 0.9];

    function draw() {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;

      const targetVel = prefersReduced ? 0 : deltaY;
      smoothVelocity += (targetVel - smoothVelocity) * 0.12;

      const absVel = Math.abs(smoothVelocity);
      if (absVel < 0.02 && !needsIdleDraw) {
        rafId = null;
        return;
      }
      needsIdleDraw = false;
      rafId = requestAnimationFrame(draw);
      // Solid black fill is faster than clearRect on alpha: false canvas
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, width, height);

      const trailLen = Math.min(460, absVel * 9.5);
      const dir = smoothVelocity >= 0 ? 1 : -1;

      // Move stars slightly with scroll for parallax depth & wrap around viewport
      if (absVel > 0.05) {
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.y -= smoothVelocity * 0.32 * s.speed;
          if (s.y < 0) s.y += height;
          else if (s.y >= height) s.y -= height;
        }
      }

      // Batched trails (zero per-star gradient allocations = locked 60/120fps)
      if (trailLen > 2) {
        for (let b = 0; b < 3; b++) {
          const baseAlpha = bucketAlphas[b];

          // Outer faint tail
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 255, 255, ${(baseAlpha * 0.22).toFixed(2)})`;
          ctx.lineWidth = 1.1;
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            if (s.bucket !== b) continue;
            const len = trailLen * s.speed;
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x, s.y + dir * len);
          }
          ctx.stroke();

          // Brighter inner tail near the star head
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 255, 255, ${(baseAlpha * 0.58).toFixed(2)})`;
          ctx.lineWidth = 1.5;
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            if (s.bucket !== b) continue;
            const len = trailLen * s.speed * 0.42;
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x, s.y + dir * len);
          }
          ctx.stroke();
        }
      }

      // Batched star heads using fast fillRect
      for (let b = 0; b < 3; b++) {
        ctx.fillStyle = `rgba(255, 255, 255, ${bucketAlphas[b]})`;
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          if (s.bucket !== b) continue;
          const size = s.r * 1.8;
          ctx.fillRect(s.x - s.r * 0.9, s.y - s.r * 0.9, size, size);
        }
      }
    }

    const wakeLoop = () => {
      if (isVisible && !rafId) {
        needsIdleDraw = true;
        rafId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastScrollY = window.scrollY;
          wakeLoop();
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', wakeLoop, { passive: true });
    resize();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', wakeLoop);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <canvas ref={canvasRef} className="sticky top-0 h-[100svh] w-full" />
    </div>
  );
}

function EventCard({ item, index, onInspect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36, rotate: item.tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: item.tilt }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 22,
        delay: (index % 2) * 0.08,
      }}
      onClick={() => onInspect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(item);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${item.title}`}
      className="group relative aspect-[4/3.6] w-full max-w-[330px] cursor-pointer overflow-hidden rounded-[20px] border border-white/15 bg-[#121216] shadow-[0_24px_64px_rgba(0,0,0,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 text-zinc-100 sm:p-6">
        <div className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-zinc-300/80">
          {item.category}
        </div>
        <h3 className="font-serif text-[1.28rem] italic font-normal leading-snug sm:text-[1.35rem]">
          {item.title}
        </h3>
        <div className="pt-0.5 font-mono text-[0.66rem] text-zinc-300/85">
          Tap to inspect ↗
        </div>
      </div>
    </motion.article>
  );
}

export default function EventsMilestonesSection({ items, profile }) {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const leftItems = items.filter((it) => it.side === 'left');
  const rightItems = items.filter((it) => it.side === 'right');

  useEffect(() => {
    if (!selectedEvent) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedEvent]);

  return (
    <section
      id="events-milestones"
      className="relative overflow-x-clip bg-[#050507] py-20 text-zinc-100 sm:py-28 lg:pb-[32vh] lg:pt-[24vh]"
    >
      <StarfieldCanvas />

      <div className="container-editorial relative z-10 grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-[1fr_minmax(320px,380px)_1fr]">
        {/* Left Floating Cards Column: starts well below initial viewport on desktop */}
        <div className="order-2 flex flex-col items-center gap-8 sm:gap-12 lg:order-1 lg:items-end lg:gap-72 lg:pt-[85vh]">
          {leftItems.map((item, idx) => (
            <EventCard key={item.id} item={item} index={idx} onInspect={setSelectedEvent} />
          ))}
        </div>

        {/* Center Sticky Editorial Card */}
        <div className="order-1 flex justify-center lg:sticky lg:top-28 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[380px] rounded-[22px] border border-white/15 bg-[#121216]/95 p-7 text-center text-zinc-100 shadow-[0_24px_64px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-8"
          >
            <div className="mb-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-zinc-400">
              VISUAL ARCHIVE · FRAMES
            </div>
            <h2 className="mb-4 text-[clamp(2.2rem,4vw,3rem)] font-normal leading-[1.02] tracking-[-0.02em] text-zinc-100">
              Visual
              <br />
              <span className="serif-italic">gallery</span>
            </h2>

            <p className="mb-5 text-[0.84rem] leading-[1.65] text-zinc-400">
              A curated visual archive of moments, campus showcases, workshops, and behind-the-scenes
              snapshots. Tap any frame to read the full post and inspect photos.
            </p>

            <div className="mb-5 border-b border-white/10 pb-5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-zinc-400">
              {String(items.length).padStart(2, '0')} FEATURED FRAMES · 2025 – 2026
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={profile.socials[0]?.url || 'https://github.com/dimm26'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-4 py-2 font-mono text-[0.72rem] text-zinc-100 transition-colors hover:bg-white hover:text-zinc-950"
              >
                GitHub ↗
              </a>
              <a
                href={profile.socials[1]?.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[0.72rem] text-zinc-400 transition-colors hover:text-zinc-100"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Floating Cards Column */}
        <div className="order-3 flex flex-col items-center gap-8 sm:gap-12 lg:items-start lg:gap-72 lg:pt-[115vh]">
          {rightItems.map((item, idx) => (
            <EventCard key={item.id} item={item} index={idx} onInspect={setSelectedEvent} />
          ))}
        </div>
      </div>

      {/* Event Detail Inspect Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="eventModalTitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedEvent(null);
            }}
            className="fixed inset-0 z-[900] grid place-items-center bg-black/60 p-2.5 backdrop-blur-md sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="no-scrollbar relative flex max-h-[92dvh] w-full max-w-[740px] flex-col overflow-y-auto overscroll-contain rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text)] shadow-[var(--shadow-lg)] sm:max-h-[88vh]"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close modal"
                className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-black/80 sm:right-4 sm:top-4 sm:h-8 sm:w-8"
              >
                ✕
              </button>

              <div className="h-[clamp(200px,36dvh,380px)] w-full shrink-0 overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 p-5 sm:gap-5 sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="mono-label">{selectedEvent.category}</div>
                    <h3
                      id="eventModalTitle"
                      className="font-serif text-[clamp(1.65rem,3vw,2.2rem)] italic font-normal leading-tight"
                    >
                      {selectedEvent.title}
                    </h3>
                  </div>

                  {selectedEvent.linkUrl && (
                    <a
                      href={selectedEvent.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-[0.78rem] font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                    >
                      View on LinkedIn ↗
                    </a>
                  )}
                </div>

                <p className="text-[0.92rem] leading-relaxed text-[var(--text-secondary)]">
                  {selectedEvent.summary}
                </p>

                <div className="border-t border-[var(--border)] pt-4">
                  <div className="mono-label mb-2">
                    EVENT CAPTION · {selectedEvent.title.toUpperCase()}
                  </div>
                  <p className="text-[0.88rem] leading-relaxed text-[var(--text-secondary)]">
                    {selectedEvent.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
