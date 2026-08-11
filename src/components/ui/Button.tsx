// Button — the main clickable element used everywhere.
//
// Variants:
//   primary  — gold gradient, used for main actions
//   secondary — glass surface, used for secondary actions
//   ghost    — transparent, used for subtle actions
//   danger   — red, used for delete actions
//
// Sizes: sm, md, lg

import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 font-semibold hover:from-gold-200 hover:to-gold-400 shadow-soft',
  secondary:
    'glass-light text-ink-50 hover:bg-white/10 border border-white/10',
  ghost:
    'text-ink-300 hover:text-ink-50 hover:bg-white/5',
  danger:
    'bg-error/90 text-white hover:bg-error shadow-soft',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center transition-all duration-200 focus-ring active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
