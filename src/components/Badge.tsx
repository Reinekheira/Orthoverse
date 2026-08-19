import type { ReactNode } from 'react';

export function Badge({
  children,
  tone = 'brand',
}: {
  children: ReactNode;
  tone?: 'brand' | 'cyan' | 'violet' | 'teal' | 'amber' | 'slate';
}) {
  const tones: Record<string, string> = {
    brand: 'border-brand-400/30 bg-brand-500/10 text-brand-200',
    cyan: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200',
    violet: 'border-violet-400/30 bg-violet-500/10 text-violet-200',
    teal: 'border-teal-400/30 bg-teal-500/10 text-teal-200',
    amber: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
    slate: 'border-white/15 bg-white/5 text-slate-300',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
