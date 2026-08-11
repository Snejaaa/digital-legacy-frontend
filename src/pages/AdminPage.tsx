// AdminPage — a simple admin dashboard with platform stats and a user list.
// Intentionally not overbuilt — just the essentials for oversight.

import { useEffect, useState } from 'react';
import { Users, HardDrive, Image, Activity, Shield } from 'lucide-react';
import type { AdminStats, AdminUser } from '@/types';
import { adminService } from '@/services';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { LoadingSpinner } from '@/components/ui/LoadingState';
import { formatDate } from '@/utils/format';

export function AdminPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminService.getStats(), adminService.getUsers()]).then(
      ([s, u]) => {
        setStats(s);
        setUsers(u);
        setLoading(false);
      },
    );
  }, []);

  if (loading || !stats) {
    return (
      <div>
        <PageHeader title="Admin Dashboard" subtitle="Platform overview and user management." />
        <LoadingSpinner />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Users',    value: stats.totalUsers.toLocaleString(),    icon: Users,      color: 'text-gold-400' },
    { label: 'Active Users',   value: stats.activeUsers.toLocaleString(),   icon: Activity,   color: 'text-sage-400' },
    { label: 'Total Memories', value: stats.totalMemories.toLocaleString(), icon: Image,      color: 'text-blue-400' },
    { label: 'Storage Used',   value: stats.totalStorage,                   icon: HardDrive,  color: 'text-ink-300' },
  ];

  return (
    <div>
      <PageHeader title="Admin Dashboard" subtitle="Platform overview and user management." />

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="p-5">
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

      {/* User list */}
      <Card className="overflow-hidden">
        <div className="flex items-center gap-2 border-b border-white/8 px-6 py-4">
          <Shield className="h-5 w-5 text-gold-400" />
          <h2 className="text-lg font-semibold text-ink-50">Registered Users</h2>
          <Badge color="neutral" className="ml-auto">{users.length} users</Badge>
        </div>

        <div className="divide-y divide-white/5">
          {users.map((user) => (
            <div key={user.id} className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-white/3">
              <Avatar name={user.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink-50">{user.name}</p>
                <p className="truncate text-sm text-ink-400">{user.email}</p>
              </div>
              <div className="hidden text-right sm:block">
                <p className="text-sm text-ink-300">{user.memoryCount} memories</p>
                <p className="text-xs text-ink-500">{user.storageUsed}</p>
              </div>
              <div className="hidden text-right md:block">
                <p className="text-xs text-ink-500">Joined</p>
                <p className="text-sm text-ink-300">{formatDate(user.joinedDate)}</p>
              </div>
              <Badge color={user.status === 'active' ? 'sage' : 'neutral'} className="capitalize shrink-0">
                {user.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
