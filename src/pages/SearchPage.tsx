// SearchPage — global search across memories, albums, journal, documents, and people.
// Includes type filters and recent searches.

import { useEffect, useState } from 'react';
import { Search as SearchIcon, Clock, X } from 'lucide-react';
import type { SearchResult } from '@/types';
import { searchService } from '@/services';
import { useNav } from '@/context/NavigationContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSpinner } from '@/components/ui/LoadingState';
import { formatDate } from '@/utils/format';

const typeFilters: { id: string; label: string }[] = [
  { id: 'all',      label: 'All' },
  { id: 'memory',   label: 'Memories' },
  { id: 'album',    label: 'Albums' },
  { id: 'journal',  label: 'Journal' },
  { id: 'document', label: 'Documents' },
  { id: 'person',   label: 'People' },
];

const typeBadgeColors: Record<string, 'gold' | 'sage' | 'blue' | 'neutral' | 'red'> = {
  memory: 'gold',
  album: 'sage',
  journal: 'blue',
  document: 'red',
  person: 'neutral',
};

const recentSearches = ['mountains', 'birthday', 'grandfather', 'graduation'];

export function SearchPage() {
  const { navigate } = useNav();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Debounce search — wait 300ms after user stops typing
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      searchService.search(query).then((data) => {
        setResults(data);
        setLoading(false);
        setSearched(true);
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Apply type filter
  const filteredResults = activeFilter === 'all'
    ? results
    : results.filter((r) => r.type === activeFilter);

  const handleResultClick = (result: SearchResult) => {
    if (result.type === 'memory') navigate('memory-detail', { memoryId: result.id });
    else if (result.type === 'album') navigate('album-detail', { albumId: result.id });
  };

  return (
    <div>
      <PageHeader title="Search" subtitle="Find any memory, album, journal, document, or person." />

      {/* Search input */}
      <div className="mb-6">
        <Input
          placeholder="Search everything..."
          icon={<SearchIcon className="h-4 w-4" />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="mt-2 flex items-center gap-1 text-xs text-ink-500 hover:text-ink-300 focus-ring"
          >
            <X className="h-3 w-3" /> Clear search
          </button>
        )}
      </div>

      {/* Type filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {typeFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all focus-ring ${
              activeFilter === filter.id
                ? 'bg-white/10 text-ink-50'
                : 'text-ink-400 hover:bg-white/5 hover:text-ink-100'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <LoadingSpinner />
      ) : filteredResults.length > 0 ? (
        <div className="space-y-3">
          <p className="text-sm text-ink-500">
            {filteredResults.length} {filteredResults.length === 1 ? 'result' : 'results'}
          </p>
          {filteredResults.map((result) => (
            <Card
              key={`${result.type}-${result.id}`}
              hover
              onClick={() => handleResultClick(result)}
              className="flex items-center gap-4 p-4"
            >
              {/* Thumbnail */}
              {result.imageUrl ? (
                <img
                  src={result.imageUrl}
                  alt={result.title}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 text-ink-500">
                  <SearchIcon className="h-5 w-5" />
                </div>
              )}

              {/* Info */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-medium text-ink-50">{result.title}</h3>
                <p className="truncate text-sm text-ink-400">{result.subtitle}</p>
              </div>

              {/* Type badge */}
              <Badge color={typeBadgeColors[result.type]} className="capitalize shrink-0">
                {result.type}
              </Badge>
            </Card>
          ))}
        </div>
      ) : searched ? (
        <EmptyState
          icon={<SearchIcon className="h-8 w-8" />}
          title="No results found"
          message={`No matches for "${query}". Try a different search term.`}
        />
      ) : (
        /* Recent searches (shown before any search is done) */
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm text-ink-400">
            <Clock className="h-4 w-4" /> Recent Searches
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="rounded-lg bg-white/5 px-3 py-1.5 text-sm text-ink-300 transition-colors hover:bg-white/10 hover:text-ink-50 focus-ring"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
