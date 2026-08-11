// TimelineItem — a single event in the chronological timeline.
// Shows the date, title, description, image, and tags.

import { Calendar, MapPin } from 'lucide-react';
import type { Memory } from '@/types';
import { formatDate } from '@/utils/format';
import { Badge } from '@/components/ui/Badge';

interface TimelineItemProps {
  memory: Memory;
  onClick?: () => void;
  isLast?: boolean;
}

export function TimelineItem({ memory, onClick, isLast = false }: TimelineItemProps) {
  return (
    <div className="relative flex gap-6 pb-10 last:pb-0">
      {/* Vertical line */}
      {!isLast && (
        <div className="absolute left-[19px] top-12 bottom-0 w-px bg-gradient-to-b from-white/15 to-transparent" />
      )}

      {/* Dot */}
      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/30 bg-ink-900 shadow-glow">
        <div className="h-2.5 w-2.5 rounded-full bg-gold-400" />
      </div>

      {/* Content */}
      <div
        onClick={onClick}
        className="group flex-1 cursor-pointer"
      >
        <div className="mb-2 flex items-center gap-2 text-sm text-ink-400">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(memory.date)}
          {memory.location && (
            <>
              <span>·</span>
              <MapPin className="h-3.5 w-3.5" />
              {memory.location}
            </>
          )}
        </div>

        <div className="glass overflow-hidden rounded-2xl transition-all duration-300 group-hover:shadow-float group-hover:border-white/15">
          {memory.imageUrl && (
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={memory.imageUrl}
                alt={memory.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
            </div>
          )}
          <div className="p-5">
            <h3 className="mb-2 text-lg font-semibold text-ink-50">{memory.title}</h3>
            <p className="mb-3 text-sm text-ink-400 line-clamp-2">{memory.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {memory.tags.map((tag) => (
                <Badge key={tag} color="gold">{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
