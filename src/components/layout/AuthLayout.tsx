// AuthLayout — shared layout for Login and Register pages.
// A split-screen: premium image on the left, form on the right.

import type { ReactNode } from 'react';
import { Sparkles } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="ambient-bg flex min-h-screen">
      {/* Left: visual panel (hidden on small screens) */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        <img
          src="https://images.pexels.com/photos/8848784/pexels-photo-8848784.jpeg?auto=compress&cs=tinysrgb&h=900&w=800"
          alt="Family memories"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950/80 via-ink-950/40 to-ink-950/80" />

        {/* Overlay text */}
        <div className="absolute bottom-0 left-0 right-0 p-12">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 shadow-glow">
              <Sparkles className="h-5 w-5 text-ink-950" />
            </div>
            <span className="text-xl font-bold text-white">Keepsake</span>
          </div>
          <h2 className="text-3xl font-bold leading-tight text-white">
            Your Life,<br />Beautifully Preserved.
          </h2>
          <p className="mt-3 max-w-md text-ink-200">
            Memories, stories, and moments — all in one place. A personal vault for everything that matters.
          </p>
        </div>
      </div>

      {/* Right: form area */}
      <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 shadow-glow">
              <Sparkles className="h-5 w-5 text-ink-950" />
            </div>
            <span className="text-xl font-bold text-ink-50">Keepsake</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
