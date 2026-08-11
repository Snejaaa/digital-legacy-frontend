// DocumentCard — shows a document file with its type, size, and category.

import { FileText, Download, Trash2, Lock, Users } from 'lucide-react';
import type { DocumentItem } from '@/types';
import { formatDate, fileIconColor } from '@/utils/format';
import { Badge } from '@/components/ui/Badge';

interface DocumentCardProps {
  document: DocumentItem;
  onDelete?: () => void;
}

export function DocumentCard({ document, onDelete }: DocumentCardProps) {
  return (
    <div className="group glass flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:border-white/15">
      {/* File type icon */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5">
        <FileText className={`h-6 w-6 ${fileIconColor(document.fileType)}`} />
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-medium text-ink-50">{document.name}</h3>
        <div className="mt-1 flex items-center gap-2 text-xs text-ink-400">
          <span className="uppercase">{document.fileType}</span>
          <span>·</span>
          <span>{document.fileSize}</span>
          <span>·</span>
          <span>{formatDate(document.date)}</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Badge color="gold">{document.category}</Badge>
          {document.privacy === 'family' ? (
            <span className="flex items-center gap-1 text-xs text-ink-500">
              <Users className="h-3 w-3" /> Family
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs text-ink-500">
              <Lock className="h-3 w-3" /> Private
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button className="rounded-lg p-2 text-ink-400 transition-colors hover:bg-white/8 hover:text-ink-50 focus-ring" aria-label="Download">
          <Download className="h-4 w-4" />
        </button>
        {onDelete && (
          <button
            onClick={onDelete}
            className="rounded-lg p-2 text-ink-400 transition-colors hover:bg-error/15 hover:text-error focus-ring"
            aria-label="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
