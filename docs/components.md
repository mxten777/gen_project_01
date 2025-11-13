# 컴포넌트 라이브러리 문서

## 📚 UI 컴포넌트

### Button
재사용 가능한 버튼 컴포넌트

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | 버튼 내용 |
| variant | 'primary' \| 'secondary' \| 'success' \| 'danger' \| 'ghost' \| 'outline' | 'primary' | 버튼 스타일 변형 |
| size | 'sm' \| 'md' \| 'lg' | 'md' | 버튼 크기 |
| isLoading | boolean | false | 로딩 상태 |
| disabled | boolean | false | 비활성화 상태 |
| fullWidth | boolean | false | 전체 너비 사용 |
| leftIcon | ReactNode | - | 왼쪽 아이콘 |
| rightIcon | ReactNode | - | 오른쪽 아이콘 |
| animate | boolean | true | 애니메이션 활성화 |

#### 사용 예시
```tsx
import { Button } from './components/ui/Button';

// 기본 사용
<Button onClick={() => console.log('clicked')}>
  클릭하세요
</Button>

// 변형과 크기
<Button variant="primary" size="lg">
  Primary Large
</Button>

// 아이콘과 함께
<Button leftIcon={<Icon />} variant="outline">
  아이콘 버튼
</Button>

// 로딩 상태
<Button isLoading>
  처리 중...
</Button>
```

---

### Modal
모달 다이얼로그 컴포넌트

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| isOpen | boolean | false | 모달 표시 상태 |
| onClose | () => void | - | 닫기 콜백 |
| title | string | - | 모달 제목 |
| children | ReactNode | - | 모달 내용 |
| size | 'sm' \| 'md' \| 'lg' \| 'xl' | 'md' | 모달 크기 |
| closeOnEscape | boolean | true | ESC 키로 닫기 |
| closeOnOverlayClick | boolean | true | 오버레이 클릭으로 닫기 |

#### 사용 예시
```tsx
import { Modal } from './components/ui/Modal';

const [isOpen, setIsOpen] = useState(false);

<Modal 
  isOpen={isOpen} 
  onClose={() => setIsOpen(false)}
  title="확인"
  size="md"
>
  <p>정말로 삭제하시겠습니까?</p>
  <div className="flex gap-2 mt-4">
    <Button onClick={() => setIsOpen(false)}>취소</Button>
    <Button variant="danger">삭제</Button>
  </div>
</Modal>
```

---

### Tooltip
툴팁 컴포넌트

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| content | ReactNode | - | 툴팁 내용 |
| children | ReactNode | - | 트리거 요소 |
| position | 'top' \| 'bottom' \| 'left' \| 'right' | 'top' | 툴팁 위치 |
| delay | number | 0 | 표시 지연 시간(ms) |
| disabled | boolean | false | 툴팁 비활성화 |

#### 사용 예시
```tsx
import { Tooltip } from './components/ui/Tooltip';

<Tooltip content="도움말 텍스트" position="top">
  <Button>도움말</Button>
</Tooltip>
```

---

### LoadingSpinner
로딩 인디케이터 컴포넌트

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | 'sm' \| 'md' \| 'lg' | 'md' | 스피너 크기 |
| color | string | 'blue' | 스피너 색상 |
| text | string | - | 로딩 텍스트 |

#### 사용 예시
```tsx
import { LoadingSpinner } from './components/ui/LoadingSpinner';

<LoadingSpinner size="lg" text="로딩 중..." />
```

---

### Notification
알림 토스트 컴포넌트

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| type | 'success' \| 'error' \| 'warning' \| 'info' | 'info' | 알림 타입 |
| title | string | - | 알림 제목 |
| message | string | - | 알림 메시지 |
| duration | number | 5000 | 자동 닫기 시간(ms) |
| onClose | () => void | - | 닫기 콜백 |

#### 사용 예시
```tsx
import { useNotification } from './hooks/useNotification';

const { showNotification } = useNotification();

// 성공 알림
showNotification({
  type: 'success',
  title: '성공',
  message: '데이터가 저장되었습니다.',
});

// 에러 알림
showNotification({
  type: 'error',
  title: '오류',
  message: '처리 중 오류가 발생했습니다.',
});
```

## 🚀 성능 컴포넌트

### OptimizedImage
최적화된 이미지 컴포넌트

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| src | string | - | 이미지 소스 |
| alt | string | - | 대체 텍스트 |
| width | number | - | 이미지 너비 |
| height | number | - | 이미지 높이 |
| lazy | boolean | true | 지연 로딩 |
| placeholder | string | - | 플레이스홀더 텍스트 |
| quality | number | 80 | 이미지 품질 |
| format | 'webp' \| 'avif' \| 'jpeg' \| 'png' | 'webp' | 이미지 포맷 |

#### 사용 예시
```tsx
import { OptimizedImage } from './components/performance/OptimizedImage';

<OptimizedImage
  src="/images/hero.jpg"
  alt="Hero Image"
  width={800}
  height={400}
  placeholder="이미지 로딩 중..."
  quality={90}
  format="webp"
/>
```

---

### VirtualTable
가상화된 테이블 컴포넌트

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| data | T[] | - | 테이블 데이터 |
| columns | Column[] | - | 컬럼 정의 |
| rowHeight | number | 60 | 행 높이 |
| containerHeight | number | 400 | 컨테이너 높이 |

#### Column 타입
```tsx
interface Column<T> {
  key: keyof T;
  header: string;
  width?: number;
  render?: (value: T[keyof T], item: T) => ReactNode;
}
```

#### 사용 예시
```tsx
import { VirtualTable } from './components/performance/VirtualTable';

const columns = [
  { 
    key: 'name', 
    header: '이름', 
    width: 200 
  },
  { 
    key: 'email', 
    header: '이메일', 
    width: 300 
  },
  {
    key: 'status',
    header: '상태',
    width: 100,
    render: (value, item) => (
      <Badge variant={value === 'active' ? 'success' : 'error'}>
        {value}
      </Badge>
    )
  }
];

<VirtualTable
  data={users}
  columns={columns}
  rowHeight={60}
  containerHeight={500}
/>
```

---

### LazyContainer
지연 로딩 컨테이너

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | 로딩할 콘텐츠 |
| fallback | ReactNode | - | 로딩 중 표시할 컴포넌트 |
| threshold | number | 0.1 | 교차 비율 임계값 |
| rootMargin | string | '100px' | 루트 마진 |

#### 사용 예시
```tsx
import { LazyContainer } from './components/performance/LazyContainer';

<LazyContainer 
  fallback={<LoadingSpinner />}
  threshold={0.1}
  rootMargin="50px"
>
  <HeavyComponent />
</LazyContainer>
```

---

### MemoizedChart
메모이제이션된 차트 래퍼

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| data | any[] | - | 차트 데이터 |
| children | ReactNode | - | 차트 컴포넌트 |

#### 사용 예시
```tsx
import { MemoizedChart } from './components/performance/MemoizedChart';
import { LineChart } from 'recharts';

<MemoizedChart data={chartData}>
  <LineChart width={400} height={300} data={chartData}>
    {/* 차트 설정 */}
  </LineChart>
</MemoizedChart>
```

## 🔧 커스텀 훅

### useLocalStorage
로컬 스토리지 관리 훅

```tsx
import { useLocalStorage } from './hooks/useLocalStorage';

const [user, setUser] = useLocalStorage<User>('user', null);

// 사용
setUser(newUser);
```

### useTheme
테마 관리 훅

```tsx
import { useTheme } from './hooks/useTheme';

const { theme, toggleTheme, setTheme } = useTheme();

// 다크 모드 토글
<Button onClick={toggleTheme}>
  {theme === 'dark' ? '🌙' : '☀️'}
</Button>
```

### useDebounce
디바운스 훅

```tsx
import { useDebounce } from './hooks/useDebounce';

const [searchTerm, setSearchTerm] = useState('');
const debouncedSearchTerm = useDebounce(searchTerm, 300);

// debouncedSearchTerm이 300ms 후에 업데이트됨
```

### useAsync
비동기 상태 관리 훅

```tsx
import { useAsync } from './hooks/useAsync';

const { data, loading, error, execute } = useAsync(fetchUsers);

useEffect(() => {
  execute();
}, []);
```

## 📱 반응형 디자인

### 브레이크포인트
```scss
// Tailwind CSS 브레이크포인트
sm: 640px   // 태블릿
md: 768px   // 태블릿 가로
lg: 1024px  // 데스크톱
xl: 1280px  // 대형 데스크톱
2xl: 1536px // 초대형 데스크톱
```

### 반응형 사용 예시
```tsx
<div className="
  flex flex-col 
  sm:flex-row 
  gap-4 
  p-4 
  sm:p-6 
  lg:p-8
">
  <div className="
    w-full 
    sm:w-1/2 
    lg:w-1/3
  ">
    Content
  </div>
</div>
```

## 🎨 테마 시스템

### CSS 변수
```css
:root {
  --color-primary: #3b82f6;
  --color-secondary: #6b7280;
  --color-success: #10b981;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  --color-info: #06b6d4;
}

[data-theme='dark'] {
  --color-primary: #60a5fa;
  --color-secondary: #9ca3af;
  /* ... */
}
```

### 테마 사용
```tsx
const Button = ({ variant = 'primary' }) => {
  return (
    <button 
      className={`
        bg-${variant}-600 
        text-white 
        dark:bg-${variant}-500
        hover:bg-${variant}-700 
        dark:hover:bg-${variant}-600
      `}
    >
      Button
    </button>
  );
};
```

---

이 문서는 프로젝트의 컴포넌트 사용법과 개발 가이드라인을 제공합니다. 
새로운 컴포넌트를 추가할 때는 이 문서도 함께 업데이트해 주세요.