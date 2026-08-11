// App — the root component that ties everything together.
//
// HOW THIS WORKS (for Sneha):
//   1. If the user is not logged in, show Login or Register.
//   2. If logged in, show the AppLayout (sidebar + topbar) with the current page inside.
//   3. Navigation is handled by a simple "page" string — no router library needed.
//      When you click a sidebar link, it changes the page string and this component
//      renders the matching page. Simple and easy to understand.
//
//   Later, if you need real URLs (e.g. /albums/a1), you can replace this with
//   React Router. But for now, this keeps things minimal and beginner-friendly.

import { useState, useCallback } from 'react';
import { NavigationContext } from '@/context/NavigationContext';
import { AppLayout } from '@/components/layout/AppLayout';
import type { User } from '@/types';

// Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { Dashboard } from '@/pages/Dashboard';
import { TimelinePage } from '@/pages/TimelinePage';
import { AlbumsPage } from '@/pages/AlbumsPage';
import { AlbumDetailPage } from '@/pages/AlbumDetailPage';
import { MemoryDetailPage } from '@/pages/MemoryDetailPage';
import { JournalPage } from '@/pages/JournalPage';
import { DocumentsPage } from '@/pages/DocumentsPage';
import { FamilyTreePage } from '@/pages/FamilyTreePage';
import { AIMemoriesPage } from '@/pages/AIMemoriesPage';
import { SearchPage } from '@/pages/SearchPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { AdminPage } from '@/pages/AdminPage';

function App() {
  // Auth state — null means not logged in
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Navigation state — which page is currently shown
  const [page, setPage] = useState('dashboard');
  const [params, setParams] = useState<Record<string, string>>({});

  // Navigate to a new page (called by sidebar links, buttons, etc.)
  const navigate = useCallback((newPage: string, newParams: Record<string, string> = {}) => {
    setPage(newPage);
    setParams(newParams);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // --- Not logged in: show auth screens ---
  if (!user) {
    if (authMode === 'register') {
      return (
        <RegisterPage
          onRegister={(u) => setUser(u)}
          onSwitchToLogin={() => setAuthMode('login')}
        />
      );
    }
    return (
      <LoginPage
        onLogin={(u) => setUser(u)}
        onSwitchToRegister={() => setAuthMode('register')}
      />
    );
  }

  // --- Logged in: show the app ---
  // This function picks the right page component based on the "page" string.
  const renderPage = () => {
    switch (page) {
      case 'dashboard':      return <Dashboard user={user} />;
      case 'timeline':       return <TimelinePage />;
      case 'albums':         return <AlbumsPage />;
      case 'album-detail':   return <AlbumDetailPage albumId={params.albumId} />;
      case 'memory-detail':  return <MemoryDetailPage memoryId={params.memoryId} />;
      case 'journal':        return <JournalPage />;
      case 'documents':      return <DocumentsPage />;
      case 'family-tree':    return <FamilyTreePage />;
      case 'ai-memories':    return <AIMemoriesPage />;
      case 'search':         return <SearchPage />;
      case 'notifications':  return <NotificationsPage />;
      case 'settings':       return <SettingsPage user={user} onLogout={() => setUser(null)} />;
      case 'admin':          return <AdminPage />;
      default:               return <Dashboard user={user} />;
    }
  };

  return (
    <NavigationContext.Provider value={{ page, params, navigate }}>
      <AppLayout user={user}>
        {renderPage()}
      </AppLayout>
    </NavigationContext.Provider>
  );
}

export default App;
