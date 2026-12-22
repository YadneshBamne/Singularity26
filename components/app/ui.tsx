import type { ReactNode } from 'react';

export const Card = ({ title, step, children, className = '' }: { title?: string; step?: number; children: ReactNode; className?: string }) => (
  <section className={`rounded-3xl bg-surface p-4 ${className}`}>
    {title && (
      <h2 className="mb-3 flex items-center gap-2 text-base font-medium">
        {step && <span className="grid size-7 place-items-center rounded-t-full rounded-b-md bg-tertiary text-sm">{step}</span>}
        {title}
      </h2>
    )}
    {children}
  </section>
);

export const Chip = ({ on, onClick, children, disabled, className = '' }: { on?: boolean; onClick: () => void; children: ReactNode; disabled?: boolean; className?: string }) => (
  <button type="button" disabled={disabled} aria-pressed={on} onClick={onClick}
    className={`min-h-11 rounded-full px-4 py-2 font-medium ${on ? 'bg-primary text-neutral' : 'bg-neutral text-primary'} ${className}`}>
    {children}
  </button>
);
