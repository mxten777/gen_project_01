// 환경 변수 타입 정의
export interface EnvironmentConfig {
  NODE_ENV: 'development' | 'production' | 'test';
  API_BASE_URL: string;
  FIREBASE_CONFIG?: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
  };
  ANALYTICS_ID?: string;
  SENTRY_DSN?: string;
}

// 환경 변수 기본값 및 유효성 검사
const requiredEnvVars = ['API_BASE_URL'] as const;

export const getEnvironmentConfig = (): EnvironmentConfig => {
  const config: EnvironmentConfig = {
    NODE_ENV: (process.env.NODE_ENV as EnvironmentConfig['NODE_ENV']) || 'development',
    API_BASE_URL: process.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
    FIREBASE_CONFIG: process.env.VITE_FIREBASE_CONFIG 
      ? JSON.parse(process.env.VITE_FIREBASE_CONFIG)
      : undefined,
    ANALYTICS_ID: process.env.VITE_ANALYTICS_ID,
    SENTRY_DSN: process.env.VITE_SENTRY_DSN,
  };

  // 필수 환경 변수 검증
  for (const envVar of requiredEnvVars) {
    if (!config[envVar]) {
      throw new Error(`Missing required environment variable: ${envVar}`);
    }
  }

  return config;
};

// 환경별 설정
export const isDevelopment = () => getEnvironmentConfig().NODE_ENV === 'development';
export const isProduction = () => getEnvironmentConfig().NODE_ENV === 'production';
export const isTest = () => getEnvironmentConfig().NODE_ENV === 'test';

// API 엔드포인트 상수
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile',
  },
  APPROVALS: {
    LIST: '/approvals',
    CREATE: '/approvals',
    UPDATE: (id: string) => `/approvals/${id}`,
    DELETE: (id: string) => `/approvals/${id}`,
    APPROVE: (id: string) => `/approvals/${id}/approve`,
    REJECT: (id: string) => `/approvals/${id}/reject`,
  },
  QUOTES: {
    LIST: '/quotes',
    CREATE: '/quotes',
    UPDATE: (id: string) => `/quotes/${id}`,
    DELETE: (id: string) => `/quotes/${id}`,
    SEND: (id: string) => `/quotes/${id}/send`,
    PDF: (id: string) => `/quotes/${id}/pdf`,
  },
  REMINDERS: {
    LIST: '/reminders',
    CREATE: '/reminders',
    UPDATE: (id: string) => `/reminders/${id}`,
    DELETE: (id: string) => `/reminders/${id}`,
  },
  TICKETS: {
    LIST: '/tickets',
    CREATE: '/tickets',
    UPDATE: (id: string) => `/tickets/${id}`,
    DELETE: (id: string) => `/tickets/${id}`,
    COMMENTS: (id: string) => `/tickets/${id}/comments`,
  },
} as const;