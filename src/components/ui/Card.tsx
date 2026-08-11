// Card — a glassmorphism container used for all card-based content.
// This is the building block for memory cards, album cards, stat cards, etc.

import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export function Card({ children, className = '', onClick, hover = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`glass rounded-2xl shadow-card ${hover ? 'transition-all duration-300 hover:shadow-float hover:border-white/15 cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
