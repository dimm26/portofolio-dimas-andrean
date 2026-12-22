import { useState } from 'react';
import { motion } from 'framer-motion';
import NametagCard from './NametagCard';

export default function AboutSection({ profile }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="gallery" className="overflow-x-clip py-[clamp(72px,11vw,136px)]">
      <div className="container-editorial grid grid-cols-1 items-center gap-[clamp(36px,6vw,84px)] lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20"
        >
          <span className="mono-label">05 · ABOUT &amp; CAREER HIGHLIGHTS</span>
          <h2 className="mb-5 mt-2.5 text-[clamp(2.25rem,5vw,3.8rem)] font-normal leading-[1.06] tracking-[-0.03em]">
            Crafting systems
            <br />
            with <span className="serif-italic">clarity &amp; motion</span>
          </h2>
          <p className="mb-7 max-w-[520px] text-[0.94rem] leading-[1.7] text-[var(--text-secondary)] sm:text-[0.95rem]">
            I&apos;m {profile.name} ({profile.username}), an Informatics student based in{' '}
            {profile.location}. Across solo builds and collaborative projects, I design and engineer
            full-stack web apps, thoughtful UI/UX prototypes, interactive simulations, and reliable
            data pipelines.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-5 py-3 text-[0.84rem] font-medium text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-hover-bg)] sm:px-6"
            >
              Printable Resume / CV
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-[11px] font-mono text-[0.74rem] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:px-[18px] sm:text-[0.76rem]"
            >
              <span className="truncate">{copied ? 'Copied ✓' : profile.email}</span>
            </motion.button>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-3 text-[0.84rem] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              Inquire ↗
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <NametagCard profile={profile} />
        </motion.div>
      </div>
    </section>
  );
}
