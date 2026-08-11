// AppLayout — wraps every page with the sidebar + topbar shell.
// The main content area renders the current page.

import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { notificationService } from '@/services';
import type { User } from '@/types';

interface AppLayoutProps {
  user: User;
  children: ReactNode;
}

export function AppLayout({ user, children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Load unread notification count
  useEffect(() => {
    notificationService.getUnreadCount().then(setUnreadCount);
  }, []);

  return (
    <div className="ambient-bg min-h-screen">
      {/* Sidebar */}
      <Sidebar user={user} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area (offset for sidebar on desktop) */}
      <div className="lg:pl-72">
        <Topbar
          user={user}
          unreadCount={unreadCount}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-7xl animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
