// JournalPage — a personal journal with a list of entries and a writing area.
// Users can browse entries, create new ones, and read full entries in a modal.

import { useEffect, useState } from 'react';
import { BookOpen, Plus, Search, Calendar, PenLine } from 'lucide-react';
import type { JournalEntry } from '@/types';
import { journalService } from '@/services';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSpinner } from '@/components/ui/LoadingState';
import { formatDate } from '@/utils/format';

export function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<JournalEntry | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    journalService.getAll().then((data) => {
      setEntries(data.sort((a, b) => b.date.localeCompare(a.date)));
      setLoading(false);
    });
  }, []);

  // Filter entries by search
  const filtered = entries.filter(
    (e) =>
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.content.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSave = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const entry: JournalEntry = {
      id: `j${Date.now()}`,
      title: newTitle,
      content: newContent,
      date: new Date().toISOString().split('T')[0],
      mood: 'Reflective',
      tags: [],
      privacy: 'private',
    };
    setEntries([entry, ...entries]);
    setNewTitle('');
    setNewContent('');
    setShowEditor(false);
  };

  if (loading) {
    return (
      <div>
        <PageHeader title="Journal" subtitle="Your thoughts, stories, and reflections." />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Journal"
        subtitle="Your thoughts, stories, and reflections."
        action={
          <Button onClick={() => setShowEditor(true)}>
            <Plus className="h-4 w-4" /> New Entry
          </Button>
        }
      />

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search journal entries..."
          icon={<Search className="h-4 w-4" />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-8 w-8" />}
          title={search ? "No matching entries" : "No journal entries yet"}
          message={search ? "Try a different search term." : "Start writing to preserve your thoughts."}
          action={!search && <Button onClick={() => setShowEditor(true)}><PenLine className="h-4 w-4" /> Write Entry</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((entry) => (
            <Card
              key={entry.id}
              hover
              onClick={() => setSelected(entry)}
              className="p-6"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className="font-semibold text-ink-50 line-clamp-2">{entry.title}</h3>
                {entry.mood && <Badge color="sage">{entry.mood}</Badge>}
              </div>
              <p className="mb-4 text-sm text-ink-400 line-clamp-3">{entry.content}</p>
              <div className="flex items-center gap-2 text-xs text-ink-500">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(entry.date)}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Read entry modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title}
        className="max-w-2xl"
      >
        {selected && (
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Badge color="sage">{selected.mood}</Badge>
              <span className="text-sm text-ink-400">{formatDate(selected.date)}</span>
            </div>
            <p className="whitespace-pre-wrap leading-relaxed text-ink-200">{selected.content}</p>
            {selected.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <Badge key={tag} color="gold">{tag}</Badge>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* New entry editor modal */}
      <Modal
        open={showEditor}
        onClose={() => setShowEditor(false)}
        title="New Journal Entry"
        className="max-w-2xl"
      >
        <div className="space-y-4">
          <Input
            label="Title"
            placeholder="Give your entry a title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <Textarea
            label="Content"
            placeholder="Write your thoughts..."
            rows={10}
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
          />
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setShowEditor(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Entry</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
