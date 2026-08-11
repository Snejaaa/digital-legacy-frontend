// Sidebar — the main left navigation panel.
// On desktop it is always visible; on mobile it slides in as an overlay.

import { X, Sparkles } from 'lucide-react';
import { navItems } from '@/config/navigation';
import { useNav } from '@/context/NavigationContext';
import { Avatar } from '@/components/ui/Avatar';
import type { User } from '@/types';

interface SidebarProps {
  user: User;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ user, open, onClose }: SidebarProps) {
  const { page, navigate } = useNav();

  const handleNavigate = (pageId: string) => {
    navigate(pageId);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-ink-950/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-72 flex-col border-r border-white/5 bg-ink-950/80 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 shadow-glow">
              <Sparkles className="h-5 w-5 text-ink-950" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-ink-50">Keepsake</h1>
              <p className="text-xs text-ink-500">Digital Legacy</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-400 hover:bg-white/8 hover:text-ink-50 lg:hidden focus-ring"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-3 py-2">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 focus-ring ${
                  page === item.id
                    ? 'bg-white/8 text-ink-50 shadow-soft'
                    : 'text-ink-400 hover:bg-white/5 hover:text-ink-100'
                }`}
              >
                <span className={page === item.id ? 'text-gold-400' : ''}>{item.icon}</span>
                {item.label}
                {page === item.id && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-gold-400" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* User profile */}
        <div className="border-t border-white/5 p-4">
          <button
            onClick={() => handleNavigate('settings')}
            className="flex w-full items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/5 focus-ring"
          >
            <Avatar src={user.avatarUrl} name={user.name} size="md" />
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-sm font-medium text-ink-50">{user.name}</p>
              <p className="truncate text-xs text-ink-500">{user.email}</p>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
