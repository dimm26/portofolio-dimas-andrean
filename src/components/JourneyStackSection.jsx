import { useState } from 'react';
import { motion } from 'framer-motion';

export default function JourneyStackSection({ items }) {
  const [isStacked, setIsStacked] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const total = items.length;
  const nextCard = () => setActiveIdx((prev) => (prev + 1) % total);
  const prevCard = () => setActiveIdx((prev) => (prev - 1 + total) % total);

  const handleCardClick = (idx) => {
    if (!isStacked) {
      setIsStacked(true);
      // If clicking the top card (01), bring next card or keep 01 stacked with others behind;
      // Clicking any card brings it to the front of the stack
      setActiveIdx(idx);
      return;
    }
    if (idx === activeIdx) {
      nextCard();
    } else {
      setActiveIdx(idx);
    }
  };

  return (
    <section id="journey-stack" className="overflow-x-clip py-[clamp(56px,9vw,112px)]">
      <div className="container-editorial">
        {/* Top bar: Label + Mode/Index Pills + Year Range */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-10 sm:gap-4"
        >
          <span className="mono-label">EDUCATION, ENGINEERING &amp; HIGHLIGHTS</span>

          <div className="flex flex-wrap items-center gap-2">
            {isStacked && (
              <button
                type="button"
                onClick={() => setIsStacked(false)}
                className="min-h-[36px] rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[0.68rem] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                Expand All
              </button>
            )}

            <div className="flex items-center gap-1.5">
              {items.map((item, idx) => {
                const isActive = isStacked && idx === activeIdx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => {
                      setIsStacked(true);
                      setActiveIdx(idx);
                    }}
                    aria-label={`Show card ${item.num}: ${item.title}`}
                    aria-pressed={isActive}
                    className={`min-h-[36px] min-w-[36px] rounded-md border px-2 py-1 font-mono text-[0.68rem] transition-colors ${
                      isActive
                        ? 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                        : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {item.num}
                  </button>
                );
              })}
            </div>

            <span className="ml-1 font-mono text-[0.68rem] text-[var(--text-muted)] sm:ml-2">
              2024 – 2026
            </span>
          </div>
        </motion.div>

        {/* Cards Container: Starts as vertical list, smoothly glides into stacked deck on click */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={`relative mx-auto w-full max-w-[920px] ${
            isStacked ? 'overflow-hidden pb-4 pt-12 sm:overflow-visible sm:pt-10' : 'flex flex-col gap-5'
          }`}
          style={{ minHeight: isStacked ? '360px' : undefined }}
        >
          {items.map((item, idx) => {
            const offset = (idx - activeIdx + total) % total;
            const isFront = !isStacked || offset === 0;

            // Stacked coordinates vs flat list coordinates
            const yOffset = isStacked ? offset * -14 : 0;
            const scale = isStacked ? 1 - offset * 0.036 : 1;
            const opacity = isStacked ? (offset === 0 ? 1 : Math.max(0.28, 0.72 - offset * 0.18)) : 1;
            const zIndex = isStacked ? total - offset : total - idx;

            return (
              <motion.article
                key={item.num}
                layout
                animate={{
                  y: yOffset,
                  scale,
                  opacity,
                  zIndex,
                }}
                transition={{
                  layout: { type: 'spring', stiffness: 210, damping: 24, mass: 0.9 },
                  type: 'spring',
                  stiffness: 210,
                  damping: 24,
                  mass: 0.9,
                }}
                onClick={() => handleCardClick(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (!isStacked) setIsStacked(true);
                    nextCard();
                  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (!isStacked) setIsStacked(true);
                    prevCard();
                  } else if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(idx);
                  }
                }}
                tabIndex={isFront ? 0 : -1}
                role="button"
                aria-label={`${item.title} (${item.num} of ${total}). ${
                  isStacked ? 'Click to cycle stack.' : 'Click to stack cards.'
                }`}
                style={{ transformOrigin: 'top center' }}
                className={`${
                  !isStacked
                    ? 'relative cursor-pointer'
                    : offset === 0
                      ? 'relative cursor-pointer'
                      : 'pointer-events-auto absolute inset-x-0 top-12 cursor-pointer sm:top-10'
                } rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-lg)] transition-colors hover:border-[var(--text-muted)] sm:p-8`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.72rem] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <span>{item.category}</span>
                    <span className="opacity-50">·</span>
                    <span className="text-[var(--text-secondary)]">{item.org}</span>
                  </span>
                  <span>{item.year}</span>
                </div>

                <h3 className="mb-5 font-serif text-[clamp(1.65rem,3.4vw,2.35rem)] italic font-normal leading-[1.12] tracking-[-0.015em] text-[var(--text)]">
                  {item.title}
                </h3>

                <ul className="mb-6 grid gap-2.5 text-[0.86rem] leading-relaxed text-[var(--text-secondary)]">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-0.5 font-mono text-[var(--text-muted)]">
                        —
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5 font-mono text-[0.7rem] text-[var(--text-muted)]">
                  {isStacked ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          prevCard();
                        }}
                        className="min-h-[38px] rounded border border-[var(--border)] px-3 py-1 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        aria-label="Previous card"
                      >
                        ‹ Prev
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          nextCard();
                        }}
                        className="min-h-[38px] rounded border border-[var(--border)] px-3 py-1 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        aria-label="Next card"
                      >
                        Next ›
                      </button>
                    </div>
                  ) : (
                    <span>Tap card to stack ↑</span>
                  )}

                  <span>
                    {item.num} / {String(total).padStart(2, '0')}
                    {isStacked ? <span className="hidden sm:inline"> · Click card to stack ⌄</span> : ''}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
