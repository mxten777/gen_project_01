# Vibe Office Hub - Business Management Suite

![Vibe Office Hub](./public/images/baikal_logo_trans.png)

## 🚀 프로젝트 소개

**Vibe Office Hub**는 현대적인 비즈니스 관리를 위한 프리미엄급 웹 애플리케이션입니다. React 19, TypeScript, Tailwind CSS를 기반으로 구축된 고성능 SPA로, 결재, 견적, 일정 관리, 헬프데스크 등의 핵심 비즈니스 기능을 제공합니다.

## ✨ 주요 기능

### 📊 **대시보드**
- 실시간 비즈니스 메트릭 시각화  
- 인터랙티브 차트 및 위젯
- 커스터마이징 가능한 레이아웃

### ✅ **결재 시스템**
- 전자 결재 워크플로우
- 다단계 승인 프로세스  
- 결재 히스토리 및 알림

### 💰 **견적 관리**
- 동적 견적서 생성
- PDF 출력 및 공유
- 고객 관리 통합

### ⏰ **일정 관리**
- 캘린더 기반 일정 관리
- 리마인더 및 알림
- 팀 일정 공유

### 💬 **헬프데스크**
- 티켓 기반 고객 지원
- 실시간 채팅
- 이슈 추적 및 분석

### ⚡ **성능 모니터링**
- 실시간 성능 메트릭
- 메모리 사용량 추적  
- 번들 분석 도구

## 🛠️ 기술 스택

### **Frontend**
- **React 19.2.0** - 최신 React 기능 활용
- **TypeScript 5.7** - 타입 안전성 보장
- **Vite 7.2.2** - 고속 개발 환경
- **Tailwind CSS 3.3.3** - 유틸리티 퍼스트 스타일링

### **상태 관리 & 라우팅**
- **Zustand** - 경량 상태 관리
- **React Router 7.9.5** - 클라이언트 사이드 라우팅
- **React Intl** - 다국어 지원

### **UI/UX & 애니메이션**
- **Framer Motion** - 고급 애니메이션
- **Headless UI** - 접근성 우선 컴포넌트
- **Recharts** - 데이터 시각화

### **개발 도구 & 품질**
- **ESLint + Prettier** - 코드 품질 관리
- **Vitest** - 테스팅 프레임워크
- **Rollup Bundle Analyzer** - 번들 분석

## 🚀 시작하기

### **필수 요구사항**
- Node.js 18+ 
- npm 9+

### **설치 및 실행**

1. **의존성 설치**
```bash
npm install
```

2. **개발 서버 실행**
```bash
npm run dev
```

3. **브라우저에서 확인**
```
http://localhost:5173
```

### **빌드 및 배포**

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기  
npm run preview
```

## 📋 스크립트 명령어

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | ESLint 검사 |
| `npm run lint:fix` | ESLint 자동 수정 |
| `npm run format` | Prettier 포맷팅 |
| `npm run test` | 테스트 실행 |
| `npm run test:coverage` | 커버리지 측정 |

## 🎨 주요 특징

### **🌙 다크/라이트 모드**
- 시스템 설정 자동 감지
- 부드러운 테마 전환 애니메이션
- 모든 컴포넌트 테마 지원

### **📱 반응형 디자인**
- 모바일 우선 접근 방식
- 태블릿, 데스크톱 최적화
- 터치 친화적 인터페이스

### **⚡ 성능 최적화**
- 코드 스플리팅으로 초기 로딩 개선
- 이미지 지연 로딩
- 가상화를 통한 대용량 데이터 처리
- 실시간 성능 모니터링

## 📊 성능 모니터링

애플리케이션 실행 후 `/performance` 페이지에서 실시간 성능 메트릭을 확인할 수 있습니다:

- **핵심 웹 바이탈** (LCP, FID, CLS)
- **메모리 사용량**
- **리소스 로딩 분석**
- **번들 크기 정보**

## 🧪 테스팅

### **유닛 테스트**
```bash
npm run test
```

### **테스트 커버리지**  
```bash
npm run test:coverage
```

## 🏗️ 프로젝트 구조

```
src/
├── components/           # 재사용 가능한 컴포넌트
│   ├── ui/              # 기본 UI 컴포넌트
│   ├── performance/     # 성능 최적화 컴포넌트
│   └── LazyComponents.tsx # 지연 로딩 컴포넌트
├── modules/             # 기능별 모듈
│   ├── approval/        # 결재 시스템
│   ├── quote/           # 견적 관리
│   ├── reminder/        # 일정 관리
│   └── helpdesk/        # 헬프데스크
├── types/               # TypeScript 타입 정의
├── stores/              # Zustand 상태 스토어
├── utils/               # 유틸리티 함수
├── hooks/               # 커스텀 훅
├── contexts/            # React 컨텍스트
├── config/              # 설정 파일
└── test/                # 테스트 파일
```

## 🔧 개발 가이드

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
