import { useTranslation } from 'react-i18next';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useSettingsStore } from '@/stores/useSettingsStore';
import i18n from '@/lib/i18n';

export function DisplaySettings() {
  const { t } = useTranslation();
  const theme = useSettingsStore((state) => state.theme);
  const viewMode = useSettingsStore((state) => state.viewMode);
  const language = useSettingsStore((state) => state.language);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const setViewMode = useSettingsStore((state) => state.setViewMode);
  const setLanguage = useSettingsStore((state) => state.setLanguage);

  const handleLanguageChange = (value: string) => {
    setLanguage({ language: value as 'ko' | 'en' });
    i18n.changeLanguage(value);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>{t('settings.theme')}</Label>
        <Select value={theme} onValueChange={(value) => setTheme({ theme: value as 'light' | 'dark' | 'system' })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">{t('settings.light')}</SelectItem>
            <SelectItem value="dark">{t('settings.dark')}</SelectItem>
            <SelectItem value="system">{t('settings.system')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>{t('settings.viewMode')}</Label>
        <Select value={viewMode} onValueChange={(value) => setViewMode({ mode: value as 'popup' | 'sidepanel' })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popup">{t('settings.popup')}</SelectItem>
            <SelectItem value="sidepanel">{t('settings.sidepanel')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>{t('settings.language')}</Label>
        <Select value={language} onValueChange={handleLanguageChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="ko">한국어</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

