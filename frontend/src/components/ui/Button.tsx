import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      'bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed',
    secondary:
      'bg-white text-slate-900 border border-slate-300 hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed',
    danger:
      'bg-red-600 text-white hover:bg-red-500 disabled:bg-red-300 disabled:cursor-not-allowed',
  };

  return (
    <button
      className={`inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium shadow-sm transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}