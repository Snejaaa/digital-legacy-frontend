// AlbumDetailPage — shows all memories inside a specific album.
// Includes the album cover, name, description, and a photo grid.

import { useEffect, useState } from 'react';
import { ArrowLeft, Plus, Images, Calendar, Lock, Users, Globe } from 'lucide-react';
import type { Album, Memory } from '@/types';
import { albumService, memoryService } from '@/services';
import { useNav } from '@/context/NavigationContext';
import { Button } from '@/components/ui/Button';
import { MemoryCard } from '@/components/cards/MemoryCard';
import { LoadingGrid } from '@/components/ui/LoadingState';
import { formatDate } from '@/utils/format';

const privacyLabels = {
  private: { label: 'Private', icon: Lock },
  family: { label: 'Family', icon: Users },
  public: { label: 'Public', icon: Globe },
};

interface AlbumDetailPageProps {
  albumId: string;
}

export function AlbumDetailPage({ albumId }: AlbumDetailPageProps) {
  const { navigate } = useNav();
  const [album, setAlbum] = useState<Album | null>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      albumService.getById(albumId),
      memoryService.getByAlbum(albumId),
    ]).then(([alb, mem]) => {
      setAlbum(alb || null);
      setMemories(mem);
      setLoading(false);
    });
  }, [albumId]);

  if (loading) {
    return (
      <div>
        <LoadingGrid count={4} />
      </div>
    );
  }

  if (!album) {
    return <p className="text-ink-400">Album not found.</p>;
  }

  const privacy = privacyLabels[album.privacy];

  return (
    <div>
      {/* Back button */}
      <button
        onClick={() => navigate('albums')}
        className="mb-6 flex items-center gap-2 text-sm text-ink-400 hover:text-ink-100 focus-ring"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Albums
      </button>

      {/* Album header with cover */}
      <div className="relative mb-8 overflow-hidden rounded-3xl">
        <div className="aspect-[21/9] w-full">
          <img
            src={album.coverUrl}
            alt={album.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">{album.name}</h1>
          <p className="mt-2 max-w-xl text-ink-200">{album.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink-200">
            <span className="flex items-center gap-1.5">
              <Images className="h-4 w-4" /> {album.memoryCount} memories
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {formatDate(album.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <privacy.icon className="h-4 w-4" /> {privacy.label}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mb-6 flex gap-3">
        <Button>
          <Plus className="h-4 w-4" /> Add Memory
        </Button>
        <Button variant="secondary">Share Album</Button>
      </div>

      {/* Memory grid */}
      {memories.length === 0 ? (
        <p className="py-12 text-center text-ink-400">No memories in this album yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {memories.map((memory) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              compact
              onClick={() => navigate('memory-detail', { memoryId: memory.id })}
            />
          ))}
        </div>
      )}
    </div>
  );
}
