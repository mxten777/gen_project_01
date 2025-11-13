# 배포 가이드

## 🚀 배포 준비

### 환경 변수 설정

#### 개발 환경 (.env.local)
```bash
# API 설정
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=10000

# 인증 설정
VITE_JWT_SECRET=your-jwt-secret
VITE_AUTH_COOKIE_NAME=vibe-auth

# Firebase 설정 (선택사항)
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id

# 분석 도구
VITE_GOOGLE_ANALYTICS_ID=GA-XXXX
VITE_SENTRY_DSN=https://sentry.io/dsn

# 디버그 모드
VITE_DEBUG_MODE=true
```

#### 프로덕션 환경 (.env.production)
```bash
# API 설정
VITE_API_BASE_URL=https://api.vibeoffice.com
VITE_API_TIMEOUT=5000

# 인증 설정
VITE_JWT_SECRET=production-jwt-secret
VITE_AUTH_COOKIE_NAME=vibe-auth

# Firebase 설정
VITE_FIREBASE_API_KEY=prod-api-key
VITE_FIREBASE_AUTH_DOMAIN=vibeoffice.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=vibeoffice

# 분석 도구
VITE_GOOGLE_ANALYTICS_ID=GA-PROD-XXXX
VITE_SENTRY_DSN=https://sentry.io/prod-dsn

# 디버그 모드
VITE_DEBUG_MODE=false
```

### 빌드 설정 확인

#### vite.config.ts 최적화
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  build: {
    // 청크 분할 최적화
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['framer-motion', '@headlessui/react'],
          utils: ['zustand', 'react-intl'],
          charts: ['recharts'],
        },
      },
    },
    // 압축 최적화
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: process.env.NODE_ENV === 'production',
        drop_debugger: process.env.NODE_ENV === 'production',
      },
    },
    // 청크 크기 경고
    chunkSizeWarningLimit: 1000,
  },
  // 프리뷰 서버 설정
  preview: {
    port: 3000,
    host: true,
  },
});
```

## 🌐 Vercel 배포

### 1. Vercel CLI 설치 및 설정
```bash
# Vercel CLI 설치
npm install -g vercel

# 로그인
vercel login

# 프로젝트 초기화
vercel

# 환경 변수 설정
vercel env add VITE_API_BASE_URL production
```

### 2. vercel.json 설정
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/static/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 3. 배포 실행
```bash
# 프로덕션 배포
vercel --prod

# 미리보기 배포
vercel
```

## 🚢 Netlify 배포

### 1. netlify.toml 설정
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"

[[headers]]
  for = "/static/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### 2. Netlify CLI 배포
```bash
# CLI 설치
npm install -g netlify-cli

# 로그인
netlify login

# 초기화
netlify init

# 배포
netlify deploy --prod
```

## 🐳 Docker 배포

### 1. Dockerfile 생성
```dockerfile
# 멀티 스테이지 빌드
FROM node:18-alpine AS builder

# 작업 디렉토리 설정
WORKDIR /app

# 패키지 파일 복사
COPY package*.json ./

# 의존성 설치
RUN npm ci --only=production && npm cache clean --force

# 소스 코드 복사
COPY . .

# 빌드
RUN npm run build

# Nginx 스테이지
FROM nginx:alpine

# Nginx 설정 복사
COPY nginx.conf /etc/nginx/nginx.conf

# 빌드된 파일 복사
COPY --from=builder /app/dist /usr/share/nginx/html

# 포트 노출
EXPOSE 80

# 컨테이너 시작
CMD ["nginx", "-g", "daemon off;"]
```

### 2. nginx.conf 설정
```nginx
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    sendfile on;
    keepalive_timeout 65;

    # Gzip 압축
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json;

    server {
        listen 80;
        server_name localhost;
        
        root /usr/share/nginx/html;
        index index.html;

        # SPA 라우팅 지원
        location / {
            try_files $uri $uri/ /index.html;
        }

        # 정적 파일 캐싱
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }

        # Gzip 압축 파일 서빙
        location ~* \.(js|css)$ {
            gzip_static on;
        }
    }
}
```

### 3. Docker 빌드 및 실행
```bash
# 이미지 빌드
docker build -t vibe-office-hub .

# 컨테이너 실행
docker run -p 3000:80 vibe-office-hub

# Docker Compose 사용
docker-compose up -d
```

### 4. docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:80"
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  # Redis (세션 저장용)
  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
    restart: unless-stopped

  # PostgreSQL (데이터베이스)
  postgres:
    image: postgres:13
    environment:
      POSTGRES_DB: vibeoffice
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

volumes:
  postgres_data:
```

## ☁️ AWS S3 + CloudFront 배포

### 1. S3 버킷 생성 및 설정
```bash
# AWS CLI 설치 후 설정
aws configure

# S3 버킷 생성
aws s3 mb s3://vibe-office-hub-prod

# 정적 웹사이트 호스팅 활성화
aws s3 website s3://vibe-office-hub-prod --index-document index.html --error-document index.html
```

### 2. 배포 스크립트 (deploy.sh)
```bash
#!/bin/bash

# 빌드
npm run build

# S3에 업로드
aws s3 sync dist/ s3://vibe-office-hub-prod --delete

# CloudFront 캐시 무효화
aws cloudfront create-invalidation --distribution-id E1234567890 --paths "/*"

echo "배포 완료!"
```

### 3. CloudFront 설정 (cloudfront.json)
```json
{
  "DistributionConfig": {
    "CallerReference": "vibe-office-hub-2024",
    "Comment": "Vibe Office Hub Distribution",
    "Enabled": true,
    "Origins": [
      {
        "Id": "S3-vibe-office-hub-prod",
        "DomainName": "vibe-office-hub-prod.s3.amazonaws.com",
        "S3OriginConfig": {
          "OriginAccessIdentity": ""
        }
      }
    ],
    "DefaultCacheBehavior": {
      "TargetOriginId": "S3-vibe-office-hub-prod",
      "ViewerProtocolPolicy": "redirect-to-https",
      "Compress": true,
      "CachePolicyId": "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"
    },
    "CustomErrorResponses": [
      {
        "ErrorCode": 404,
        "ResponseCode": 200,
        "ResponsePagePath": "/index.html"
      }
    ]
  }
}
```

## 🔄 CI/CD 파이프라인

### GitHub Actions (.github/workflows/deploy.yml)
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout
        uses: actions/checkout@v3
        
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run linting
        run: npm run lint
        
      - name: Run tests
        run: npm run test:coverage
        
      - name: Upload coverage
        uses: codecov/codecov-action@v3

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - name: Checkout
        uses: actions/checkout@v3
        
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        env:
          VITE_API_BASE_URL: ${{ secrets.VITE_API_BASE_URL }}
          VITE_FIREBASE_API_KEY: ${{ secrets.VITE_FIREBASE_API_KEY }}
          
      - name: Deploy to Vercel
        uses: vercel/action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

### GitLab CI (.gitlab-ci.yml)
```yaml
stages:
  - test
  - build
  - deploy

cache:
  paths:
    - node_modules/

test:
  stage: test
  image: node:18
  script:
    - npm ci
    - npm run lint
    - npm run test:coverage
  coverage: '/Lines\s*:\s*(\d+\.\d+)%/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml

build:
  stage: build
  image: node:18
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/
    expire_in: 1 hour
  only:
    - main

deploy:
  stage: deploy
  image: node:18
  script:
    - npm install -g vercel
    - vercel --token $VERCEL_TOKEN --prod
  environment:
    name: production
    url: https://vibe-office-hub.vercel.app
  only:
    - main
```

## 📊 성능 모니터링

### 성능 메트릭 수집
```typescript
// src/utils/analytics.ts
export const trackPerformance = () => {
  // Core Web Vitals
  import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
    getCLS(console.log);
    getFID(console.log);
    getFCP(console.log);
    getLCP(console.log);
    getTTFB(console.log);
  });
};

// Sentry 성능 모니터링
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [
    new Sentry.BrowserTracing(),
  ],
  tracesSampleRate: 0.1,
});
```

### Google Analytics 설정
```typescript
// src/utils/gtag.ts
export const GA_TRACKING_ID = import.meta.env.VITE_GA_TRACKING_ID;

export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_location: url,
    });
  }
};

export const event = ({ action, category, label, value }: {
  action: string;
  category: string;
  label?: string;
  value?: number;
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};
```

## 🔒 보안 설정

### Content Security Policy
```html
<!-- public/index.html -->
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://www.googletagmanager.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://api.vibeoffice.com;
">
```

### 환경 변수 보안
```bash
# .env.example (공개 템플릿)
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=Vibe Office Hub
VITE_VERSION=1.0.0

# 실제 값은 배포 플랫폼에서 설정
# VITE_FIREBASE_API_KEY=실제값
# VITE_SENTRY_DSN=실제값
```

---

이 가이드를 참고하여 안전하고 효율적인 배포를 진행하세요! 🚀