// FamilyTreePage — a simple, visually clean family tree.
// Shows person cards connected by parent/child and spouse relationships.
// Kept intentionally simple — not an enterprise-level tree editor.

import { useEffect, useState } from 'react';
import { Users, Plus, Heart } from 'lucide-react';
import type { FamilyMember } from '@/types';
import { familyService } from '@/services';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSpinner } from '@/components/ui/LoadingState';
import { formatDate } from '@/utils/format';

export function FamilyTreePage() {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    familyService.getAll().then((data) => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div>
        <PageHeader title="Family Tree" subtitle="The people who make you who you are." />
        <LoadingSpinner />
      </div>
    );
  }

  if (members.length === 0) {
    return (
      <div>
        <PageHeader title="Family Tree" subtitle="The people who make you who you are." />
        <EmptyState
          icon={<Users className="h-8 w-8" />}
          title="No family members yet"
          message="Add your family members to start building your tree."
          action={<Button><Plus className="h-4 w-4" /> Add Family Member</Button>}
        />
      </div>
    );
  }

  // Group members by generation level (simplified for mock data)
  const grandparents = members.filter((m) => m.relationship === 'Grandfather' || m.relationship === 'Grandmother');
  const parents = members.filter((m) => m.relationship === 'Father' || m.relationship === 'Mother');
  const children = members.filter((m) => m.relationship === 'Me' || m.relationship === 'Brother');

  const renderMember = (member: FamilyMember) => {
    const spouse = members.find((m) => m.id === member.spouseId);
    return (
      <div key={member.id} className="flex flex-col items-center">
        <Card hover className="w-48 p-4 text-center">
          <Avatar src={member.photoUrl} name={member.name} size="lg" className="mx-auto" />
          <h3 className="mt-3 font-semibold text-ink-50">{member.name}</h3>
          <Badge color="gold" className="mt-1.5">{member.relationship}</Badge>
          {member.birthDate && (
            <p className="mt-2 text-xs text-ink-500">b. {formatDate(member.birthDate)}</p>
          )}
          {member.bio && (
            <p className="mt-2 text-xs text-ink-400 line-clamp-2">{member.bio}</p>
          )}
        </Card>

        {/* Spouse connection */}
        {spouse && (
          <div className="mt-2 flex items-center gap-1 text-xs text-ink-500">
            <Heart className="h-3 w-3 text-gold-400" />
            <span>married to</span>
          </div>
        )}
      </div>
    );
  };

  // Helper to render a spouse pair
  const renderCouple = (person: FamilyMember, allMembers: FamilyMember[]) => {
    const spouse = allMembers.find((m) => m.id === person.spouseId);
    if (spouse) {
      return (
        <div key={person.id} className="flex items-start gap-6">
          {renderMember(person)}
          {renderMember(spouse)}
        </div>
      );
    }
    return <div key={person.id}>{renderMember(person)}</div>;
  };

  // Track which members have already been shown as a spouse
  const shownAsSpouse = new Set<string>();
  const renderGeneration = (genMembers: FamilyMember[]) => {
    const couples: React.ReactNode[] = [];
    for (const m of genMembers) {
      if (shownAsSpouse.has(m.id)) continue;
      const spouse = members.find((s) => s.id === m.spouseId);
      if (spouse) shownAsSpouse.add(spouse.id);
      couples.push(renderCouple(m, members));
    }
    return couples;
  };

  return (
    <div>
      <PageHeader
        title="Family Tree"
        subtitle="The people who make you who you are."
        action={
          <Button>
            <Plus className="h-4 w-4" /> Add Member
          </Button>
        }
      />

      <div className="flex flex-col items-center gap-12 py-8">
        {/* Grandparents */}
        {grandparents.length > 0 && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-500">Grandparents</p>
            <div className="flex flex-wrap justify-center gap-6">{renderGeneration(grandparents)}</div>
          </div>
        )}

        {/* Connector */}
        <div className="h-8 w-px bg-gradient-to-b from-white/15 to-white/8" />

        {/* Parents */}
        {parents.length > 0 && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-500">Parents</p>
            <div className="flex flex-wrap justify-center gap-6">{renderGeneration(parents)}</div>
          </div>
        )}

        {/* Connector */}
        <div className="h-8 w-px bg-gradient-to-b from-white/8 to-white/15" />

        {/* Children */}
        {children.length > 0 && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-500">Children</p>
            <div className="flex flex-wrap justify-center gap-6">
              {children.map((m) => renderMember(m))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
