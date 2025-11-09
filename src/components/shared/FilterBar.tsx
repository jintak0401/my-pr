import { useTranslation } from 'react-i18next';
import { ArrowDownAZ, ArrowUpAZ, ChevronDown } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePRStore } from '@/stores/usePRStore';

export function FilterBar() {
  const { t } = useTranslation();
  const sortBy = usePRStore((state) => state.sortBy);
  const sortOrder = usePRStore((state) => state.sortOrder);
  const hideDraft = usePRStore((state) => state.hideDraft);
  const setSortBy = usePRStore((state) => state.setSortBy);
  const setSortOrder = usePRStore((state) => state.setSortOrder);
  const setHideDraft = usePRStore((state) => state.setHideDraft);

  const toggleSortOrder = () => {
    setSortOrder({ sortOrder: sortOrder === 'asc' ? 'desc' : 'asc' });
  };

  const getSortByLabel = () => {
    switch (sortBy) {
      case 'createdAt':
        return t('filter.createdAt');
      case 'updatedAt':
        return t('filter.updatedAt');
      case 'lineDiff':
        return t('filter.lineDiff');
      default:
        return t('filter.createdAt');
    }
  };

  return (
    <div className="flex items-center gap-4 p-4 border-b flex-wrap">
      <div className="flex items-center gap-2">
        <Label className="text-xs">{t('filter.sort')}</Label>
        <div className="inline-flex items-center border rounded-md">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-3 text-xs rounded-r-none border-r"
              >
                {getSortByLabel()}
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem
                onClick={() => setSortBy({ sortBy: 'createdAt' })}
              >
                {t('filter.createdAt')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSortBy({ sortBy: 'updatedAt' })}
              >
                {t('filter.updatedAt')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSortBy({ sortBy: 'lineDiff' })}
              >
                {t('filter.lineDiff')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSortOrder}
            className="h-8 w-8 p-0 rounded-l-none"
            aria-label={sortOrder === 'asc' ? 'Ascending' : 'Descending'}
          >
            {sortOrder === 'asc' ? (
              <ArrowUpAZ className="h-4 w-4" />
            ) : (
              <ArrowDownAZ className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="hide-draft"
          checked={hideDraft}
          onCheckedChange={(checked: boolean) => setHideDraft({ hide: checked })}
        />
        <Label htmlFor="hide-draft" className="text-xs">
          {t('filter.hideDraft')}
        </Label>
      </div>
    </div>
  );
}

