import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced || window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea');
      setHovering(Boolean(target));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, mouseX, mouseY]);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: ringX,
        y: ringY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: hovering ? 1.35 : 1,
      }}
      transition={{ duration: 0.18 }}
      className={`pointer-events-none fixed left-0 top-0 z-[9998] hidden h-9 w-9 rounded-full border transition-colors duration-200 md:block ${
        hovering
          ? 'border-[var(--accent)] bg-[var(--accent)]/10'
          : 'border-[var(--text)]/30 bg-[var(--text)]/[0.04]'
      }`}
    />
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 right-0 top-0 z-[1000] h-0.5">
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
        className="h-full w-full bg-[var(--text)]"
      />
    </div>
  );
}

export function FloatingDocks({ onOpenShortcuts, onToast }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef({ ctx: null, gain: null });

  const toggleSound = () => {
    if (!playing) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        onToast?.('Web Audio API not supported in this browser.');
        return;
      }
      const ctx = new AudioCtx();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 1.2);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;

      [110, 164.81, 220].forEach((freq) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.connect(filter);
        osc.start();
      });

      filter.connect(gain);
      gain.connect(ctx.destination);
      audioRef.current = { ctx, gain };
      setPlaying(true);
      onToast?.('Ambient soundscape enabled');
    } else {
      const { ctx, gain } = audioRef.current;
      if (gain && ctx) {
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
        setTimeout(() => {
          ctx.close().catch(() => {});
        }, 420);
      }
      setPlaying(false);
      onToast?.('Ambient soundscape muted');
    }
  };

  return (
    <>
      <div className="fixed bottom-4 left-4 z-[450] hidden sm:block">
        <button
          type="button"
          onClick={onOpenShortcuts}
          aria-label="Open keyboard navigation shortcuts"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-3.5 py-2 font-mono text-[0.7rem] text-[var(--text-secondary)] shadow-[var(--shadow-sm)] backdrop-blur-md transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
        >
          <span>Keyboard Nav</span>
          <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[0.62rem]">
            Tab / ?
          </kbd>
        </button>
      </div>

      <div className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-[450]">
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={playing}
          aria-label="Toggle ambient soundscape"
          className={`inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full border font-mono text-[0.78rem] shadow-[var(--shadow-sm)] backdrop-blur-md transition-colors sm:h-auto sm:w-auto sm:px-3.5 sm:py-2 sm:text-[0.7rem] ${
            playing
              ? 'border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--text)]'
              : 'border-[var(--border)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
          }`}
        >
          <span aria-hidden="true">∿</span>
          <span className="hidden sm:inline">Ambient Soundscape</span>
        </button>
      </div>
    </>
  );
}

export function CommandPalette({ open, onClose, profile, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  const actions = useMemo(() => {
    const jump = (sel) => () => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' });
    return [
      { label: 'Jump to Home', meta: 'SECTION', run: jump('#home') },
      { label: 'Jump to Featured Projects', meta: 'SECTION', run: jump('#work') },
      { label: 'Jump to Tech Stack', meta: 'SECTION', run: jump('#stack') },
      { label: 'Jump to Tools & Technologies', meta: 'SECTION', run: jump('#expertise') },
      { label: 'Jump to Workflow & Ideas', meta: 'SECTION', run: jump('#highlights') },
      { label: 'Jump to About & ID Pass', meta: 'SECTION', run: jump('#gallery') },
      { label: 'Jump to Education & Highlights', meta: 'SECTION', run: jump('#journey-stack') },
      { label: 'Jump to Visual Gallery', meta: 'SECTION', run: jump('#events-milestones') },
      { label: 'Jump to Credentials', meta: 'SECTION', run: jump('#credentials') },
      { label: 'Jump to Resume', meta: 'SECTION', run: jump('#resume') },
      { label: 'Jump to Contact', meta: 'SECTION', run: jump('#contact') },
      { label: 'Toggle Light / Dark Theme', meta: 'THEME', run: () => onToggleTheme?.() },
      {
        label: 'Download Resume / CV',
        meta: 'FILE',
        run: () => {
          const a = document.createElement('a');
          a.href = profile.resumeUrl;
          a.download = '';
          a.click();
        },
      },
      ...profile.socials.map((s) => ({
        label: `Open ${s.label}`,
        meta: 'SOCIAL ↗',
        run: () => window.open(s.url, '_blank', 'noopener,noreferrer'),
      })),
    ];
  }, [profile, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    setSelected(0);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => (s + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => (s - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter' && filtered[selected]) {
      e.preventDefault();
      onClose();
      filtered[selected].run();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Jump Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[900] grid place-items-start bg-black/55 p-3 pt-[12vh] backdrop-blur-md sm:place-items-center sm:p-5 sm:pt-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="w-full max-w-[560px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5 sm:py-3.5">
              <span className="mono-label shrink-0">⌘K</span>
              <input
                autoFocus
                type="text"
                value={query}
                onChange={handleQueryChange}
                onKeyDown={handleKeyDown}
                placeholder="Jump to section, theme, links..."
                className="w-full bg-transparent text-base text-[var(--text)] focus:outline-none sm:text-[0.92rem]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--border)] text-xs text-[var(--text-secondary)] sm:hidden"
              >
                ✕
              </button>
            </div>

            <div className="no-scrollbar max-h-[56dvh] overflow-y-auto overscroll-contain p-2 sm:max-h-[320px]">
              {filtered.length ? (
                filtered.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.run();
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[0.86rem] transition-colors ${
                      idx === selected
                        ? 'bg-[var(--bg-subtle)] text-[var(--text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="shrink-0 font-mono text-[0.66rem] text-[var(--text-muted)]">
                      {item.meta}
                    </span>
                  </button>
                ))
              ) : (
                <div className="px-3.5 py-3 text-[0.84rem] text-[var(--text-muted)]">
                  No matching commands
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ShortcutsModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const rows = [
    ['Open Command Palette', '⌘K / Ctrl+K'],
    ['Toggle Shortcuts Panel', '?'],
    ['Focus Next Interactive Element', 'Tab'],
    ['Flip ID Pass (when focused)', 'Enter / Space'],
    ['Matrix Overdrive Easter Egg', 'matrix'],
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shortcutModalTitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[900] grid place-items-center bg-black/55 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="w-full max-w-[520px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5 sm:px-6 sm:py-4">
              <h3 id="shortcutModalTitle" className="mono-label">
                KEYBOARD NAVIGATION
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shortcuts"
                className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] sm:h-8 sm:w-8"
              >
                ✕
              </button>
            </div>
            <div className="grid gap-3 p-5 sm:p-6">
              {rows.map(([label, key]) => (
                <div key={label} className="flex flex-wrap items-center justify-between gap-2 text-[0.86rem]">
                  <span className="text-[var(--text-secondary)]">{label}</span>
                  <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[0.72rem] text-[var(--text)]">
                    {key}
                  </kbd>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
