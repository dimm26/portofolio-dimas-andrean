import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#work', label: 'Projects' },
  { href: '#stack', label: 'Tech Stack' },
  { href: '#expertise', label: 'Tools' },
  { href: '#highlights', label: 'Workflow' },
  { href: '#gallery', label: 'About' },
  { href: '#events-milestones', label: 'Gallery' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#resume', label: 'Resume' },
];

export default function Navbar({ activeSection, theme, onToggleTheme, email, onOpenCmd }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizedActive = activeSection === 'journey-stack' ? 'gallery' : activeSection;

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="pointer-events-none fixed left-0 right-0 top-[max(12px,env(safe-area-inset-top))] z-[500] flex justify-center px-3 sm:top-4">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-1.5 shadow-[var(--shadow-md)] backdrop-blur-md sm:gap-1.5 sm:px-2.5"
        >
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            aria-label="Back to Home"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] transition-transform hover:scale-105 sm:h-8 sm:w-8"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </a>

          <div className="relative hidden items-center lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = `#${normalizedActive}` === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollTo(e, item.href)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.76rem] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 pl-0.5 sm:pl-1">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 font-mono text-[0.68rem] font-medium tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:h-auto sm:px-2.5 sm:py-1.5"
            >
              <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
              <span className="hidden min-[380px]:inline">
                {theme === 'dark' ? 'DARK' : 'LIGHT'}
              </span>
            </button>

            <a
              href={`mailto:${email}`}
              className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-[0.76rem] font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Say hi <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/60 lg:hidden"
            >
              <span className="flex flex-col gap-1">
                <span
                  className={`block h-0.5 w-3.5 bg-current transition-transform ${
                    mobileOpen ? 'translate-y-[3px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-3.5 bg-current transition-transform ${
                    mobileOpen ? '-translate-y-[3px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="no-scrollbar fixed inset-0 z-[490] flex flex-col justify-between overflow-y-auto overscroll-contain bg-[var(--bg)]/98 px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-24 backdrop-blur-md lg:hidden"
          >
            <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-2">
              {[...NAV_LINKS, { href: '#contact', label: 'Contact' }].map((item) => {
                const isActive = `#${normalizedActive}` === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => scrollTo(e, item.href)}
                      className={`flex min-h-[46px] items-center justify-between border-b border-[var(--border-subtle)] py-2 font-serif text-[clamp(1.6rem,6.5vw,2.2rem)] italic transition-colors ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono text-[0.62rem] not-italic tracking-[0.14em] text-[var(--accent)]">
                          ACTIVE
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--btn-primary-text)]"
                >
                  Say hi <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCmd?.();
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border)] px-4 py-2.5 font-mono text-[0.74rem] text-[var(--text-secondary)]"
                >
                  Quick Jump
                </button>
              </div>
              <span className="mono-label">COLLECTION &apos;26</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
