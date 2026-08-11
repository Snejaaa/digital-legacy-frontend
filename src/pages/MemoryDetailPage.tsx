// MemoryDetailPage — full view of a single memory.
// Shows large image, title, date, description, tags, AI info, privacy, and actions.

import { useEffect, useState } from 'react';
import {
  ArrowLeft, Calendar, MapPin, Tag, Sparkles, Lock, Users, Globe,
  Share2, Pencil, Trash2, Copy, Check,
} from 'lucide-react';
import type { Memory } from '@/types';
import { memoryService } from '@/services';
import { useNav } from '@/context/NavigationContext';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { formatDate } from '@/utils/format';

const privacyConfig = {
  private: { label: 'Private', icon: Lock, color: 'text-ink-400' },
  family: { label: 'Shared with Family', icon: Users, color: 'text-sage-400' },
  public: { label: 'Public Link', icon: Globe, color: 'text-blue-400' },
};

interface MemoryDetailPageProps {
  memoryId: string;
}

export function MemoryDetailPage({ memoryId }: MemoryDetailPageProps) {
  const { navigate } = useNav();
  const [memory, setMemory] = useState<Memory | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    memoryService.getById(memoryId).then((data) => {
      setMemory(data || null);
      setLoading(false);
    });
  }, [memoryId]);

  const copyCaption = () => {
    if (memory?.aiCaption) {
      navigator.clipboard.writeText(memory.aiCaption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-gold-400" />
      </div>
    );
  }

  if (!memory) {
    return <p className="text-ink-400">Memory not found.</p>;
  }

  const privacy = privacyConfig[memory.privacy];

  return (
    <div className="mx-auto max-w-4xl">
      {/* Back */}
      <button
        onClick={() => navigate('albums')}
        className="mb-6 flex items-center gap-2 text-sm text-ink-400 hover:text-ink-100 focus-ring"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      {/* Large image */}
      {memory.imageUrl && (
        <div className="relative mb-6 overflow-hidden rounded-3xl shadow-float">
          <img
            src={memory.imageUrl}
            alt={memory.title}
            className="w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
        </div>
      )}

      {/* Title and meta */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-ink-50">{memory.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-ink-400">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" /> {formatDate(memory.date)}
          </span>
          {memory.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {memory.location}
            </span>
          )}
          <span className={`flex items-center gap-1.5 ${privacy.color}`}>
            <privacy.icon className="h-4 w-4" /> {privacy.label}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="mb-6 text-lg leading-relaxed text-ink-300">{memory.description}</p>

      {/* Tags */}
      {memory.tags.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Tag className="h-4 w-4 text-ink-500" />
          {memory.tags.map((tag) => (
            <Badge key={tag} color="gold">{tag}</Badge>
          ))}
        </div>
      )}

      {/* AI Section */}
      {(memory.aiTags || memory.aiEvent || memory.aiCaption) && (
        <Card className="mb-6 border-gold-500/15 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-gold-400" />
            <h2 className="text-lg font-semibold text-ink-50">AI Insights</h2>
          </div>

          {memory.aiEvent && (
            <div className="mb-4">
              <p className="mb-1 text-xs text-ink-500">Detected Event</p>
              <Badge color="sage">{memory.aiEvent}</Badge>
            </div>
          )}

          {memory.aiTags && memory.aiTags.length > 0 && (
            <div className="mb-4">
              <p className="mb-2 text-xs text-ink-500">AI Tags</p>
              <div className="flex flex-wrap gap-2">
                {memory.aiTags.map((tag) => (
                  <Badge key={tag} color="neutral">{tag}</Badge>
                ))}
              </div>
            </div>
          )}

          {memory.aiCaption && (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs text-ink-500">AI Caption</p>
                <button
                  onClick={copyCaption}
                  className="flex items-center gap-1 text-xs text-gold-400 hover:text-gold-300 focus-ring"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="rounded-xl bg-white/5 p-4 text-sm italic text-ink-200">
                "{memory.aiCaption}"
              </p>
            </div>
          )}
        </Card>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary">
          <Share2 className="h-4 w-4" /> Share
        </Button>
        <Button variant="secondary">
          <Pencil className="h-4 w-4" /> Edit
        </Button>
        <Button variant="danger">
          <Trash2 className="h-4 w-4" /> Delete
        </Button>
      </div>
    </div>
  );
}
