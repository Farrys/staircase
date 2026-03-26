import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface BaseProps {
  label: string;
  error?: string;
}

export function Input({
  label,
  error,
  className = '',
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-text-primary">{label}</span>
      <input className={`w-full rounded-xl border border-border px-4 py-3 outline-none transition focus:border-brand ${className}`} {...props} />
      {error && <span className="text-xs text-status-danger">{error}</span>}
    </label>
  );
}

export function Textarea({
  label,
  error,
  className = '',
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-text-primary">{label}</span>
      <textarea className={`min-h-32 w-full rounded-xl border border-border px-4 py-3 outline-none transition focus:border-brand ${className}`} {...props} />
      {error && <span className="text-xs text-status-danger">{error}</span>}
    </label>
  );
}
