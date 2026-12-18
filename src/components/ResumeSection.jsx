import { motion } from 'framer-motion';

export default function ResumeSection({ resumeUrl }) {
  return (
    <section id="resume" className="py-[clamp(80px,11vw,136px)]">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-[clamp(28px,4vw,48px)] md:grid-cols-[1.2fr_1fr]"
        >
          <div>
            <span className="mono-label">07 · CURRICULUM VITAE</span>
            <h2 className="mt-2.5 font-serif text-[clamp(2.4rem,5vw,3.8rem)] italic font-normal leading-[1.05] tracking-[-0.02em]">
              Resume
            </h2>
            <p className="my-3.5 mb-6 max-w-[440px] text-[0.95rem] text-[var(--text-secondary)]">
              A concise overview of engineering experience, shipped systems, and academic background.
            </p>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={resumeUrl}
              download
              className="inline-flex items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-[0.84rem] font-medium text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-hover-bg)]"
            >
              Download CV (PDF) ↗
            </motion.a>
          </div>

          <div
            aria-label="Resume quick summary"
            className="grid gap-2.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-subtle)] p-[22px] font-mono text-[0.76rem] text-[var(--text-secondary)]"
          >
            <div>$ cat ./resume-summary.txt</div>
            <div>ROLE     : IT Junior &amp; Data Engineer</div>
            <div>FOCUS    : TypeScript, Go, Next.js, Cloud Native</div>
            <div>QUALITY  : 95+ Lighthouse · WCAG AA · 60fps UI</div>
            <div>STATUS   : Open to selective collaborations</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
