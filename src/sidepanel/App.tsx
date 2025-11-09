import { ApolloProvider as ApolloProviderImport } from '@apollo/client';
import { RefreshCw, Settings } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FilterBar } from '@/components/shared/FilterBar';
import { PRList } from '@/components/shared/PRList';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLineDiff } from '@/hooks/useLineDiff';
import { usePRData } from '@/hooks/usePRData';
import { getApolloClient } from '@/lib/apollo/client';
import i18n from '@/lib/i18n';
import { usePRStore } from '@/stores/usePRStore';
import { useSettingsStore } from '@/stores/useSettingsStore';

function SidepanelContent() {
  const { t } = useTranslation();
  const language = useSettingsStore((state) => state.language);
  const githubToken = useSettingsStore((state) => state.githubToken);
  const myPRs = usePRStore((state) => state.myPRs);
  const reviewRequested = usePRStore((state) => state.reviewRequested);
  const sortBy = usePRStore((state) => state.sortBy);
  const sortOrder = usePRStore((state) => state.sortOrder);
  const hideDraft = usePRStore((state) => state.hideDraft);
  const isLoading = usePRStore((state) => state.isLoading);
  const error = usePRStore((state) => state.error);
  const lastFetch = usePRStore((state) => state.lastFetch);

  const { fetchPRs } = usePRData();
  const { lineDiffs: myPRLineDiffs } = useLineDiff({ prs: myPRs });
  const { lineDiffs: reviewRequestedLineDiffs } = useLineDiff({
    prs: reviewRequested,
  });

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  const handleRefresh = () => {
    fetchPRs();
  };

  const handleOpenSettings = () => {
    chrome.runtime.openOptionsPage();
  };

  if (!githubToken) {
    return (
      <div className="p-6 text-center space-y-4">
        <p className="text-muted-foreground">{t('settings.token')}</p>
        <Button onClick={handleOpenSettings}>
          <Settings className="w-4 h-4 mr-2" />
          {t('settings.title')}
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[345px] h-screen flex flex-col mx-auto">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold">GitHub PR Manager</h1>
          <span className="text-xs text-muted-foreground">
            {isLoading
              ? '로딩 중...'
              : lastFetch
                ? `마지막 업데이트: ${new Date(lastFetch).toLocaleTimeString('ko-KR')}`
                : '데이터 없음'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`}
            />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleOpenSettings}>
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* 디버깅 정보 패널 - 항상 표시 */}
      <div className="p-3 bg-blue-50 dark:bg-blue-950 border-b text-xs space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-semibold">🐛 디버깅 정보 (항상 표시)</span>
          <Button
            size="sm"
            variant="outline"
            onClick={handleRefresh}
            className="h-6 text-xs"
          >
            <RefreshCw
              className={`w-3 h-3 mr-1 ${isLoading ? 'animate-spin' : ''}`}
            />
            {isLoading ? '로딩 중...' : '재시도'}
          </Button>
        </div>
        <div>Token: {githubToken ? '✓ 설정됨' : '✗ 없음'}</div>
        <div>
          내 PR: {myPRs.length}개 | 리뷰 요청: {reviewRequested.length}개
        </div>
        <div>
          로딩: {isLoading ? 'Yes' : 'No'} | 에러: {error || 'None'}
        </div>
      </div>

      {error && (
        <div className="p-4 bg-destructive/10 text-destructive border-b">
          <div className="text-sm font-semibold mb-1">⚠️ 에러 발생</div>
          <div className="text-xs">{error}</div>
        </div>
      )}

      <Tabs defaultValue="my-prs" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-4">
          <TabsTrigger value="my-prs">{t('pr.myPRs')}</TabsTrigger>
          <TabsTrigger value="review-requested">
            {t('pr.reviewRequested')}
          </TabsTrigger>
        </TabsList>

        <FilterBar />

        <TabsContent value="my-prs" className="flex-1 overflow-hidden mt-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              {t('pr.loading')}
            </div>
          ) : (
            <PRList
              prs={myPRs}
              sortBy={sortBy}
              sortOrder={sortOrder}
              hideDraft={hideDraft}
              lineDiffs={myPRLineDiffs}
            />
          )}
        </TabsContent>

        <TabsContent
          value="review-requested"
          className="flex-1 overflow-hidden mt-0"
        >
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              {t('pr.loading')}
            </div>
          ) : (
            <PRList
              prs={reviewRequested}
              sortBy={sortBy}
              sortOrder={sortOrder}
              hideDraft={hideDraft}
              lineDiffs={reviewRequestedLineDiffs}
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function App() {
  const githubToken = useSettingsStore((state) => state.githubToken);
  const client = githubToken ? getApolloClient({ token: githubToken }) : null;

  if (!client) {
    return (
      <ThemeProvider>
        <SidepanelContent />
      </ThemeProvider>
    );
  }

  return (
    <ApolloProviderImport client={client}>
      <ThemeProvider>
        <SidepanelContent />
      </ThemeProvider>
    </ApolloProviderImport>
  );
}
