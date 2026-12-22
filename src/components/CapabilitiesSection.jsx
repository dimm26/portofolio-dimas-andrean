import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function CapabilitiesSection({ items, projects, onOpenProject }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="highlights" className="py-[clamp(80px,11vw,136px)]">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-[clamp(40px,6vw,64px)] flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <span className="mono-label">04 · CAPABILITIES &amp; WORKFLOW</span>
            <h2 className="mt-2.5 text-[clamp(2.4rem,5vw,3.8rem)] font-normal leading-[1.05] tracking-[-0.03em]">
              How I bring <span className="serif-italic">ideas</span> to life
            </h2>
          </div>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] px-6 py-3 text-[0.84rem] font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            Discuss a project ↗
          </motion.a>
        </motion.div>

        <div className="flex flex-col border-t border-[var(--border)]">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            const proof = projects.find((p) => p.id === item.proofId) || projects[0];

            const marqueeChunk = (k) => (
              <span
                key={k}
                className="inline-flex items-center gap-[18px] whitespace-nowrap text-[clamp(1.15rem,2.3vw,1.65rem)] font-normal"
              >
                <span>
                  {item.num} · {item.title}
                  <span className="serif-italic">{item.titleAccent}</span>
                </span>
                {proof && (
                  <img
                    src={proof.image}
                    alt=""
                    className="h-[38px] w-16 shrink-0 rounded-[6px] border border-zinc-500/30 object-cover"
                  />
                )}
              </span>
            );

            return (
              <motion.article
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`cap-item relative border-b border-[var(--border)] ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="cap-header relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[var(--radius-md)] px-1 py-5 text-left sm:gap-5 sm:px-2 sm:py-[26px]"
                >
                  <div className="flex min-w-0 items-baseline gap-3 sm:gap-[clamp(16px,3vw,34px)]">
                    <span className="shrink-0 font-mono text-[0.7rem] text-[var(--text-muted)] sm:text-[0.72rem]">
                      {item.num}
                    </span>
                    <h3 className="text-[clamp(1.25rem,4.5vw,2.05rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[var(--text)]">
                      {item.title}
                      <span className="serif-italic text-[1.08em]">{item.titleAccent}</span>
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-[18px]">
                    <span className="hidden font-mono text-[0.7rem] text-[var(--text-muted)] md:inline">
                      {item.tags.join(' · ')}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 place-items-center rounded-full border font-mono text-[0.9rem] transition-colors sm:h-7 sm:w-7 ${
                        isOpen
                          ? 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : 'border-[var(--border)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>

                  {/* Curtain Hover Marquee */}
                  <div
                    aria-hidden="true"
                    className="cap-marquee pointer-events-none absolute inset-x-0 inset-y-1 z-[2] flex translate-y-1 items-center overflow-hidden rounded-[var(--radius-md)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] opacity-0"
                  >
                    <div className="animate-cap-marquee flex w-max items-center gap-7">
                      {[0, 1, 2, 3].map((k) => marqueeChunk(k))}
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 items-start gap-[clamp(24px,4vw,48px)] px-2 pb-8 pt-1 md:grid-cols-[1.25fr_0.85fr] md:pl-[calc(clamp(16px,3vw,34px)+22px)]">
                        <div>
                          <p className="mb-4 text-[0.92rem] leading-[1.65] text-[var(--text-secondary)]">
                            {item.desc}
                          </p>
                          <div className="mb-2.5 font-mono text-[0.68rem] tracking-[0.12em] text-[var(--text-muted)]">
                            Core Deliverables
                          </div>
                          <div className="grid grid-cols-1 gap-x-5 gap-y-2 text-[0.82rem] text-[var(--text)] sm:grid-cols-2">
                            {item.deliverables.map((d) => (
                              <span key={d}>{d}</span>
                            ))}
                          </div>
                        </div>

                        {proof && (
                          <motion.button
                            type="button"
                            whileHover={{ y: -2 }}
                            onClick={() => onOpenProject(proof.id)}
                            className="flex w-full items-center gap-3.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-left transition-colors hover:border-[var(--border-strong)]"
                          >
                            <img
                              src={proof.image}
                              alt={proof.title}
                              className="h-[54px] w-[72px] shrink-0 rounded-[var(--radius-sm)] border border-[var(--border)] object-cover sm:w-[78px]"
                            />
                            <div className="min-w-0">
                              <div className="mb-1 truncate font-mono text-[0.65rem] text-[var(--text-muted)] sm:text-[0.66rem]">
                                Featured Proof · {proof.year}
                              </div>
                              <div className="mb-1 truncate font-serif text-[1.1rem] italic text-[var(--text)] sm:text-[1.15rem]">
                                {proof.title}
                              </div>
                              <div className="truncate font-mono text-[0.66rem] text-[var(--text-secondary)] sm:text-[0.68rem]">
                                Inspect Case Study &amp; Code ↗
                              </div>
                            </div>
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
