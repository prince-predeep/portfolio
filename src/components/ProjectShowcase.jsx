import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Users } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { RagPipelineSchematic, ShikshaMitraSchematic } from './ProjectSchematics';

const FILTERS = ['All', 'Full-Stack', 'Offline & Systems', 'AI & CV', 'Hackathons'];

export default function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedId, setExpandedId] = useState('eqwell');

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 border-t border-[var(--border)]">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
            01 / Selected Builds
          </span>
          <h2 className="mt-2 font-serif-editorial text-4xl tracking-tight text-[var(--ink)] sm:text-5xl">
            Projects built under real constraints.
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project categories">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-md px-3 py-1.5 font-mono-tech text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 space-y-6">
        {filtered.map((project) => {
          const isExpanded = expandedId === project.id;
          return (
            <article
              key={project.id}
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 transition-colors hover:border-[var(--ink-faint)]"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                {/* Main text column */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">{project.index}</span>
                    <span>·</span>
                    <span>{project.event}</span>
                    <span>·</span>
                    <span className="rounded bg-[var(--surface-alt)] px-2 py-0.5 text-[11px] text-[var(--ink)]">
                      {project.role}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                      {project.title}
                    </h3>
                    <span className="font-serif-editorial text-xl italic text-[var(--ink-muted)]">
                      {project.subtitle}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-[var(--ink-muted)]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[var(--ink)] px-3.5 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-85"
                      >
                        Visit Live Deployment
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleExpand(project.id)}
                      className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Hide behind-the-build <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Behind the build <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Visual / Schematic column */}
                <div className="lg:col-span-5">
                  {project.image ? (
                    <figure className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                      <img
                        src={project.image}
                        alt={project.imageCaption || project.title}
                        className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                      {project.imageCaption && (
                        <figcaption className="border-t border-[var(--border)] px-3 py-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {project.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  ) : project.schematic === 'shikshamitra' ? (
                    <ShikshaMitraSchematic />
                  ) : (
                    <RagPipelineSchematic />
                  )}
                </div>
              </div>

              {/* Expandable story drawer */}
              {isExpanded && (
                <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--bg)]/80 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-3xl">
                      <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
                        Context &amp; Lessons
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                        {project.story}
                      </p>
                    </div>
                    {project.collaborators.length > 0 && (
                      <div className="shrink-0 sm:text-right">
                        <div className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-faint)]">
                          <Users className="h-3 w-3" />
                          Collaborators
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1.5 sm:justify-end">
                          {project.collaborators.map((person) => (
                            <span
                              key={person}
                              className="rounded bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--ink-muted)] border border-[var(--border)]"
                            >
                              {person}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
