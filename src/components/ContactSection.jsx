import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactSection({ profile, onToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Message must be at least 8 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onToast?.('Opening your email client...');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-[clamp(80px,11vw,136px)]">
      <div className="container-editorial grid grid-cols-1 items-start gap-[clamp(36px,5vw,64px)] md:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mono-label">08 · GET IN TOUCH</span>
          <h2 className="mt-2.5 font-serif text-[clamp(2.4rem,5vw,3.8rem)] italic font-normal leading-[1.05] tracking-[-0.02em]">
            Let&apos;s build something enduring.
          </h2>
          <p className="mt-4 max-w-[440px] text-[0.95rem] text-[var(--text-secondary)]">
            Available for freelance engagements, product engineering roles, or technical consulting.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7"
        >
          <div className="grid gap-1.5">
            <label htmlFor="contactName" className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Name
            </label>
            <input
              id="contactName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-3 text-base transition-colors focus:border-[var(--text)] focus:outline-none sm:text-[0.9rem]"
            />
            {errors.name && (
              <span className="font-mono text-[0.7rem] text-red-500" aria-live="polite">
                {errors.name}
              </span>
            )}
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="contactEmail" className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Email
            </label>
            <input
              id="contactEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              required
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-3 text-base transition-colors focus:border-[var(--text)] focus:outline-none sm:text-[0.9rem]"
            />
            {errors.email && (
              <span className="font-mono text-[0.7rem] text-red-500" aria-live="polite">
                {errors.email}
              </span>
            )}
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="contactMessage" className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Message
            </label>
            <textarea
              id="contactMessage"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project..."
              required
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-3 text-base transition-colors focus:border-[var(--text)] focus:outline-none sm:text-[0.9rem]"
            />
            {errors.message && (
              <span className="font-mono text-[0.7rem] text-red-500" aria-live="polite">
                {errors.message}
              </span>
            )}
          </div>

          <motion.button
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-[0.86rem] font-medium text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-hover-bg)] sm:w-fit sm:text-[0.84rem]"
          >
            Send Message ↗
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
