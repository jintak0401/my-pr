import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TokenInput } from '@/components/settings/TokenInput';
import { RepoFilter } from '@/components/settings/RepoFilter';
import { ExcludeFiles } from '@/components/settings/ExcludeFiles';
import { DisplaySettings } from '@/components/settings/DisplaySettings';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { useSettingsStore } from '@/stores/useSettingsStore';
import i18n from '@/lib/i18n';

export default function App() {
  const { t } = useTranslation();
  const language = useSettingsStore((state) => state.language);

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center gap-3">
            <Settings className="w-8 h-8" />
            <h1 className="text-3xl font-bold">{t('settings.title')}</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t('settings.token')}</CardTitle>
            </CardHeader>
            <CardContent>
              <TokenInput />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('settings.repoFilter')}</CardTitle>
            </CardHeader>
            <CardContent>
              <RepoFilter />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('settings.excludeFiles')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ExcludeFiles />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('settings.theme')}</CardTitle>
            </CardHeader>
            <CardContent>
              <DisplaySettings />
            </CardContent>
          </Card>
        </div>
      </div>
    </ThemeProvider>
  );
}

