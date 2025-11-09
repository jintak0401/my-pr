import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useSettingsStore } from '@/stores/useSettingsStore';

export function ExcludeFiles() {
  const { t } = useTranslation();
  const excludeFiles = useSettingsStore((state) => state.excludeFiles);
  const setExcludeFiles = useSettingsStore((state) => state.setExcludeFiles);
  const removeExcludeFiles = useSettingsStore((state) => state.removeExcludeFiles);

  const [newRepoPattern, setNewRepoPattern] = useState('');
  const [newFilePatterns, setNewFilePatterns] = useState('');

  const handleAdd = () => {
    if (newRepoPattern && newFilePatterns) {
      const patterns = newFilePatterns.split(',').map((p) => p.trim()).filter(Boolean);
      setExcludeFiles({ repoPattern: newRepoPattern, patterns });
      setNewRepoPattern('');
      setNewFilePatterns('');
    }
  };

  const handleRemove = ({ repoPattern }: { repoPattern: string }) => {
    removeExcludeFiles({ repoPattern });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>{t('settings.excludeFiles')}</Label>
        <p className="text-xs text-muted-foreground mt-1">{t('settings.excludeFilesHelp')}</p>
      </div>

      <div className="space-y-3">
        {Object.entries(excludeFiles).map(([repoPattern, patterns]) => (
          <Card key={repoPattern}>
            <CardContent className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 space-y-1">
                  <div className="text-sm font-medium">{repoPattern}</div>
                  <div className="text-xs text-muted-foreground">{patterns.join(', ')}</div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemove({ repoPattern })}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-2 p-3 border rounded-lg">
        <div className="space-y-2">
          <Label htmlFor="repo-pattern">{t('settings.repoPattern')}</Label>
          <Input
            id="repo-pattern"
            placeholder="org/repo"
            value={newRepoPattern}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewRepoPattern(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="file-patterns">{t('settings.filePatterns')}</Label>
          <Input
            id="file-patterns"
            placeholder="*.lock, package-lock.json"
            value={newFilePatterns}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewFilePatterns(e.target.value)}
          />
        </div>
        <Button onClick={handleAdd} className="w-full" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          {t('settings.addExcludeRule')}
        </Button>
      </div>
    </div>
  );
}

