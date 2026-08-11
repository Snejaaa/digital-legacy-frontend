// Simple navigation context — no router library needed.
//
// HOW THIS WORKS (for Sneha):
//   The whole app uses a single "page" string to know which screen to show.
//   When a user clicks a sidebar link, we call navigate('albums') and the
//   App component renders the matching page. Simple and easy to understand.
//
//   Later you can replace this with React Router if you need URLs,
//   but for now this keeps things minimal and beginner-friendly.

import { createContext, useContext } from 'react';

export interface NavigationContextValue {
  page: string;
  params: Record<string, string>; // e.g. { albumId: 'a1' } for album detail
  navigate: (page: string, params?: Record<string, string>) => void;
}

export const NavigationContext = createContext<NavigationContextValue>({
  page: 'dashboard',
  params: {},
  navigate: () => {},
});

// Shortcut hook so components can access navigation easily
export function useNav() {
  return useContext(NavigationContext);
}
