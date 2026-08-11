// AlbumCard — shows an album with its cover image, name, and item count.

import { Images, Lock, Users, Globe } from 'lucide-react';
import type { Album } from '@/types';
import { formatDate } from '@/utils/format';

const privacyIcons = {
  private: Lock,
  family: Users,
  public: Globe,
};

interface AlbumCardProps {
  album: Album;
  onClick?: () => void;
}

export function AlbumCard({ album, onClick }: AlbumCardProps) {
  const PrivacyIcon = privacyIcons[album.privacy];

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:shadow-float"
    >
      {/* Cover */}
      <div className="relative aspect-square overflow-hidden rounded-2xl">
        <img
          src={album.coverUrl}
          alt={album.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/20 to-transparent" />

        {/* Privacy */}
        <div className="absolute right-3 top-3 rounded-lg bg-ink-950/60 p-1.5 text-ink-300 backdrop-blur-md">
          <PrivacyIcon className="h-3.5 w-3.5" />
        </div>

        {/* Text overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="mb-1 text-lg font-semibold text-white">{album.name}</h3>
          <div className="flex items-center gap-3 text-sm text-ink-200">
            <span className="flex items-center gap-1.5">
              <Images className="h-3.5 w-3.5" />
              {album.memoryCount} memories
            </span>
            <span>·</span>
            <span>{formatDate(album.date)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
