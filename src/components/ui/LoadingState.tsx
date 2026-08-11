// LoadingState — shimmer skeleton blocks shown while data loads.
// Used on every page while waiting for service calls to return.

interface LoadingStateProps {
  count?: number;
  className?: string;
}

// Grid of skeleton cards (for album grids, memory grids, etc.)
export function LoadingGrid({ count = 6, className = '' }: LoadingStateProps) {
  return (
    <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass overflow-hidden rounded-2xl">
          <div className="skeleton aspect-video w-full" />
          <div className="space-y-3 p-5">
            <div className="skeleton h-4 w-3/4 rounded-lg" />
            <div className="skeleton h-3 w-1/2 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Simple centered spinner
export function LoadingSpinner({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center py-16 ${className}`}>
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-gold-400" />
    </div>
  );
}

// Inline text loading indicator
export function LoadingDots() {
  return (
    <span className="inline-flex gap-1">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
    </span>
  );
}
