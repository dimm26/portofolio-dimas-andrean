import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function CredentialsSection({ items }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section id="credentials" className="py-[clamp(80px,11vw,136px)]">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-[clamp(40px,6vw,64px)]"
        >
          <span className="mono-label">06 · TIMELINE</span>
          <h2 className="mt-2.5 font-serif text-[clamp(2.4rem,5vw,3.8rem)] italic font-normal leading-[1.05] tracking-[-0.02em]">
            Credentials
          </h2>
        </motion.div>

        <div ref={timelineRef} className="relative max-w-[780px] pl-[34px]">
          <div
            aria-hidden="true"
            className="absolute bottom-1.5 left-[7px] top-1.5 w-px bg-[var(--border)]"
          >
            <motion.div
              style={{ scaleY, transformOrigin: 'top' }}
              className="h-full w-full bg-[var(--text)]"
            />
          </div>

          <div>
            {items.map((c, idx) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative pb-9 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-[9px] w-[9px] rounded-full border-2 border-[var(--text)] bg-[var(--bg)]"
                />
                <div className="mb-1.5 font-mono text-[0.72rem] text-[var(--text-muted)]">
                  {c.date}
                </div>
                <h3 className="mb-1 text-[1.15rem] font-semibold">{c.title}</h3>
                <div className="mb-2 text-[0.88rem] text-[var(--text-secondary)]">{c.org}</div>
                <p className="text-[0.88rem] text-[var(--text-muted)]">{c.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
