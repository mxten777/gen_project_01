// 전역 타입 정의
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'user';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BaseEntity {
  id: number | string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// 컴포넌트 공통 Props
export interface ComponentBaseProps {
  className?: string;
  children?: React.ReactNode;
  testId?: string;
}

// 폼 관련 타입
export interface FormField<T = any> {
  name: keyof T;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'date' | 'select' | 'textarea';
  placeholder?: string;
  required?: boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    message?: string;
  };
  options?: { label: string; value: any }[];
}

export interface FormValidation {
  isValid: boolean;
  errors: Record<string, string>;
}

// 상태 관리 관련 타입
export interface LoadingState {
  isLoading: boolean;
  loadingText?: string;
}

export interface ErrorState {
  hasError: boolean;
  errorMessage?: string;
  errorCode?: string;
}

export interface AsyncState<T = any> extends LoadingState, ErrorState {
  data: T | null;
}

// 테마 관련 타입
export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeConfig {
  mode: ThemeMode;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

// 라우터 관련 타입
export interface RouteConfig {
  path: string;
  name: string;
  component: React.ComponentType;
  icon?: string;
  isProtected?: boolean;
  requiredRoles?: User['role'][];
}

// 이벤트 관련 타입
export interface CustomEvent<T = any> {
  type: string;
  payload: T;
  timestamp: string;
}

// 검색 및 필터링 타입
export interface SearchParams {
  query?: string;
  filters?: Record<string, any>;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// 알림 타입
export interface NotificationConfig {
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  actions?: Array<{
    label: string;
    action: () => void;
  }>;
}