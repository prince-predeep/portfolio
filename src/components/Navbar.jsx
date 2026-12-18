import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Navbar({ theme, onToggleTheme }) {
  const navItems = [
    { label: 'Projects', href: '#projects' },
    { label: 'Competitive Programming', href: '#craft' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--ink)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] font-mono-tech text-xs font-semibold transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            {PROFILE.monogram}
          </span>
          <span className="font-semibold">{PROFILE.name}</span>
          <span className="hidden md:inline font-mono-tech text-xs text-[var(--ink-faint)]">
            / {PROFILE.regId}
          </span>
        </a>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Daylight Paper mode' : 'Switch to Terminal Dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink-faint)] hover:text-[var(--ink)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
