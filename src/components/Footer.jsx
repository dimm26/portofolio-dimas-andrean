import { useEffect, useState } from 'react';

export default function Footer({ profile }) {
  const [clock, setClock] = useState('LOCAL TIME · --:--:--');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: profile.timezone || 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setClock(`LOCAL TIME · ${formatted}`);
      } catch {
        setClock('LOCAL TIME · WIB');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, [profile.timezone]);

  return (
    <footer className="border-t border-[var(--border)] py-10 pb-24 font-mono text-[0.74rem] text-[var(--text-muted)]">
      <div className="container-editorial flex flex-wrap items-center justify-between gap-4">
        <span>© 2026 {profile.name}</span>

        <div className="flex flex-wrap gap-4">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text)]"
            >
              {s.label} ↗
            </a>
          ))}
        </div>

        <span>{clock}</span>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-full px-3.5 py-2 text-[0.72rem] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
