// NotificationItem — a single notification in the notification center.

import { Bell, Award, Share2, Info } from 'lucide-react';
import type { AppNotification } from '@/types';
import { timeAgo } from '@/utils/format';

const typeIcons = {
  reminder: Bell,
  achievement: Award,
  share: Share2,
  info: Info,
};

const typeColors = {
  reminder: 'text-gold-400 bg-gold-500/10',
  achievement: 'text-sage-400 bg-sage-500/10',
  share: 'text-blue-400 bg-blue-500/10',
  info: 'text-ink-300 bg-white/5',
};

interface NotificationItemProps {
  notification: AppNotification;
  onMarkRead?: () => void;
}

export function NotificationItem({ notification, onMarkRead }: NotificationItemProps) {
  const Icon = typeIcons[notification.type];
  const colorClass = typeColors[notification.type];

  return (
    <div
      className={`glass flex gap-4 rounded-2xl p-4 transition-all duration-200 hover:border-white/15 ${
        !notification.read ? 'border-gold-500/20' : ''
      }`}
    >
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colorClass}`}>
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-medium text-ink-50">{notification.title}</h4>
          {!notification.read && (
            <span className="h-2 w-2 shrink-0 rounded-full bg-gold-400" />
          )}
        </div>
        <p className="mt-1 text-sm text-ink-400">{notification.message}</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="text-xs text-ink-500">{timeAgo(notification.date)}</span>
          {!notification.read && onMarkRead && (
            <button
              onClick={onMarkRead}
              className="text-xs font-medium text-gold-400 hover:text-gold-300 focus-ring"
            >
              Mark as read
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
