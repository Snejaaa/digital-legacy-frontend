// TimelinePage — a beautiful chronological view of life memories.
// Memories are grouped by year and displayed as timeline events.

import { useEffect, useState } from 'react';
import { Calendar, ImageOff } from 'lucide-react';
import type { Memory } from '@/types';
import { memoryService } from '@/services';
import { useNav } from '@/context/NavigationContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { TimelineItem } from '@/components/cards/TimelineItem';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingState';

export function TimelinePage() {
  const { navigate } = useNav();
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    memoryService.getAll().then((data) => {
      // Sort by date, newest first
      const sorted = [...data].sort((a, b) => b.date.localeCompare(a.date));
      setMemories(sorted);
      setLoading(false);
    });
  }, []);

  // Group memories by year
  const grouped = memories.reduce<Record<string, Memory[]>>((acc, memory) => {
    const year = new Date(memory.date).getFullYear().toString();
    if (!acc[year]) acc[year] = [];
    acc[year].push(memory);
    return acc;
  }, {});

  const years = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  if (loading) {
    return (
      <div>
        <PageHeader title="Life Timeline" subtitle="Your memories in chronological order." />
        <LoadingSpinner />
      </div>
    );
  }

  if (memories.length === 0) {
    return (
      <div>
        <PageHeader title="Life Timeline" subtitle="Your memories in chronological order." />
        <EmptyState
          icon={<Calendar className="h-8 w-8" />}
          title="No memories yet"
          message="Start adding memories to see them appear on your timeline."
          action={<Button onClick={() => navigate('albums')}>Add your first memory</Button>}
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Life Timeline" subtitle="Your memories in chronological order." />

      <div className="space-y-12">
        {years.map((year) => (
          <div key={year}>
            {/* Year header */}
            <div className="mb-6 flex items-center gap-4">
              <h2 className="text-4xl font-bold text-gradient">{year}</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
              <span className="text-sm text-ink-500">
                {grouped[year].length} {grouped[year].length === 1 ? 'memory' : 'memories'}
              </span>
            </div>

            {/* Timeline items */}
            <div>
              {grouped[year].map((memory, i) => (
                <TimelineItem
                  key={memory.id}
                  memory={memory}
                  isLast={i === grouped[year].length - 1}
                  onClick={() => navigate('memory-detail', { memoryId: memory.id })}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
