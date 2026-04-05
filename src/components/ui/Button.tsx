import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { Loader2 } from 'lucide-react';

export type Variant = 'primary' | 'secondary' | 'outline' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  fullWidth?: boolean;
}

const styles: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  secondary: 'bg-white text-brand hover:bg-brand-light',
  outline: 'border border-border bg-white text-text-primary hover:border-brand hover:text-brand',
  danger: 'bg-status-danger text-white hover:opacity-90',
};

export function getButtonClassName({
  className = '',
  variant = 'primary',
  fullWidth = false,
}: {
  className?: string;
  variant?: Variant;
  fullWidth?: boolean;
} = {}) {
  return `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;
}

export function Button({
  children,
  className = '',
  variant = 'primary',
  loading = false,
  fullWidth = false,
  disabled,
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={getButtonClassName({ className, variant, fullWidth })}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
