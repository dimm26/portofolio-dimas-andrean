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
    <footer className="border-t border-[var(--border)] pb-[max(92px,calc(env(safe-area-inset-bottom)+76px))] pt-10 font-mono text-[0.74rem] text-[var(--text-muted)] sm:pb-24">
      <div className="container-editorial flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:flex-wrap sm:text-left">
        <span>© 2026 {profile.name}</span>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-[var(--text)]"
            >
              {s.label} ↗
            </a>
          ))}
        </div>

        <span>{clock}</span>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-[0.72rem] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
