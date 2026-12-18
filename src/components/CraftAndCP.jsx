import React from 'react';
import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { COMPETITIVE_STATS, PROFILE, SKILLS } from '../data/portfolio';

export default function CraftAndCP() {
  const { leetcode, codechef } = COMPETITIVE_STATS;
  const easyPct = (leetcode.easy.solved / leetcode.totalSolved) * 100;
  const medPct = (leetcode.medium.solved / leetcode.totalSolved) * 100;
  const hardPct = (leetcode.hard.solved / leetcode.totalSolved) * 100;

  return (
    <section id="craft" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 border-t border-[var(--border)]">
      <div>
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          02 / Competitive Programming &amp; Stack
        </span>
        <h2 className="mt-2 font-serif-editorial text-4xl tracking-tight text-[var(--ink)] sm:text-5xl">
          Daily problem solving meets product craft.
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: CP & Education */}
        <div className="space-y-6 lg:col-span-6">
          {/* LeetCode card */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono-tech text-xs text-[var(--ink-faint)]">
                  LeetCode · @{leetcode.handle}
                </div>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold tracking-tight text-[var(--ink)]">
                    {leetcode.totalSolved}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    problems solved · Rank #{leetcode.rank}
                  </span>
                </div>
              </div>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                Profile <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Segmented breakdown bar */}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)] flex">
              <div
                style={{ width: `${easyPct}%` }}
                className="bg-[var(--emerald)]"
                title={`Easy: ${leetcode.easy.solved}`}
              />
              <div
                style={{ width: `${medPct}%` }}
                className="bg-amber-500"
                title={`Medium: ${leetcode.medium.solved}`}
              />
              <div
                style={{ width: `${hardPct}%` }}
                className="bg-[var(--accent)]"
                title={`Hard: ${leetcode.hard.solved}`}
              />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 font-mono-tech text-xs">
              <div className="rounded-md bg-[var(--bg)] px-2.5 py-2 border border-[var(--border)]">
                <span className="text-[var(--emerald)]">Easy</span>
                <div className="mt-0.5 font-semibold text-[var(--ink)]">
                  {leetcode.easy.solved}
                  <span className="text-[var(--ink-faint)]">/{leetcode.easy.total}</span>
                </div>
              </div>
              <div className="rounded-md bg-[var(--bg)] px-2.5 py-2 border border-[var(--border)]">
                <span className="text-amber-600 dark:text-amber-400">Medium</span>
                <div className="mt-0.5 font-semibold text-[var(--ink)]">
                  {leetcode.medium.solved}
                  <span className="text-[var(--ink-faint)]">/{leetcode.medium.total}</span>
                </div>
              </div>
              <div className="rounded-md bg-[var(--bg)] px-2.5 py-2 border border-[var(--border)]">
                <span className="text-[var(--accent)]">Hard</span>
                <div className="mt-0.5 font-semibold text-[var(--ink)]">
                  {leetcode.hard.solved}
                  <span className="text-[var(--ink-faint)]">/{leetcode.hard.total}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
              <span className="rounded bg-[var(--surface-alt)] px-2 py-1">
                {leetcode.maxStreak}-day max streak
              </span>
              <span className="rounded bg-[var(--surface-alt)] px-2 py-1">
                {leetcode.badges} badges ({leetcode.recentBadge})
              </span>
              <span className="rounded bg-[var(--surface-alt)] px-2 py-1">
                {leetcode.solutionsPosted} community solutions
              </span>
            </div>
          </div>

          {/* CodeChef + Education */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent)]">
                  <Award className="h-3.5 w-3.5" />
                  CodeChef CP Team
                </span>
                <a
                  href={PROFILE.links.codechef}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--ink-faint)] hover:text-[var(--ink)]"
                  aria-label="CodeChef profile"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-2 text-2xl font-bold text-[var(--ink)]">
                {codechef.rating}{' '}
                <span className="font-mono-tech text-sm font-medium text-[var(--ink-muted)]">
                  ({codechef.stars} · {codechef.division})
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                Selected member of the <strong className="text-[var(--ink)]">{codechef.team}</strong>{' '}
                ({PROFILE.regId}); competing in weekly CodeChef contests.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--emerald)]">
                <GraduationCap className="h-3.5 w-3.5" />
                Education
              </div>
              <div className="mt-2 font-semibold text-[var(--ink)]">
                {PROFILE.education.institution}
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">{PROFILE.education.degree}</p>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5 font-mono-tech text-xs">
                <span className="text-[var(--ink-faint)]">{PROFILE.education.period}</span>
                <span className="font-semibold text-[var(--ink)]">
                  CGPA {PROFILE.education.cgpa}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Technical Stack Matrix */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-6">
          <div className="border-b border-[var(--border)] pb-3.5">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-faint)]">
              Technical Toolkit
            </span>
            <h3 className="mt-1 font-serif-editorial text-2xl text-[var(--ink)]">
              Languages, systems &amp; everyday tools
            </h3>
          </div>

          <div className="mt-5 space-y-5">
            {SKILLS.map((category) => (
              <div key={category.group}>
                <div className="mb-2 font-mono-tech text-xs text-[var(--ink-muted)]">
                  {category.group}
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm font-medium text-[var(--ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
