import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSettingsStore } from '@/stores/useSettingsStore';

export function RepoFilter() {
  const { t } = useTranslation();
  const repoRegex = useSettingsStore((state) => state.repoRegex);
  const setRepoRegex = useSettingsStore((state) => state.setRepoRegex);
  const [regex, setRegex] = useState(repoRegex);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setRegex(value);
    setRepoRegex({ regex: value });
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="repo-filter">{t('settings.repoFilter')}</Label>
      <Input
        id="repo-filter"
        placeholder={t('settings.repoFilterPlaceholder')}
        value={regex}
        onChange={handleChange}
      />
      <p className="text-xs text-muted-foreground">{t('settings.repoFilterHelp')}</p>
    </div>
  );
}

