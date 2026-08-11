// AlbumsPage — grid of all albums with cover images.
// Clicking an album opens the AlbumDetailPage.

import { useEffect, useState } from 'react';
import { Images, Plus } from 'lucide-react';
import type { Album } from '@/types';
import { albumService } from '@/services';
import { useNav } from '@/context/NavigationContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { AlbumCard } from '@/components/cards/AlbumCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { LoadingGrid } from '@/components/ui/LoadingState';

export function AlbumsPage() {
  const { navigate } = useNav();
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    albumService.getAll().then((data) => {
      setAlbums(data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <PageHeader
        title="Albums"
        subtitle="Collections of your most cherished moments."
        action={
          <Button onClick={() => navigate('albums')}>
            <Plus className="h-4 w-4" /> New Album
          </Button>
        }
      />

      {loading ? (
        <LoadingGrid count={6} />
      ) : albums.length === 0 ? (
        <EmptyState
          icon={<Images className="h-8 w-8" />}
          title="No albums yet"
          message="Create your first album to start organizing your memories."
          action={<Button><Plus className="h-4 w-4" /> Create Album</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((album) => (
            <AlbumCard
              key={album.id}
              album={album}
              onClick={() => navigate('album-detail', { albumId: album.id })}
            />
          ))}
        </div>
      )}
    </div>
  );
}
