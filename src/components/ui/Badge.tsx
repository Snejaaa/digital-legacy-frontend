// Badge — small pill-shaped labels for tags, privacy levels, status, etc.

import type { ReactNode } from 'react';

type BadgeColor = 'gold' | 'sage' | 'neutral' | 'blue' | 'red';

interface BadgeProps {
  children: ReactNode;
  color?: BadgeColor;
  className?: string;
}

const colors: Record<BadgeColor, string> = {
  gold: 'bg-gold-500/15 text-gold-300 border-gold-500/20',
  sage: 'bg-sage-500/15 text-sage-300 border-sage-500/20',
  neutral: 'bg-white/8 text-ink-300 border-white/10',
  blue: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
  red: 'bg-error/15 text-error border-error/20',
};

export function Badge({ children, color = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${colors[color]} ${className}`}
    >
      {children}
    </span>
  );
}
