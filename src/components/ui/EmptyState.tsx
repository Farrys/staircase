import type { LucideIcon } from 'lucide-react';

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center shadow-soft">
      <Icon className="mx-auto h-12 w-12 text-text-secondary" />
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      {description && <p className="mx-auto mt-2 max-w-xl text-sm text-text-secondary">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
