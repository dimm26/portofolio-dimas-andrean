import { useState } from 'react';
import { motion } from 'framer-motion';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'tools', label: 'Tools' },
];

export default function TechStack({ items }) {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  const pills = [...filtered, ...filtered, ...filtered];

  return (
    <section id="stack" className="py-[clamp(80px,11vw,136px)]">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-[clamp(40px,6vw,64px)] flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <span className="mono-label">02 · CAPABILITIES</span>
            <h2 className="mt-2.5 font-serif text-[clamp(2.4rem,5vw,3.8rem)] italic font-normal leading-[1.05] tracking-[-0.02em]">
              Tech Stack
            </h2>
          </div>

          <div
            className="no-scrollbar flex max-w-full flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter tech stack"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                      : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="marquee-wrapper marquee-mask flex flex-col gap-3.5 overflow-hidden"
        >
          <div className="animate-marquee-left flex w-max gap-3.5">
            {pills.map((t, i) => (
              <div
                key={`row1-${t.name}-${i}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-[0.82rem] font-medium sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[0.88rem]"
              >
                {t.icon && (
                  <img
                    src={t.icon}
                    alt=""
                    width="18"
                    height="18"
                    loading="lazy"
                    className={`h-[18px] w-[18px] shrink-0 object-contain ${
                      t.icon.includes('vercel') ? 'invert-in-dark' : ''
                    }`}
                  />
                )}
                <span>{t.name}</span>
                <span className="font-mono text-[0.65rem] uppercase text-[var(--text-muted)]">
                  {t.category}
                </span>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right flex w-max gap-3.5">
            {pills.map((t, i) => (
              <div
                key={`row2-${t.name}-${i}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-[0.82rem] font-medium sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[0.88rem]"
              >
                {t.icon && (
                  <img
                    src={t.icon}
                    alt=""
                    width="18"
                    height="18"
                    loading="lazy"
                    className={`h-[18px] w-[18px] shrink-0 object-contain ${
                      t.icon.includes('vercel') ? 'invert-in-dark' : ''
                    }`}
                  />
                )}
                <span>{t.name}</span>
                <span className="font-mono text-[0.65rem] uppercase text-[var(--text-muted)]">
                  {t.category}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
