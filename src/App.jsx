import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  CREDENTIALS,
  EVENTS_MILESTONES,
  EXPERTISE,
  HIGHLIGHTS,
  JOURNEY_STACK,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from './data/portfolioData';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionDivider from './components/SectionDivider';
import Projects, { ProjectModal } from './components/Projects';
import TechStack from './components/TechStack';
import ToolsSection from './components/ToolsSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import AboutSection from './components/AboutSection';
import JourneyStackSection from './components/JourneyStackSection';
import EventsMilestonesSection from './components/EventsMilestonesSection';
import CredentialsSection from './components/CredentialsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import {
  CommandPalette,
  CustomCursor,
  FloatingDocks,
  ScrollProgressBar,
  ShortcutsModal,
} from './components/Overlays';

const SECTION_IDS = [
  'home',
  'work',
  'stack',
  'expertise',
  'highlights',
  'gallery',
  'journey-stack',
  'events-milestones',
  'credentials',
  'resume',
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [overdrive, setOverdrive] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(window.__portoToastTimer);
    window.__portoToastTimer = setTimeout(() => setToastMsg(''), 2600);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(
    (originEvent) => {
      const next = theme === 'dark' ? 'light' : 'dark';
      const x = originEvent?.clientX ?? window.innerWidth / 2;
      const y = originEvent?.clientY ?? 36;
      document.documentElement.style.setProperty('--theme-x', `${x}px`);
      document.documentElement.style.setProperty('--theme-y', `${y}px`);

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !prefersReduced) {
        document.startViewTransition(() => setTheme(next));
      } else {
        setTheme(next);
      }
    },
    [theme]
  );

  // Zero-reflow Scroll-Spy for Navbar active indicator using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl+K, ?, "matrix" easter egg)
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        return;
      }
      if (!isInput && e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
        return;
      }
      if (!isInput && e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-10);
        if (buffer.endsWith('matrix')) {
          setOverdrive(true);
          showToast('MATRIX OVERDRIVE ACTIVE');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showToast]);

  const selectedProjectIdx = PROJECTS.findIndex((p) => p.id === selectedProjectId);
  const selectedProject = selectedProjectIdx >= 0 ? PROJECTS[selectedProjectIdx] : null;

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed -top-24 left-4 z-[9999] rounded-full bg-[var(--btn-primary-bg)] px-4 py-2.5 font-mono text-xs text-[var(--btn-primary-text)] transition-[top] focus:top-4"
      >
        Skip to content
      </a>

      <ScrollProgressBar />
      <CustomCursor />
      <Preloader ownerName={PROFILE.name} />

      <AnimatePresence>
        {overdrive && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            role="status"
            className="fixed left-1/2 top-20 z-[600] flex -translate-x-1/2 items-center gap-3 rounded-full border border-[var(--accent-border)] bg-[var(--bg-glass-strong)] px-4 py-1.5 font-mono text-[0.7rem] text-[var(--accent)] backdrop-blur-md"
          >
            <span>MATRIX OVERDRIVE ACTIVE</span>
            <button
              type="button"
              onClick={() => setOverdrive(false)}
              aria-label="Exit Matrix Overdrive"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        email={PROFILE.email}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main id="main">
        <Hero
          profile={PROFILE}
          theme={theme}
          overdrive={overdrive}
          onOpenCmd={() => setCmdOpen(true)}
        />

        <SectionDivider label="01 · WORKS" />
        <Projects projects={PROJECTS} onSelectProject={setSelectedProjectId} />

        <SectionDivider label="02 · STACK" />
        <TechStack items={TECH_STACK} />

        <SectionDivider label="03 · TOOLING" />
        <ToolsSection
          tools={EXPERTISE}
          projects={PROJECTS}
          onOpenProject={setSelectedProjectId}
        />

        <SectionDivider label="04 · HIGHLIGHTS" />
        <CapabilitiesSection
          items={HIGHLIGHTS}
          projects={PROJECTS}
          onOpenProject={setSelectedProjectId}
        />

        <SectionDivider label="05 · IDENTITY" />
        <AboutSection profile={PROFILE} />

        <JourneyStackSection items={JOURNEY_STACK} />

        <SectionDivider label="06 · GALLERY" />
        <EventsMilestonesSection
          items={EVENTS_MILESTONES}
          profile={PROFILE}
          theme={theme}
        />

        <SectionDivider label="07 · CREDENTIALS" />
        <CredentialsSection items={CREDENTIALS} />

        <SectionDivider label="07 · RESUME" />
        <ResumeSection
          profile={PROFILE}
          resumeUrl={PROFILE.resumeUrl}
          onToast={showToast}
        />

        <SectionDivider label="08 · CONTACT" />
        <ContactSection profile={PROFILE} onToast={showToast} />
      </main>

      <Footer profile={PROFILE} />

      <FloatingDocks
        onOpenShortcuts={() => setShortcutsOpen(true)}
        onToast={showToast}
      />

      <ProjectModal
        project={selectedProject}
        projectIndex={selectedProjectIdx}
        onClose={() => setSelectedProjectId(null)}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        profile={PROFILE}
        onToggleTheme={() => toggleTheme()}
      />

      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-[max(72px,calc(env(safe-area-inset-bottom)+56px))] left-1/2 z-[1200] max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--btn-primary-bg)] px-4 py-2 text-center font-mono text-[0.72rem] text-[var(--btn-primary-text)] shadow-[var(--shadow-md)] sm:bottom-16 sm:text-[0.74rem]"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
