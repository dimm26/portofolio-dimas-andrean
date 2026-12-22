import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function ToolCard({ item, index, projects, onInspect }) {
  const [spot, setSpot] = useState({ x: '50%', y: '50%', active: false });

  const linked = (item.projectIds || [])
    .map((pid) => projects.find((p) => p.id === pid))
    .filter(Boolean);

  const projNames = linked.length
    ? linked.map((p) => p.title.split(' ')[0]).join(' · ')
    : 'Workflow & Architecture';
  const projCount = linked.length
    ? `${linked.length} project${linked.length > 1 ? 's' : ''}`
    : 'Core skill';

  return (
    <motion.article
      initial={{ opacity: 0, y: 36, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: `${e.clientX - rect.left}px`,
          y: `${e.clientY - rect.top}px`,
          active: true,
        });
      }}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      onClick={() => onInspect(item.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(item.id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${item.name}`}
      className="group relative flex min-h-[195px] cursor-pointer flex-col justify-between gap-4 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors duration-300 hover:border-[var(--border-strong)] sm:min-h-[225px] sm:p-[22px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x} ${spot.y}, var(--accent-muted), transparent 65%)`,
        }}
      />

      <div className="relative z-[1]">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-subtle)]">
            <img src={item.icon} alt="" width="20" height="20" loading="lazy" className="h-5 w-5 object-contain" />
          </div>
          <span className="font-mono text-[0.7rem] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text)]">
            Inspect ↗
          </span>
        </div>

        <div className="mb-1.5 font-mono text-[0.68rem] text-[var(--text-muted)]">
          {item.discipline} · {item.context}
        </div>
        <h3 className="mb-2 font-serif text-[1.48rem] italic font-normal leading-[1.15]">
          {item.name}
        </h3>
        <p className="line-clamp-2 text-[0.84rem] leading-[1.55] text-[var(--text-secondary)]">
          {item.summary}
        </p>
      </div>

      <div className="relative z-[1] flex items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-3 font-mono text-[0.68rem] text-[var(--text-muted)]">
        <span className="truncate">{projNames}</span>
        <span className="shrink-0 text-[var(--text-secondary)]">{projCount}</span>
      </div>
    </motion.article>
  );
}

export default function ToolsSection({ tools, projects, onOpenProject }) {
  const [activeFilter, setActiveFilter] = useState('core');
  const [activeToolIdx, setActiveToolIdx] = useState(null);

  const categories = [
    { key: 'core', label: 'Core Stack', count: tools.filter((t) => t.core).length },
    { key: 'it-web', label: 'IT Junior & Web', count: tools.filter((t) => t.category === 'it-web').length },
    { key: 'data-eng', label: 'Data Engineering', count: tools.filter((t) => t.category === 'data-eng').length },
    { key: 'ui-ux', label: 'UI/UX & Design', count: tools.filter((t) => t.category === 'ui-ux').length },
    { key: 'all', label: 'All Tools', count: tools.length },
  ];

  const currentList =
    activeFilter === 'all'
      ? tools
      : activeFilter === 'core'
        ? tools.filter((t) => t.core)
        : tools.filter((t) => t.category === activeFilter);

  const activeTool = activeToolIdx !== null ? currentList[activeToolIdx] : null;

  useEffect(() => {
    if (activeToolIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveToolIdx(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeToolIdx]);

  const linkedProjects = activeTool
    ? (activeTool.projectIds || [])
        .map((pid) => {
          const idx = projects.findIndex((p) => p.id === pid);
          return idx >= 0 ? { proj: projects[idx], num: String(idx + 1).padStart(2, '0') } : null;
        })
        .filter(Boolean)
    : [];

  return (
    <section id="expertise" className="py-[clamp(80px,11vw,136px)]">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-[clamp(40px,6vw,64px)] flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <span className="mono-label">03 · EXPERTISE &amp; TOOLING</span>
            <h2 className="mt-2.5 font-serif text-[clamp(2.4rem,5vw,3.8rem)] italic font-normal leading-[1.05] tracking-[-0.02em]">
              Tools &amp; <span className="serif-italic">technologies</span> I build with
            </h2>
          </div>
          <p className="max-w-[440px] text-[0.95rem] text-[var(--text-secondary)]">
            Browse each discipline below and click any technology card to inspect full context and
            verified projects right in place.
          </p>
        </motion.div>

        <div className="no-scrollbar mb-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {categories.map((cat) => {
            const active = cat.key === activeFilter;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setActiveFilter(cat.key);
                  setActiveToolIdx(null);
                }}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-[0.78rem] font-medium transition-colors ${
                  active
                    ? 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-mono text-[0.68rem] opacity-65">{cat.count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {currentList.map((item, idx) => (
            <ToolCard
              key={item.id}
              item={item}
              index={idx}
              projects={projects}
              onInspect={(id) => setActiveToolIdx(currentList.findIndex((t) => t.id === id))}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeTool && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="toolModalTitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveToolIdx(null);
            }}
            className="fixed inset-0 z-[900] grid place-items-center bg-black/55 p-2.5 backdrop-blur-md sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="no-scrollbar grid max-h-[92dvh] w-full max-w-[640px] gap-4 overflow-y-auto overscroll-contain rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-lg)] sm:max-h-[88vh] sm:p-7"
            >
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-[var(--border)] bg-[var(--bg-subtle)] sm:h-11 sm:w-11">
                    <img src={activeTool.icon} alt="" width="24" height="24" className="h-5 w-5 object-contain sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[0.84rem] font-medium text-[var(--text)] sm:text-[0.85rem]">
                      {activeTool.discipline}
                    </div>
                    <div className="truncate font-mono text-[0.7rem] text-[var(--text-muted)] sm:text-[0.72rem]">
                      {activeTool.context}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous tool"
                    onClick={() =>
                      setActiveToolIdx((activeToolIdx - 1 + currentList.length) % currentList.length)
                    }
                    className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] sm:h-8 sm:w-8"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next tool"
                    onClick={() => setActiveToolIdx((activeToolIdx + 1) % currentList.length)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] sm:h-8 sm:w-8"
                  >
                    ›
                  </button>
                  <button
                    type="button"
                    aria-label="Close modal"
                    onClick={() => setActiveToolIdx(null)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] sm:h-8 sm:w-8"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <h3
                id="toolModalTitle"
                className="font-serif text-[clamp(1.85rem,3.5vw,2.4rem)] italic font-normal leading-[1.08]"
              >
                {activeTool.name}
              </h3>

              <p className="text-[0.92rem] leading-relaxed text-[var(--text-secondary)]">
                {activeTool.details}
              </p>

              <div className="grid gap-2.5 pt-1.5">
                <div className="mono-label">
                  VERIFIED PROJECTS USING {activeTool.name.toUpperCase()} ({linkedProjects.length})
                </div>

                {linkedProjects.length ? (
                  <div className="grid gap-2.5">
                    {linkedProjects.map(({ proj, num }) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          setActiveToolIdx(null);
                          onOpenProject(proj.id);
                        }}
                        className="flex items-center justify-between gap-3.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-left transition-all hover:translate-x-1 hover:border-[var(--border-strong)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={proj.image}
                            alt=""
                            className="h-9 w-[52px] shrink-0 rounded-[6px] border border-[var(--border)] object-cover"
                          />
                          <div className="min-w-0">
                            <div className="truncate font-mono text-[0.66rem] text-[var(--text-muted)] sm:text-[0.68rem]">
                              {num} · {proj.year} · {proj.tags[0] || activeTool.discipline}
                            </div>
                            <div className="truncate font-serif text-[1.04rem] italic text-[var(--text)] sm:text-[1.08rem]">
                              {proj.title}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 text-[0.9rem] text-[var(--text-muted)]">↗</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-[0.85rem] text-[var(--text-muted)]">
                    Applied across internal data workflows and system prototypes.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
