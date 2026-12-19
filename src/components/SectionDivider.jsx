import { motion, useReducedMotion } from 'framer-motion';

export default function SectionDivider({ label }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none relative flex h-8 w-full items-center overflow-visible"
    >
      <div className="container-editorial relative flex items-center justify-end">
        {/* Base Expanding Horizontal Divider Line */}
        <motion.span
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="section-divider-glow absolute left-0 right-0 top-1/2 h-px origin-center -translate-y-1/2"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--border) 15%, var(--border-strong) 50%, var(--border) 85%, transparent 100%)',
          }}
        />

        {/* Bright Traveling Oval/Ellipse Emerald Light Beam across full divider width */}
        {!prefersReduced && (
          <div
            className="absolute left-0 right-0 top-1/2 h-8 -translate-y-1/2 overflow-hidden"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          >
            <motion.div
              animate={{ x: ['-120%', '480%'], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: 'easeInOut',
              }}
              className="relative top-1/2 flex h-5 w-[26%] -translate-y-1/2 items-center justify-center rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(16, 185, 129, 0.42) 0%, rgba(16, 185, 129, 0.14) 50%, transparent 75%)',
              }}
            >
              <span
                className="block h-[1.5px] w-[78%] rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(16, 185, 129, 0.85) 30%, #a7f3d0 50%, rgba(16, 185, 129, 0.85) 70%, transparent 100%)',
                }}
              />
            </motion.div>
          </div>
        )}

        {/* Pill Badge with Spring Reveal & Pulsing Accent Dots */}
        <motion.span
          initial={
            prefersReduced
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 10, scale: 0.92 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.12 }}
          className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-muted)] shadow-[var(--shadow-sm)]"
        >
          <motion.span
            animate={
              prefersReduced
                ? undefined
                : { opacity: [0.35, 1, 0.35], scale: [0.9, 1.3, 0.9] }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-[3.5px] w-[3.5px] rounded-full bg-[var(--accent)]"
          />
          {label}
          <motion.span
            animate={
              prefersReduced
                ? undefined
                : { opacity: [0.35, 1, 0.35], scale: [0.9, 1.3, 0.9] }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.1,
            }}
            className="h-[3.5px] w-[3.5px] rounded-full bg-[var(--accent)]"
          />
        </motion.span>
      </div>
    </motion.div>
  );
}
