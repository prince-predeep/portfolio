import React from 'react';
import { Database, Globe, HardDrive, Layers, Network, Search } from 'lucide-react';

export function ShikshaMitraSchematic() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
        <span>Offline-First Electron Architecture</span>
        <span className="rounded bg-[var(--emerald-soft)] px-1.5 py-0.5 text-[var(--emerald)]">
          Zero-Internet Mode
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
            Hindi / Odia UI
          </div>
          <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
            Teacher &amp; Student dashboards, quizzes, streaks
          </p>
        </div>

        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <HardDrive className="h-3.5 w-3.5 text-[var(--emerald)]" />
            Local Storage
          </div>
          <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
            Offline quiz state, scores &amp; deferred sync queue
          </p>
        </div>

        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Layers className="h-3.5 w-3.5 text-[var(--ink)]" />
            Electron Shell
          </div>
          <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
            Packaged for low-end rural school hardware
          </p>
        </div>
      </div>
    </div>
  );
}

export function RagPipelineSchematic() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
        <span>Hybrid Legal Retrieval Flow</span>
        <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[var(--accent)]">
          SIH · In Progress
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Database className="h-3.5 w-3.5 text-[var(--accent)]" />
            Cleaned Corpus
          </div>
          <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
            Curated &amp; normalized MSME statutory sources
          </p>
        </div>

        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Network className="h-3.5 w-3.5 text-[var(--emerald)]" />
            Knowledge Graph
          </div>
          <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
            Entity-clause links for multi-hop legal context
          </p>
        </div>

        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Search className="h-3.5 w-3.5 text-[var(--ink)]" />
            Grounded RAG
          </div>
          <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
            Traceable answers to MSME compliance queries
          </p>
        </div>
      </div>
    </div>
  );
}
