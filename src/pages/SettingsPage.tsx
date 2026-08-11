// SettingsPage — user settings with profile, privacy, and preferences sections.

import { useState } from 'react';
import { User, Lock, Bell, Palette, LogOut, Check } from 'lucide-react';
import type { User as UserType } from '@/types';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';

interface SettingsPageProps {
  user: UserType;
  onLogout: () => void;
}

// Toggle switch — simple reusable component within this page
function Toggle({ label, description, defaultOn = false }: { label: string; description: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="font-medium text-ink-100">{label}</p>
        <p className="text-sm text-ink-500">{description}</p>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-ring ${
          on ? 'bg-gold-500' : 'bg-white/10'
        }`}
        aria-label={`Toggle ${label}`}
        role="switch"
        aria-checked={on}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-soft transition-transform ${
            on ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsPage({ user, onLogout }: SettingsPageProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Settings" subtitle="Manage your account and preferences." />

      <div className="space-y-6">
        {/* Profile */}
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-gold-400" />
            <h2 className="text-lg font-semibold text-ink-50">Profile</h2>
          </div>

          <div className="mb-4 flex items-center gap-4">
            <Avatar src={user.avatarUrl} name={user.name} size="lg" />
            <Button variant="secondary" size="sm">Change Photo</Button>
          </div>

          <div className="space-y-4">
            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <div className="flex items-center gap-3">
              <Button onClick={handleSave}>
                {saved ? <><Check className="h-4 w-4" /> Saved</> : 'Save Changes'}
              </Button>
            </div>
          </div>
        </Card>

        {/* Privacy defaults */}
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Lock className="h-5 w-5 text-gold-400" />
            <h2 className="text-lg font-semibold text-ink-50">Privacy</h2>
          </div>
          <div className="divide-y divide-white/5">
            <Toggle
              label="Default to Private"
              description="New memories are private by default"
              defaultOn
            />
            <Toggle
              label="Family Sharing"
              description="Allow family members to view shared memories"
              defaultOn
            />
            <Toggle
              label="Public Links"
              description="Allow creating public share links"
            />
          </div>
          <p className="mt-4 rounded-lg bg-white/5 px-4 py-2.5 text-xs text-ink-500">
            Privacy rules are enforced by the backend. These settings control your preferences.
          </p>
        </Card>

        {/* Notifications */}
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Bell className="h-5 w-5 text-gold-400" />
            <h2 className="text-lg font-semibold text-ink-50">Notifications</h2>
          </div>
          <div className="divide-y divide-white/5">
            <Toggle label="Memory Anniversaries" description="Get reminded of past memories" defaultOn />
            <Toggle label="Important Dates" description="Birthdays and family events" defaultOn />
            <Toggle label="AI Completions" description="When AI finishes processing" defaultOn />
            <Toggle label="Family Activity" description="When family views shared content" />
          </div>
        </Card>

        {/* Appearance */}
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Palette className="h-5 w-5 text-gold-400" />
            <h2 className="text-lg font-semibold text-ink-50">Appearance</h2>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-ink-100">Theme</p>
              <p className="text-sm text-ink-500">Currently using dark theme</p>
            </div>
            <Badge color="neutral">Dark</Badge>
          </div>
        </Card>

        {/* Logout */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-ink-50">Sign Out</h2>
              <p className="text-sm text-ink-500">Sign out of your account on this device.</p>
            </div>
            <Button variant="danger" onClick={onLogout}>
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
