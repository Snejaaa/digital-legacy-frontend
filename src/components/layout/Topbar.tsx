// Topbar — the top navigation bar with search, notifications, and menu toggle.

import { Menu, Search, Bell } from 'lucide-react';
import { useNav } from '@/context/NavigationContext';
import { Avatar } from '@/components/ui/Avatar';
import type { User } from '@/types';

interface TopbarProps {
  user: User;
  unreadCount: number;
  onMenuClick: () => void;
}

export function Topbar({ user, unreadCount, onMenuClick }: TopbarProps) {
  const { navigate } = useNav();

  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Left: menu button + search */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 text-ink-300 hover:bg-white/8 hover:text-ink-50 lg:hidden focus-ring"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Search trigger */}
          <button
            onClick={() => navigate('search')}
            className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/5 px-4 py-2 text-sm text-ink-500 transition-all hover:border-white/15 hover:text-ink-300 focus-ring w-40 sm:w-64"
          >
            <Search className="h-4 w-4" />
            <span>Search memories...</span>
          </button>
        </div>

        {/* Right: notifications + avatar */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('notifications')}
            className="relative rounded-xl p-2.5 text-ink-300 transition-colors hover:bg-white/8 hover:text-ink-50 focus-ring"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 text-[10px] font-bold text-ink-950">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate('settings')}
            className="focus-ring rounded-full"
            aria-label="Profile"
          >
            <Avatar src={user.avatarUrl} name={user.name} size="sm" />
          </button>
        </div>
      </div>
    </header>
  );
}
