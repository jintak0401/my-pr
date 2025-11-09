import { format } from 'date-fns';
import { enUS, ko } from 'date-fns/locale';
import { AlertCircle, Check, GitBranch } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/stores/useSettingsStore';
import type { PullRequest } from '@/types/github';

interface PRCardProps {
  pr: PullRequest;
  lineDiff: number;
}

export function PRCard({ pr }: PRCardProps) {
  const { t } = useTranslation();
  const language = useSettingsStore((state) => state.language);

  const handleClick = (e: React.MouseEvent) => {
    const url = pr.url;

    if (e.metaKey || e.ctrlKey) {
      window.open(url, '_blank');
    } else {
      window.location.href = url;
    }
  };

  const reviews = pr.reviews?.nodes || [];
  const hasChangesRequested = reviews.some(
    (review) => review.state === 'CHANGES_REQUESTED',
  );
  const approveCount = reviews.filter(
    (review) => review.state === 'APPROVED',
  ).length;

  const dateLocale = language === 'ko' ? ko : enUS;
  const formattedDate = format(
    new Date(pr.createdAt),
    'yy. MM. dd. (EEE) HH:mm',
    {
      locale: dateLocale,
    },
  );

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        hasChangesRequested && 'border-red-500 border-2',
      )}
      onClick={handleClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {pr.repository.nameWithOwner}
            </Badge>
            {pr.isDraft && (
              <Badge variant="outline" className="text-xs">
                {t('pr.draft')}
              </Badge>
            )}
            {pr.reviewDecision === 'APPROVED' && (
              <Badge variant="default" className="text-xs bg-green-600">
                <Check className="w-3 h-3 mr-1" />
                {t('pr.approved')}
              </Badge>
            )}
            {hasChangesRequested && (
              <Badge variant="destructive" className="text-xs">
                <AlertCircle className="w-3 h-3 mr-1" />
                {t('pr.changesRequested')}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {approveCount > 0 && (
              <div className="flex items-center gap-1">
                <Check className="w-3 h-3" />
                <span>{approveCount}</span>
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <h3 className="font-semibold text-sm line-clamp-2">{pr.title}</h3>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <GitBranch className="w-3 h-3" />
              <span className="truncate max-w-[150px]">{pr.headRefName}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 dark:text-green-400">
                +{pr.additions}
              </span>
              <span className="text-red-600 dark:text-red-400">
                -{pr.deletions}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{pr.author.login}</span>
            <span>{formattedDate}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
