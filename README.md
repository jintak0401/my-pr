# GitHub PR Manager

GitHub Pull Request 관리를 위한 Chrome 확장 프로그램입니다.

## 주요 기능

### 핵심 기능
- ✅ 내가 작성한 PR 목록 확인
- ✅ 나에게 리뷰 요청이 온 PR 목록 확인
- ✅ PR 클릭 시 해당 페이지로 이동 (Cmd/Ctrl + 클릭시 새 탭)
- ✅ 한국어/영어 다국어 지원

### 설정 기능
- 🔑 GitHub Token 입력 (Classic / Fine-grained 토큰 모두 지원)
- 🔍 정규식을 사용한 레포지토리 필터링
- 📁 Line diff 계산시 특정 파일 패턴 제외
- 🎨 다크모드/라이트모드/시스템모드
- 🖼️ Popup / Side Panel 보기 모드 선택
- 🌐 언어 선택 (한국어/영어)

### PR 정보 표시
- 📦 레포지토리 이름
- 📊 Line diff (설정에서 제외한 파일 제외하여 계산)
- ✓ Approve 개수
- 🌿 브랜치 명
- 📝 PR 제목
- 👤 작성자
- 📅 작성 날짜 (YY. MM. DD. (요일) HH:mm)

### 부가 기능
- 📋 Draft PR 필터링
- ⚠️ Change request 강조 표시
- 🔄 Approve/Merge/Close된 PR 자동 제거
- ⚡ GraphQL API 사용으로 빠른 데이터 로딩
- 💾 IndexedDB 캐싱 (5분 TTL)
- 🔔 백그라운드에서 5분마다 자동 갱신

### 정렬 및 필터
- 📅 생성일/수정일/변경 라인 수로 정렬
- ⬆️⬇️ 오름차순/내림차순 정렬
- 👻 Draft PR 숨기기

## 기술 스택

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite + CRXJS
- **UI**: shadcn/ui + Tailwind CSS v4
- **State Management**: Zustand
- **GraphQL Client**: Apollo Client
- **Caching**: IndexedDB (idb)
- **i18n**: react-i18next
- **Date Formatting**: date-fns

## 설치 방법

### 개발 모드

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev
```

### 프로덕션 빌드

```bash
# 빌드
pnpm build

# dist 폴더가 생성되며, release 폴더에 zip 파일이 생성됩니다
```

### Chrome에 설치

1. Chrome에서 `chrome://extensions` 페이지를 엽니다
2. 우측 상단의 "개발자 모드"를 활성화합니다
3. "압축해제된 확장 프로그램을 로드합니다" 클릭
4. `dist` 폴더를 선택합니다

## 사용 방법

1. 확장 프로그램 아이콘을 클릭하거나 설정 페이지를 엽니다
2. GitHub Token을 입력합니다
   - Settings → Developer settings → Personal access tokens에서 토큰 생성
   - 필요한 권한: `repo`, `read:user`
3. 선택 사항: 레포지토리 필터, 제외 파일 패턴 설정
4. Popup 또는 Side Panel에서 PR 목록 확인

## 프로젝트 구조

```
src/
├── components/
│   ├── ui/              # shadcn/ui 컴포넌트
│   ├── shared/          # 공용 컴포넌트 (PRCard, PRList, FilterBar, ThemeProvider)
│   └── settings/        # 설정 관련 컴포넌트
├── lib/
│   ├── apollo/          # Apollo Client 설정 및 GraphQL 쿼리
│   ├── cache/           # IndexedDB 캐싱
│   ├── i18n/            # 다국어 설정
│   └── utils.ts         # 유틸리티 함수
├── stores/              # Zustand stores
│   ├── useSettingsStore.ts
│   ├── usePRStore.ts
│   └── useThemeStore.ts
├── types/               # TypeScript 타입 정의
├── hooks/               # Custom hooks
├── popup/               # Popup 페이지
├── sidepanel/           # Side Panel 페이지
├── options/             # 설정 페이지
└── background/          # Service Worker
```

## 컨벤션

이 프로젝트는 다음 코딩 컨벤션을 따릅니다:

- React의 `useEffect`는 기명 함수 사용
- API 호출 함수는 HTTP method를 prefix로 사용 (예: `getUser`, `postComment`)
- Early return 시 bracket 사용
- 함수 인자는 객체 형태로 받기
- 커밋 메시지는 영어로 작성

## 라이선스

Private

## 개발자

- 개발: [Your Name]
- 버전: 0.0.1
