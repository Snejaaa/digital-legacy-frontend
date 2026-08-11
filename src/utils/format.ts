// Utility helpers used across the app.
// Kept simple and beginner-friendly.

// Format an ISO date string into a readable format: "Jul 15, 2026"
export function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Format date as month + year: "Jul 2026"
export function formatMonthYear(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  });
}

// Get just the year from an ISO date: "2026"
export function getYear(iso: string): string {
  return new Date(iso).getFullYear().toString();
}

// Format a relative time: "2 days ago", "Just now"
export function timeAgo(iso: string): string {
  const now = new Date();
  const date = new Date(iso);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Just now';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

// Get the file type icon name for a document
export function fileIconColor(fileType: string): string {
  const colors: Record<string, string> = {
    pdf: 'text-error',
    jpg: 'text-sage-400',
    png: 'text-sage-400',
    doc: 'text-blue-400',
    docx: 'text-blue-400',
  };
  return colors[fileType.toLowerCase()] || 'text-ink-400';
}
