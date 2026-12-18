import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { COMPETITIVE_STATS, PROFILE } from '../data/portfolio';

export default function Hero() {
  const { leetcode, codechef } = COMPETITIVE_STATS;

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 md:pt-18 md:pb-22">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left column: honest narrative */}
        <div className="lg:col-span-7 animate-enter">
          <div className="mb-6 flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" />
              VIT Chennai · M.Tech Software Eng.
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--ink-faint)]">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="font-serif-editorial text-5xl leading-[1.03] tracking-tight text-[var(--ink)] sm:text-6xl md:text-[4.25rem]">
            Learning by <span className="italic text-[var(--accent)]">shipping</span>, one project
            at a time.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            I&apos;m <strong className="font-semibold text-[var(--ink)]">{PROFILE.name}</strong> — an
            Integrated M.Tech Software Engineering student at VIT Chennai (CGPA{' '}
            <span className="font-mono-tech text-sm font-medium text-[var(--ink)]">
              {PROFILE.education.cgpa}
            </span>
            ) focused on gaining real-world experience and continuously growing as a developer. I
            enjoy coordinating teams at hackathons, practicing competitive programming, and getting
            better with every build.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 text-xs font-mono-tech text-[var(--ink-muted)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              github.com/prince-predeep
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              LeetCode · {leetcode.handle}
            </a>
            <a
              href={PROFILE.links.codechef}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              CodeChef · {codechef.handle}
            </a>
          </div>
        </div>

        {/* Right column: Portrait frame */}
        <aside className="lg:col-span-5 animate-enter flex justify-center lg:justify-end" style={{ animationDelay: '90ms' }}>
          <div className="w-full max-w-sm overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
            <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-white">
              <img
                src={`${import.meta.env.BASE_URL}images/prince-photo.jpg`}
                alt="Prince Predeep portrait"
                className="aspect-square w-full object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 pb-1">
              <div>
                <div className="text-sm font-semibold text-[var(--ink)]">{PROFILE.name}</div>
                <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  Software Engineering · VIT Chennai
                </div>
              </div>
              <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                {PROFILE.motto}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
