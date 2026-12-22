import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function ProjectModalInner({ project, projectIndex, onClose }) {
  const [activeTab, setActiveTab] = useState('case');
  const [slideIdx, setSlideIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const slides =
    Array.isArray(project.gallery) && project.gallery.length
      ? project.gallery
      : [{ src: project.image, label: 'Primary Interface & Overview' }];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const currentSlide = slides[slideIdx] || slides[0];
  const indexLabel = String(projectIndex + 1).padStart(2, '0');
  const primaryTag = (project.tags?.[0] || 'PROJECT').toUpperCase();

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="projectModalTitle"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[900] grid place-items-center bg-black/55 p-2.5 backdrop-blur-md sm:p-5"
    >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="no-scrollbar grid max-h-[92dvh] w-full max-w-[820px] gap-4 overflow-y-auto overscroll-contain rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 shadow-[var(--shadow-lg)] sm:max-h-[88vh] sm:gap-5 sm:p-7"
          >
            <div className="grid gap-2">
              <div className="mono-label">
                {indexLabel} · {primaryTag} · {project.year}
              </div>
              <h3
                id="projectModalTitle"
                className="font-serif text-[clamp(1.75rem,3.8vw,2.7rem)] italic font-normal leading-[1.05] tracking-[-0.02em]"
              >
                {project.title}
              </h3>
              <p className="text-[0.9rem] leading-relaxed text-[var(--text-secondary)] sm:text-[0.92rem]">
                {project.summary}
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2" role="tablist">
                  {[
                    { key: 'case', label: 'Case Study' },
                    { key: 'code', label: '</> Stack' },
                  ].map((tab) => {
                    const active = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.key)}
                        className={`min-h-[40px] whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors ${
                          active
                            ? 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="min-h-[40px] whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-[0.78rem] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                  >
                    {copied ? 'Copied ✓' : 'Share'}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] sm:h-8 sm:w-8"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>

            {activeTab === 'case' ? (
              <div className="grid gap-4 sm:gap-5">
                <div className="relative grid gap-2.5 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 sm:p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="max-w-[66%] truncate rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-2.5 py-1 font-mono text-[0.66rem] tracking-[0.06em] text-[var(--text-secondary)] sm:max-w-none sm:text-[0.68rem] sm:tracking-[0.08em]">
                      {String(slideIdx + 1).padStart(2, '0')} /{' '}
                      {String(slides.length).padStart(2, '0')} · {currentSlide?.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpanded((prev) => !prev)}
                      className="shrink-0 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-2.5 py-1 font-mono text-[0.66rem] tracking-[0.06em] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:text-[0.68rem]"
                    >
                      {expanded ? '⤡ Compact' : '⤢ Fit'}
                    </button>
                  </div>

                  <div
                    className={`relative flex items-center justify-center overflow-hidden rounded-[var(--radius-sm)] transition-[height] duration-300 ${
                      expanded ? 'h-[clamp(260px,52dvh,500px)]' : 'h-[clamp(190px,34dvh,340px)]'
                    }`}
                  >
                    {slides.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setSlideIdx((slideIdx - 1 + slides.length) % slides.length)}
                        aria-label="Previous slide"
                        className="absolute left-1.5 top-1/2 z-[2] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-glass-strong)] text-lg text-[var(--text)] transition-colors hover:bg-[var(--bg-elevated)] sm:left-2 sm:h-8 sm:w-8"
                      >
                        ‹
                      </button>
                    )}

                    <img
                      src={currentSlide?.src}
                      alt={currentSlide?.label || project.title}
                      className="h-full w-full rounded-[var(--radius-sm)] object-contain"
                    />

                    {slides.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setSlideIdx((slideIdx + 1) % slides.length)}
                        aria-label="Next slide"
                        className="absolute right-1.5 top-1/2 z-[2] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-glass-strong)] text-lg text-[var(--text)] transition-colors hover:bg-[var(--bg-elevated)] sm:right-2 sm:h-8 sm:w-8"
                      >
                        ›
                      </button>
                    )}
                  </div>

                  <div className="flex justify-center gap-1.5">
                    {slides.map((s, i) => (
                      <span
                        key={s.src + i}
                        className={`h-1.5 rounded-full transition-all ${
                          i === slideIdx
                            ? 'w-4 bg-[var(--text)]'
                            : 'w-1.5 bg-[var(--border-strong)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(130px,1fr))] sm:gap-2.5">
                  {slides.map((s, i) => (
                    <button
                      key={s.src + i}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      className={`relative h-[68px] overflow-hidden rounded-[var(--radius-sm)] border bg-[var(--bg-subtle)] p-1 transition-all sm:h-[76px] ${
                        i === slideIdx
                          ? 'border-[var(--text)] opacity-100'
                          : 'border-[var(--border)] opacity-70 hover:border-[var(--text)] hover:opacity-100'
                      }`}
                    >
                      <img src={s.src} alt={s.label} className="h-full w-full object-contain" />
                      <span className="absolute bottom-1.5 left-2 rounded bg-[var(--bg-glass-strong)] px-1.5 py-0.5 font-mono text-[0.62rem] text-[var(--text)]">
                        {String(i + 1).padStart(2, '0')} · {s.label.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-6 pt-1 sm:grid-cols-2">
                  <div className="grid content-start gap-2">
                    <h4 className="mono-label">OVERVIEW</h4>
                    <p className="text-[0.88rem] leading-[1.65] text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="grid content-start gap-2">
                    <h4 className="mono-label">IMPLEMENTATION</h4>
                    <p className="text-[0.88rem] leading-[1.65] text-[var(--text-secondary)]">
                      {project.details}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 border-t border-[var(--border)] pt-4">
                  <div className="mono-label">PROJECT STATS</div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <div className="mb-1 text-[0.75rem] text-[var(--text-muted)]">Role</div>
                      <div className="text-[0.84rem] font-medium text-[var(--text)]">
                        IT Junior &amp; Builder
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-[0.75rem] text-[var(--text-muted)]">
                        Stack / Context
                      </div>
                      <div className="text-[0.84rem] font-medium text-[var(--text)]">
                        {project.tags.slice(0, 2).join(' · ') || project.year}
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-[0.75rem] text-[var(--text-muted)]">Tech Stack</div>
                      <div className="text-[0.84rem] font-medium text-[var(--text)]">
                        {project.tags.join('  ·  ')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-3.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
                <div className="mono-label">TECHNOLOGIES &amp; ARCHITECTURE</div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-[0.88rem] leading-relaxed text-[var(--text-secondary)]">
                  {project.details}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-2.5">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                >
                  Open Live Site ↗
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  GitHub Repository
                </a>
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[40px] items-center justify-center font-mono text-[0.74rem] text-[var(--text-muted)] transition-colors hover:text-[var(--text)] sm:justify-start"
              >
                Inquire About Similar Project ↗
              </a>
            </div>
          </motion.div>
        </motion.div>
  );
}

export function ProjectModal({ project, projectIndex, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <ProjectModalInner
          key={project.id}
          project={project}
          projectIndex={projectIndex}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

export default function Projects({ projects, onSelectProject }) {
  return (
    <section id="work" className="py-[clamp(80px,11vw,136px)]">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-[clamp(40px,6vw,64px)] flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <span className="mono-label">01 · SELECTED WORK</span>
            <h2 className="mt-2.5 font-serif text-[clamp(2.4rem,5vw,3.8rem)] italic font-normal leading-[1.05] tracking-[-0.02em]">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-[440px] text-[0.95rem] text-[var(--text-secondary)]">
            Curated production builds, developer tooling, and design systems engineered for clarity
            and speed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-2">
          {projects.map((p, idx) => {
            const isSpotlight = projects.length > 3 && projects.length % 2 === 1 && idx === 0;
            return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className={`group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)] ${
                isSpotlight ? 'sm:col-span-2 lg:grid lg:grid-cols-[1.15fr_1fr]' : ''
              }`}
            >
              <div
                onClick={() => onSelectProject(p.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(p.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${p.title}`}
                className={`relative flex aspect-[16/10] cursor-pointer items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 ${
                  isSpotlight ? 'lg:aspect-auto lg:h-full lg:min-h-[320px] lg:border-b-0 lg:border-r lg:p-3.5' : ''
                }`}
              >
                <img
                  src={p.image}
                  alt={`${p.title} preview`}
                  loading="lazy"
                  width="800"
                  height="500"
                  className="h-full w-full rounded-[6px] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className={`flex flex-1 flex-col gap-3 p-5 sm:gap-3.5 sm:p-6 ${isSpotlight ? 'lg:justify-center lg:p-8' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className={`font-semibold leading-[1.35] ${isSpotlight ? 'text-[1.15rem] sm:text-[1.35rem]' : 'text-[1.1rem] sm:text-[1.15rem]'}`}>{p.title}</h3>
                  <span className="shrink-0 font-mono text-[0.72rem] text-[var(--text-muted)]">
                    {p.year}
                  </span>
                </div>

                <p className="flex-1 text-[0.88rem] leading-relaxed text-[var(--text-secondary)]">
                  {p.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[0.74rem]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(p.id)}
                    className="inline-flex min-h-[40px] items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
                  >
                    Details ↗
                  </button>
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
                  >
                    Live Demo ↗
                  </a>
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
