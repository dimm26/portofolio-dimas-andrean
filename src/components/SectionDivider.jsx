import { motion } from 'framer-motion';

export default function SectionDivider({ label }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none relative flex h-7 w-full items-center overflow-visible"
    >
      <div className="container-editorial relative flex items-center justify-end">
        <span
          className="section-divider-glow absolute left-0 right-0 top-1/2 h-px -translate-y-1/2"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--border) 18%, var(--border-strong) 50%, var(--border) 82%, transparent 100%)',
          }}
        />
        <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-muted)] shadow-[var(--shadow-sm)]">
          <span className="h-[3px] w-[3px] rounded-full bg-[var(--accent)] opacity-80" />
          {label}
          <span className="h-[3px] w-[3px] rounded-full bg-[var(--accent)] opacity-80" />
        </span>
      </div>
    </motion.div>
  );
}
