import React from 'react';
import { cn } from '../../lib/cn';

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    'not-started': 'bg-slate-100 text-slate-600',
    'in-progress': 'bg-brass-50 text-brass-600',
    complete: 'bg-forest-50 text-forest-700',
    blocked: 'bg-rust-50 text-rust-700',
    drafted: 'bg-brass-50 text-brass-600',
    'in-review': 'bg-ink-100 text-ink-700',
    approved: 'bg-forest-50 text-forest-700',
    open: 'bg-slate-100 text-slate-600',
    drafting: 'bg-brass-50 text-brass-600',
    submitted: 'bg-ink-100 text-ink-700',
    awarded: 'bg-forest-50 text-forest-700',
    lost: 'bg-rust-50 text-rust-700',
    pending: 'bg-slate-100 text-slate-600',
    'changes-requested': 'bg-rust-50 text-rust-700',
    won: 'bg-forest-50 text-forest-700',
  };
  const cls = map[status] ?? 'bg-slate-100 text-slate-600';
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize', cls)}>
      {status.replace(/-/g, ' ')}
    </span>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-xl font-semibold text-ink-800">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
    </div>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('rounded-lg border border-paper-200 bg-white shadow-card', className)}>{children}</div>;
}

export function EmptyState({ text }: { text: string }) {
  return <div className="rounded-md border border-dashed border-paper-300 bg-paper-50 p-6 text-center text-sm text-slate-500">{text}</div>;
}