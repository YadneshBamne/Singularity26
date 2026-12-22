import type { ReactNode } from 'react';

export const Panel = ({ title, shape = 'm-shape', children, className = '' }: { title: string; shape?: string; children: ReactNode; className?: string }) => (
  <section className={`rounded-3xl bg-[#2e1a15] p-4 ${className}`}>
    <h2 className="mb-3 flex items-center gap-2 text-base font-medium">
      <span className={`${shape} [--m-shape-size:14px] !bg-tertiary`} aria-hidden="true" />{title}
    </h2>
    {children}
  </section>
);

export const Chip = ({ on, onClick, children, disabled }: { on?: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" disabled={disabled} aria-pressed={on} onClick={onClick}
    className={`min-h-11 rounded-full px-4 py-2 font-medium ${on ? 'bg-tertiary text-primary' : 'bg-[#43302a] text-neutral'}`}>
    {children}
  </button>
);

export const Tag = ({ tone, children }: { tone: 'ok' | 'warn' | 'bad' | 'plain'; children: ReactNode }) => (
  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium text-primary ${
    { ok: 'bg-exotic-green', warn: 'bg-cat-mustard', bad: 'bg-[#ff7a6b]', plain: 'bg-surface' }[tone]}`}>
    {children}
  </span>
);
