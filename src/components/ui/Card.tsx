import type { HTMLAttributes, PropsWithChildren } from 'react';

export function Card({ children, className = '', ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div className={`rounded-2xl border border-border bg-white p-6 shadow-soft ${className}`} {...props}>
      {children}
    </div>
  );
}
