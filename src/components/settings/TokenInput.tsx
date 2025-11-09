import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSettingsStore } from '@/stores/useSettingsStore';

export function TokenInput() {
  const { t } = useTranslation();
  const githubToken = useSettingsStore((state) => state.githubToken);
  const setGithubToken = useSettingsStore((state) => state.setGithubToken);
  const [token, setToken] = useState(githubToken);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setToken(value);
    setGithubToken({ token: value });
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="github-token">{t('settings.token')}</Label>
      <Input
        id="github-token"
        type="password"
        placeholder={t('settings.tokenPlaceholder')}
        value={token}
        onChange={handleChange}
      />
      <p className="text-xs text-muted-foreground">{t('settings.tokenHelp')}</p>
    </div>
  );
}

