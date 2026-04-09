import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      'border border-blue-600 bg-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 disabled:cursor-not-allowed disabled:border-blue-300 disabled:bg-blue-300',
    secondary:
      'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60',
    danger:
      'border border-red-600 bg-red-600 text-white hover:bg-red-700 hover:border-red-700 disabled:cursor-not-allowed disabled:border-red-300 disabled:bg-red-300',
    ghost:
      'border border-transparent bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-60',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}