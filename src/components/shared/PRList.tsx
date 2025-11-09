import { useTranslation } from 'react-i18next';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { PullRequest } from '@/types/github';
import type { SortBy, SortOrder } from '@/types/settings';
import { PRCard } from './PRCard';

interface PRListProps {
  prs: PullRequest[];
  sortBy: SortBy;
  sortOrder: SortOrder;
  hideDraft: boolean;
  lineDiffs: Record<string, number>;
}

export function PRList({
  prs,
  sortBy,
  sortOrder,
  hideDraft,
  lineDiffs,
}: PRListProps) {
  const { t } = useTranslation();

  // Filter out closed/merged PRs and optionally draft PRs
  const filteredPRs = prs.filter((pr) => {
    if (pr.state === 'CLOSED' || pr.state === 'MERGED') {
      return false;
    }
    if (hideDraft && pr.isDraft) {
      return false;
    }
    return true;
  });

  // Sort PRs
  const sortedPRs = [...filteredPRs].sort((a, b) => {
    let compareValue = 0;

    switch (sortBy) {
      case 'createdAt': {
        compareValue =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      }
      case 'updatedAt': {
        compareValue =
          new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
        break;
      }
      case 'lineDiff': {
        const aDiff = lineDiffs[a.id] || a.additions + a.deletions;
        const bDiff = lineDiffs[b.id] || b.additions + b.deletions;
        compareValue = aDiff - bDiff;
        break;
      }
    }

    return sortOrder === 'asc' ? compareValue : -compareValue;
  });

  if (sortedPRs.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-muted-foreground">
        {t('pr.noPRs')}
      </div>
    );
  }

  console.log(sortedPRs);

  return (
    <ScrollArea className="h-[calc(100vh-200px)]">
      <div className="space-y-3 p-1">
        {sortedPRs.map((pr) => (
          <PRCard
            key={pr.id}
            pr={pr}
            lineDiff={lineDiffs[pr.id] || pr.additions + pr.deletions}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
