// MemoryCard — shows a single memory with its image, title, date, and tags.
// Used in dashboard, timeline, album detail, and search results.

import { Image, Video, Mic, FileText, Lock, Users, Globe } from 'lucide-react';
import type { Memory } from '@/types';
import { formatDate } from '@/utils/format';
import { Badge } from '@/components/ui/Badge';

const typeIcons = {
  photo: Image,
  video: Video,
  voice: Mic,
  document: FileText,
  journal: FileText,
};

const privacyIcons = {
  private: Lock,
  family: Users,
  public: Globe,
};

interface MemoryCardProps {
  memory: Memory;
  onClick?: () => void;
  compact?: boolean;
}

export function MemoryCard({ memory, onClick, compact = false }: MemoryCardProps) {
  const TypeIcon = typeIcons[memory.type];
  const PrivacyIcon = privacyIcons[memory.privacy];

  return (
    <div
      onClick={onClick}
      className="group glass overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:shadow-float hover:border-white/15 cursor-pointer"
    >
      {/* Image */}
      {memory.imageUrl && (
        <div className={`relative overflow-hidden ${compact ? 'aspect-video' : 'aspect-[4/3]'}`}>
          <img
            src={memory.imageUrl}
            alt={memory.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />

          {/* Type badge */}
          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg bg-ink-950/60 px-2.5 py-1 text-xs font-medium text-ink-100 backdrop-blur-md">
            <TypeIcon className="h-3.5 w-3.5" />
            <span className="capitalize">{memory.type}</span>
          </div>

          {/* Privacy indicator */}
          <div className="absolute right-3 top-3 rounded-lg bg-ink-950/60 p-1.5 text-ink-300 backdrop-blur-md">
            <PrivacyIcon className="h-3.5 w-3.5" />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="mb-1 font-semibold text-ink-50 line-clamp-2">{memory.title}</h3>
        {!compact && (
          <p className="mb-3 text-sm text-ink-400 line-clamp-2">{memory.description}</p>
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-ink-400">{formatDate(memory.date)}</span>
          {memory.tags.length > 0 && (
            <div className="flex gap-1.5 overflow-hidden">
              {memory.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} color="neutral">{tag}</Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
