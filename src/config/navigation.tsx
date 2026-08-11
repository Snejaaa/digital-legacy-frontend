// Navigation items — the single source of truth for the sidebar.
// Adding or removing a nav item here updates the sidebar automatically.

import type { ReactNode } from 'react';
import {
  LayoutDashboard, Calendar, Images, BookOpen, FolderLock,
  Users, Sparkles, Search, Bell, Settings, Shield,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: ReactNode;
}

export const navItems: NavItem[] = [
  { id: 'dashboard',    label: 'Dashboard',    icon: <LayoutDashboard className="h-5 w-5" /> },
  { id: 'timeline',     label: 'Timeline',     icon: <Calendar className="h-5 w-5" /> },
  { id: 'albums',       label: 'Albums',       icon: <Images className="h-5 w-5" /> },
  { id: 'journal',      label: 'Journal',      icon: <BookOpen className="h-5 w-5" /> },
  { id: 'documents',    label: 'Documents',    icon: <FolderLock className="h-5 w-5" /> },
  { id: 'family-tree',  label: 'Family Tree',  icon: <Users className="h-5 w-5" /> },
  { id: 'ai-memories',  label: 'AI Memories',  icon: <Sparkles className="h-5 w-5" /> },
  { id: 'search',       label: 'Search',       icon: <Search className="h-5 w-5" /> },
  { id: 'notifications',label: 'Notifications',icon: <Bell className="h-5 w-5" /> },
  { id: 'settings',     label: 'Settings',     icon: <Settings className="h-5 w-5" /> },
  { id: 'admin',        label: 'Admin',        icon: <Shield className="h-5 w-5" /> },
];
