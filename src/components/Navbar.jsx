import { useState } from 'react';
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

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="pointer-events-none fixed top-4 left-0 right-0 z-[500] flex justify-center px-3">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-2.5 py-1.5 shadow-[var(--shadow-md)] backdrop-blur-md"
        >
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            aria-label="Back to Home"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] transition-transform hover:scale-105"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </a>

          <div className="relative hidden items-center lg:flex">
            {NAV_LINKS.map((item) => {
              const normalizedActive =
                activeSection === 'journey-stack' ? 'gallery' : activeSection;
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

          <div className="flex items-center gap-1.5 pl-1">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono text-[0.68rem] font-medium tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
              <span>{theme === 'dark' ? 'DARK' : 'LIGHT'}</span>
            </button>

            <a
              href={`mailto:${email}`}
              className="hidden items-center gap-1 rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-[0.76rem] font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Say hi <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="grid h-8 w-8 place-items-center rounded-full border border-[var(--border)] lg:hidden"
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[490] flex flex-col justify-between bg-[var(--bg)] px-6 pb-8 pt-24 md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {[...NAV_LINKS, { href: '#contact', label: 'Contact' }].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollTo(e, item.href)}
                    className="block font-serif text-3xl italic text-[var(--text)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
              <span className="mono-label">COLLECTION &apos;26</span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCmd?.();
                }}
                className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium"
              >
                ⌘K Quick Jump
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
