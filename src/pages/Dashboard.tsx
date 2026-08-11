// Dashboard — the main landing screen after login.
// Shows a personal welcome, memory stats, recent memories, timeline preview,
// quick actions, and an AI highlight section.

import { useEffect, useState } from 'react';
import {
  Images, BookOpen, FolderLock, Calendar, Plus, Camera,
  PenLine, Upload, Mic, Sparkles, ArrowRight, TrendingUp,
} from 'lucide-react';
import type { Memory, Album, JournalEntry, DocumentItem } from '@/types';
import { memoryService, albumService, journalService, documentService } from '@/services';
import { useNav } from '@/context/NavigationContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MemoryCard } from '@/components/cards/MemoryCard';
import { LoadingGrid } from '@/components/ui/LoadingState';
import type { User } from '@/types';

interface DashboardProps {
  user: User;
}

// Quick action items — clicking navigates to the relevant page
const quickActions = [
  { label: 'Add Memory',  icon: Plus,     page: 'albums' },
  { label: 'Upload Photos',icon: Camera,  page: 'albums' },
  { label: 'Write Journal',icon: PenLine, page: 'journal' },
  { label: 'Upload Document', icon: Upload, page: 'documents' },
  { label: 'Record Voice', icon: Mic,     page: 'ai-memories' },
];

export function Dashboard({ user }: DashboardProps) {
  const { navigate } = useNav();
  const [memories, setMemories] = useState<Memory[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load all data when the page opens
  useEffect(() => {
    Promise.all([
      memoryService.getRecent(4),
      albumService.getAll(),
      journalService.getAll(),
      documentService.getAll(),
    ]).then(([mem, alb, jou, doc]) => {
      setMemories(mem);
      setAlbums(alb);
      setJournals(jou);
      setDocuments(doc);
      setLoading(false);
    });
  }, []);

  const stats = [
    { label: 'Memories',   value: memories.length * 12, icon: Images,     color: 'text-gold-400' },
    { label: 'Albums',     value: albums.length,         icon: Calendar,   color: 'text-sage-400' },
    { label: 'Journal',    value: journals.length * 8,   icon: BookOpen,   color: 'text-blue-400' },
    { label: 'Documents',  value: documents.length * 5,  icon: FolderLock, color: 'text-ink-300' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div className="animate-fade-up">
        <p className="text-sm text-ink-400">Welcome back,</p>
        <h1 className="mt-1 text-3xl font-bold text-gradient sm:text-4xl">{user.name}</h1>
        <p className="mt-2 text-ink-400">Here is a glimpse of your preserved moments.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={stat.label} className="p-5 animate-fade-up" >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-ink-50">{stat.value}</p>
                <p className="text-xs text-ink-400">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3">
        {quickActions.map((action) => (
          <Button
            key={action.label}
            variant="secondary"
            size="sm"
            onClick={() => navigate(action.page)}
          >
            <action.icon className="h-4 w-4" />
            {action.label}
          </Button>
        ))}
      </div>

      {/* AI Highlight */}
      <Card className="overflow-hidden border-gold-500/15">
        <div className="relative flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300/20 to-sage-500/20">
              <Sparkles className="h-6 w-6 text-gold-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ink-50">AI Memory Assistant</h2>
              <p className="mt-1 text-sm text-ink-400">
                Generate captions, tag photos, transcribe voice memories, and create your life story.
              </p>
            </div>
          </div>
          <Button onClick={() => navigate('ai-memories')} className="shrink-0">
            Explore AI <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Recent memories */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink-50">Recent Memories</h2>
          <button
            onClick={() => navigate('albums')}
            className="flex items-center gap-1 text-sm text-gold-400 hover:text-gold-300 focus-ring"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        {loading ? (
          <LoadingGrid count={4} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Timeline preview + activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Timeline preview */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-ink-50">Life Timeline</h2>
            <button
              onClick={() => navigate('timeline')}
              className="flex items-center gap-1 text-sm text-gold-400 hover:text-gold-300 focus-ring"
            >
              Full timeline <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-4">
            {memories.slice(0, 3).map((memory) => (
              <div
                key={memory.id}
                onClick={() => navigate('memory-detail', { memoryId: memory.id })}
                className="flex cursor-pointer items-center gap-4 rounded-xl p-2 transition-colors hover:bg-white/5"
              >
                {memory.imageUrl && (
                  <img
                    src={memory.imageUrl}
                    alt={memory.title}
                    className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink-50">{memory.title}</p>
                  <p className="text-xs text-ink-400">{memory.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Activity summary */}
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-sage-400" />
            <h2 className="text-lg font-semibold text-ink-50">This Year</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-400">Memories added</span>
                <span className="font-semibold text-ink-50">48</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-gold-400 to-gold-500" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-400">Journal entries</span>
                <span className="font-semibold text-ink-50">23</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-sage-400 to-sage-500" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-400">Documents stored</span>
                <span className="font-semibold text-ink-50">12</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-blue-400 to-blue-500" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
