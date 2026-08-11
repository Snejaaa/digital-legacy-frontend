// EmptyState — shown when a list or feature has no content yet.
// Includes an icon, message, and optional action button.

import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  message: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5 text-ink-400">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-ink-100">{title}</h3>
      <p className="mb-6 max-w-sm text-sm text-ink-400">{message}</p>
      {action}
    </div>
  );
}
