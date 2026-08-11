// DocumentsPage — a secure document vault.
// Shows documents in a list with search and category filters.

import { useEffect, useState } from 'react';
import { FolderLock, Search, Upload, Filter } from 'lucide-react';
import type { DocumentItem } from '@/types';
import { documentService } from '@/services';
import { PageHeader } from '@/components/ui/PageHeader';
import { DocumentCard } from '@/components/cards/DocumentCard';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSpinner } from '@/components/ui/LoadingState';

export function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    documentService.getAll().then((data) => {
      setDocuments(data);
      setLoading(false);
    });
  }, []);

  // Get unique categories for filter
  const categories = ['All', ...Array.from(new Set(documents.map((d) => d.category)))];

  // Filter documents
  const filtered = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || doc.category === category;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div>
        <PageHeader title="Document Vault" subtitle="Important documents, securely stored." />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Document Vault"
        subtitle="Important documents, securely stored."
        action={
          <Button>
            <Upload className="h-4 w-4" /> Upload Document
          </Button>
        }
      />

      {/* Search + filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input
            placeholder="Search documents..."
            icon={<Search className="h-4 w-4" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          <Filter className="h-4 w-4 shrink-0 text-ink-500" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-all focus-ring ${
                category === cat
                  ? 'bg-white/10 text-ink-50'
                  : 'text-ink-400 hover:bg-white/5 hover:text-ink-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Document list */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<FolderLock className="h-8 w-8" />}
          title={search ? "No matching documents" : "No documents yet"}
          message={search ? "Try a different search." : "Upload your important documents to keep them safe."}
          action={!search && <Button><Upload className="h-4 w-4" /> Upload Document</Button>}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
