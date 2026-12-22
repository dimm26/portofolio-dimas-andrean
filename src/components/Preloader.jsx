import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function Preloader({ ownerName, onDone }) {
  const prefersReduced = useReducedMotion();
  const words = ['Design', 'Create', 'Dimm'];
  const [wordIdx, setWordIdx] = useState(() => (prefersReduced ? 2 : 0));
  const [progress, setProgress] = useState(() => (prefersReduced ? 100 : 0));
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      const t = setTimeout(() => {
        setHidden(true);
        onDone?.();
      }, 300);
      return () => clearTimeout(t);
    }

    const totalDuration = 3600;
    const t1 = setTimeout(() => setWordIdx(1), 1100);
    const t2 = setTimeout(() => setWordIdx(2), 2250);
    const tEnd = setTimeout(() => {
      setHidden(true);
      onDone?.();
    }, totalDuration);

    const start = performance.now();
    let rafId;
    const tick = (now) => {
      const p = Math.min((now - start) / totalDuration, 1);
      const eased = 1 - Math.pow(1 - p, 2);
      setProgress(Math.round(eased * 100));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(tEnd);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, onDone]);

  const handleSkip = () => {
    setProgress(100);
    setHidden(true);
    onDone?.();
  };

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed inset-0 z-[9990] flex flex-col justify-between bg-[var(--bg)] px-[clamp(16px,5vw,48px)] py-[max(20px,env(safe-area-inset-top))] pb-[max(20px,env(safe-area-inset-bottom))]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
              <span className="mono-label shrink-0">PORTFOLIO</span>
              <span className="truncate font-mono text-[0.7rem] text-[var(--text-secondary)] sm:text-[0.72rem]">
                {ownerName}
              </span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              aria-label="Skip intro"
              className="inline-flex min-h-[40px] shrink-0 items-center px-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              SKIP ↗
            </button>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="h-[1.2em] overflow-hidden font-serif text-[clamp(2.4rem,6vw,4.2rem)] italic leading-[1.1] tracking-[-0.02em]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[wordIdx]}
                  className="inline-block"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  {words[wordIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-end justify-between gap-3">
              <span className="mono-label text-[0.62rem] sm:text-[0.72rem]">LOADING EXPERIENCE</span>
              <span className="font-serif text-[clamp(2rem,5vw,3.6rem)] leading-[0.9] tracking-[-0.03em] text-[var(--text)] tabular-nums">
                {String(progress).padStart(3, '0')}
              </span>
            </div>

            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full rounded-full transition-[width] duration-75 ease-linear"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #065f46 0%, #10b981 55%, #6ee7b7 100%)',
                  boxShadow: '0 0 12px rgba(16, 185, 129, 0.55)',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
