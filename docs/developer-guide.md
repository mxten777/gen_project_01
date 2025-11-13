# 개발자 가이드

## 📋 목차

1. [개발 환경 설정](#개발-환경-설정)
2. [코딩 컨벤션](#코딩-컨벤션)
3. [컴포넌트 개발 가이드](#컴포넌트-개발-가이드)
4. [상태 관리](#상태-관리)
5. [API 연동](#api-연동)
6. [테스트 작성](#테스트-작성)
7. [성능 최적화](#성능-최적화)
8. [배포 가이드](#배포-가이드)

## 🛠️ 개발 환경 설정

### IDE 설정
**VS Code 권장 확장**
```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint", 
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

### 개발 도구
```bash
# 코드 포맷팅
npm run format

# 린팅 및 자동 수정
npm run lint:fix

# 테스트 실행
npm run test

# 성능 분석
npm run build # 번들 분석 결과는 dist/stats.html
```

## 📝 코딩 컨벤션

### 파일명 규칙
```
컴포넌트: PascalCase (Button.tsx)
훅: camelCase (useAuth.ts)
유틸리티: camelCase (helpers.ts)
타입: camelCase (types.ts)
상수: UPPER_CASE (constants.ts)
```

### 폴더 구조
```
src/
├── components/
│   ├── ui/           # 재사용 가능한 UI 컴포넌트
│   └── layout/       # 레이아웃 컴포넌트
├── modules/
│   └── feature/      # 기능별 모듈
│       ├── components/
│       ├── hooks/
│       └── types/
├── shared/           # 공통 리소스
├── utils/            # 유틸리티 함수
└── types/            # 전역 타입 정의
```

### TypeScript 규칙

#### 인터페이스 정의
```typescript
// ✅ 좋은 예
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

// ❌ 나쁜 예  
interface ButtonProps {
  children: any;
  variant: string;
  size: string;
  disabled: boolean;
  onClick: Function;
}
```

#### 컴포넌트 타입 정의
```typescript
// ✅ 함수형 컴포넌트
export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary',
  ...props 
}) => {
  return (
    <button 
      className={getVariantStyles(variant)}
      {...props}
    >
      {children}
    </button>
  );
};

// ✅ 제네릭 컴포넌트
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

export const List = <T,>({ items, renderItem }: ListProps<T>) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
};
```

## 🧩 컴포넌트 개발 가이드

### 기본 컴포넌트 구조
```typescript
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

interface ComponentProps {
  // props 정의
}

export const Component: React.FC<ComponentProps> = ({ 
  // props 구조분해할당
}) => {
  // 1. 상태 정의
  const [state, setState] = React.useState();
  
  // 2. 커스텀 훅 사용
  const { data, loading } = useCustomHook();
  
  // 3. 이벤트 핸들러
  const handleClick = React.useCallback(() => {
    // 로직
  }, []);
  
  // 4. 메모이제이션
  const memoizedValue = React.useMemo(() => {
    return computeValue();
  }, [dependency]);
  
  // 5. 조건부 렌더링
  if (loading) {
    return <LoadingSpinner />;
  }
  
  // 6. JSX 반환
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={cn(
        "base-styles",
        variant && `variant-${variant}`,
        className
      )}
    >
      {children}
    </motion.div>
  );
};

Component.displayName = 'Component';
```

### 애니메이션 가이드
```typescript
// Framer Motion 애니메이션 변수
const animations = {
  fadeIn: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3 }
  },
  slideIn: {
    initial: { x: -100 },
    animate: { x: 0 },
    transition: { type: 'spring', stiffness: 300 }
  }
};

// 사용 예시
<motion.div {...animations.fadeIn}>
  Content
</motion.div>
```

### 스타일링 가이드
```typescript
// ✅ 조건부 클래스 사용
const buttonStyles = cn(
  // 기본 스타일
  'px-4 py-2 rounded-lg font-medium transition-all duration-200',
  // 변형별 스타일
  {
    'bg-blue-600 text-white hover:bg-blue-700': variant === 'primary',
    'bg-gray-200 text-gray-900 hover:bg-gray-300': variant === 'secondary',
    'border border-gray-300 hover:border-gray-400': variant === 'outline',
  },
  // 크기별 스타일
  {
    'text-sm px-3 py-1': size === 'sm',
    'text-base px-4 py-2': size === 'md',
    'text-lg px-6 py-3': size === 'lg',
  },
  // 상태별 스타일
  {
    'opacity-50 cursor-not-allowed': disabled,
    'cursor-pointer': !disabled,
  }
);
```

## 🗃️ 상태 관리

### Zustand 스토어 작성
```typescript
import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  
  // Actions
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        token: null,
        isAuthenticated: false,

        login: async (credentials) => {
          try {
            const { user, token } = await authAPI.login(credentials);
            set({ 
              user, 
              token, 
              isAuthenticated: true 
            });
          } catch (error) {
            throw error;
          }
        },

        logout: () => {
          set({ 
            user: null, 
            token: null, 
            isAuthenticated: false 
          });
        },

        updateUser: (userData) => {
          const currentUser = get().user;
          if (currentUser) {
            set({ 
              user: { ...currentUser, ...userData } 
            });
          }
        },
      }),
      {
        name: 'auth-store',
        partialize: (state) => ({ 
          token: state.token,
          user: state.user 
        }),
      }
    ),
    { name: 'AuthStore' }
  )
);
```

### 커스텀 훅 작성
```typescript
import { useAuthStore } from '../stores/authStore';

export const useAuth = () => {
  const { 
    user, 
    isAuthenticated, 
    login, 
    logout 
  } = useAuthStore();

  const loginWithEmail = React.useCallback(async (
    email: string, 
    password: string
  ) => {
    try {
      await login({ email, password });
    } catch (error) {
      // 에러 처리
      throw new Error('로그인에 실패했습니다.');
    }
  }, [login]);

  return {
    user,
    isAuthenticated,
    loginWithEmail,
    logout,
  };
};
```

## 🌐 API 연동

### API 클라이언트 사용
```typescript
import { apiClient } from '../utils/api';
import type { User, CreateUserRequest } from '../types';

// GET 요청
export const getUsers = async (): Promise<User[]> => {
  return apiClient.get<User[]>('/users');
};

// POST 요청
export const createUser = async (userData: CreateUserRequest): Promise<User> => {
  return apiClient.post<User>('/users', userData);
};

// PUT 요청
export const updateUser = async (id: string, userData: Partial<User>): Promise<User> => {
  return apiClient.put<User>(`/users/${id}`, userData);
};

// DELETE 요청
export const deleteUser = async (id: string): Promise<void> => {
  return apiClient.delete(`/users/${id}`);
};
```

### React Query 패턴 (권장)
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
    staleTime: 5 * 60 * 1000, // 5분
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};
```

## 🧪 테스트 작성

### 컴포넌트 테스트
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '../Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('calls onClick handler when clicked', async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => {
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  it('applies correct variant styles', () => {
    render(<Button variant="primary">Primary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-blue-600');
  });
});
```

### 훅 테스트
```typescript
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useCounter } from '../useCounter';

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('increments count', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
  });
});
```

## ⚡ 성능 최적화

### 메모이제이션
```typescript
// React.memo로 컴포넌트 최적화
export const ExpensiveComponent = React.memo<Props>(({ data }) => {
  return <div>{/* 복잡한 렌더링 로직 */}</div>;
});

// useMemo로 값 메모이제이션
const expensiveValue = React.useMemo(() => {
  return heavyComputation(data);
}, [data]);

// useCallback으로 함수 메모이제이션
const handleSubmit = React.useCallback((values) => {
  onSubmit(values);
}, [onSubmit]);
```

### 지연 로딩
```typescript
// 컴포넌트 지연 로딩
const LazyComponent = React.lazy(() => import('./HeavyComponent'));

// 사용
<Suspense fallback={<LoadingSpinner />}>
  <LazyComponent />
</Suspense>

// 조건부 지연 로딩
const ConditionalLazy = React.lazy(() => 
  condition ? import('./ComponentA') : import('./ComponentB')
);
```

### 가상화
```typescript
import { VirtualTable } from '../components/performance/VirtualTable';

const LargeDataList = ({ data }: { data: Item[] }) => {
  const columns = [
    { key: 'name', header: 'Name', width: 200 },
    { key: 'email', header: 'Email', width: 300 },
    { key: 'status', header: 'Status', width: 100 },
  ];

  return (
    <VirtualTable
      data={data}
      columns={columns}
      rowHeight={60}
      containerHeight={400}
    />
  );
};
```

## 🚀 배포 가이드

### 환경 변수 설정
```bash
# .env.production
VITE_API_BASE_URL=https://api.example.com
VITE_ANALYTICS_ID=GA_TRACKING_ID
VITE_SENTRY_DSN=https://sentry.io/dsn
```

### 빌드 최적화
```bash
# 프로덕션 빌드
npm run build

# 번들 크기 분석
npm run build
# 생성된 dist/stats.html 파일 확인

# 미리보기
npm run preview
```

### Docker 배포
```dockerfile
# Dockerfile
FROM node:18-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### CI/CD (GitHub Actions)
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: vercel/action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 📚 참고 자료

- [React 공식 문서](https://react.dev/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Framer Motion 가이드](https://www.framer.com/motion/)
- [Zustand 문서](https://zustand.docs.pmnd.rs/)
- [Vitest 가이드](https://vitest.dev/guide/)

---

**Happy Coding! 🚀**