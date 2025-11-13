// 번들 분석을 위한 유틸리티 함수들
export const analyzeBundleSize = () => {
  const sizes = new Map<string, number>();
  const modules = new Map<string, string[]>();

  return {
    // 청크별 크기 분석
    analyzeChunks: (chunks: any[]) => {
      chunks.forEach(chunk => {
        sizes.set(chunk.name, chunk.size);
        modules.set(chunk.name, chunk.modules || []);
      });
      
      return Array.from(sizes.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([name, size]) => ({
          name,
          size,
          sizeFormatted: formatBytes(size),
          modules: modules.get(name) || [],
        }));
    },

    // 중복 모듈 감지
    findDuplicates: () => {
      const moduleCount = new Map<string, string[]>();
      
      modules.forEach((moduleList, chunkName) => {
        moduleList.forEach(moduleName => {
          if (!moduleCount.has(moduleName)) {
            moduleCount.set(moduleName, []);
          }
          moduleCount.get(moduleName)?.push(chunkName);
        });
      });

      return Array.from(moduleCount.entries())
        .filter(([_, chunks]) => chunks.length > 1)
        .map(([module, chunks]) => ({ module, chunks }));
    },

    // 최적화 제안 생성
    getOptimizationSuggestions: () => {
      const suggestions: string[] = [];
      const duplicates = Array.from(modules.entries());
      
      if (duplicates.length > 0) {
        suggestions.push('중복 모듈을 공통 청크로 분리하세요.');
      }
      
      const largeBundles = Array.from(sizes.entries())
        .filter(([_, size]) => size > 500 * 1024); // 500KB 이상
      
      if (largeBundles.length > 0) {
        suggestions.push('큰 번들을 더 작은 청크로 분할하세요.');
      }

      return suggestions;
    }
  };
};

// 바이트를 읽기 쉬운 형식으로 변환
export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// 성능 메트릭 수집
export const performanceMetrics = {
  // 페이지 로딩 성능
  getLoadingMetrics: () => {
    if (typeof window === 'undefined') return null;
    
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const paint = performance.getEntriesByType('paint');
    
    return {
      // 핵심 웹 바이탈
      firstContentfulPaint: paint.find(entry => entry.name === 'first-contentful-paint')?.startTime || 0,
      largestContentfulPaint: 0, // LCP는 별도 Observer 필요
      cumulativeLayoutShift: 0, // CLS는 별도 Observer 필요
      firstInputDelay: 0, // FID는 별도 Observer 필요
      
      // 네비게이션 타이밍
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.navigationStart,
      loadComplete: navigation.loadEventEnd - navigation.navigationStart,
      
      // 네트워크 관련
      dnsLookup: navigation.domainLookupEnd - navigation.domainLookupStart,
      tcpConnect: navigation.connectEnd - navigation.connectStart,
      responseTime: navigation.responseEnd - navigation.requestStart,
      
      // 렌더링 관련
      domProcessing: navigation.domComplete - navigation.domLoading,
      resourcesLoading: navigation.loadEventStart - navigation.domContentLoadedEventEnd,
    };
  },

  // 메모리 사용량
  getMemoryUsage: () => {
    if (typeof window === 'undefined' || !('memory' in performance)) return null;
    
    const memory = (performance as any).memory;
    return {
      usedJSHeapSize: formatBytes(memory.usedJSHeapSize),
      totalJSHeapSize: formatBytes(memory.totalJSHeapSize),
      jsHeapSizeLimit: formatBytes(memory.jsHeapSizeLimit),
      usage: ((memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100).toFixed(2) + '%',
    };
  },

  // 리소스 타이밍
  getResourceMetrics: () => {
    if (typeof window === 'undefined') return [];
    
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    
    return resources.map(resource => ({
      name: resource.name,
      type: getResourceType(resource.name),
      size: resource.transferSize || 0,
      sizeFormatted: formatBytes(resource.transferSize || 0),
      duration: resource.responseEnd - resource.startTime,
      cached: resource.transferSize === 0 && resource.decodedBodySize > 0,
    }));
  },

  // 성능 관찰자 설정
  setupObservers: () => {
    if (typeof window === 'undefined') return;

    // LCP 관찰
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          console.log('LCP:', lastEntry.startTime);
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

        // CLS 관찰
        const clsObserver = new PerformanceObserver((list) => {
          let clsScore = 0;
          list.getEntries().forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsScore += entry.value;
            }
          });
          console.log('CLS:', clsScore);
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });

        // FID 관찰
        const fidObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            console.log('FID:', entry.processingStart - entry.startTime);
          });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });
      } catch (error) {
        console.warn('Performance observers not supported:', error);
      }
    }
  }
};

// 리소스 타입 감지
const getResourceType = (url: string): string => {
  if (url.includes('.js')) return 'JavaScript';
  if (url.includes('.css')) return 'CSS';
  if (url.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) return 'Image';
  if (url.match(/\.(woff|woff2|ttf|eot)$/i)) return 'Font';
  return 'Other';
};

// React 컴포넌트 성능 프로파일링
export const componentProfiler = {
  // 컴포넌트 렌더링 시간 측정
  measureRenderTime: (componentName: string) => {
    const startTime = performance.now();
    
    return {
      end: () => {
        const endTime = performance.now();
        const duration = endTime - startTime;
        console.log(`${componentName} render time: ${duration.toFixed(2)}ms`);
        return duration;
      }
    };
  },

  // 리렌더링 추적
  trackReRenders: (componentName: string, dependencies: any[]) => {
    React.useEffect(() => {
      console.log(`${componentName} re-rendered`, { dependencies });
    });
  },

  // 메모이제이션 효과 측정
  measureMemoization: (componentName: string) => {
    const renderCount = React.useRef(0);
    
    React.useEffect(() => {
      renderCount.current += 1;
      console.log(`${componentName} render count: ${renderCount.current}`);
    });
    
    return renderCount.current;
  }
};

// 자동 성능 모니터링 설정
export const setupPerformanceMonitoring = () => {
  if (typeof window === 'undefined') return;
  
  // 페이지 로드 완료 후 메트릭 수집
  window.addEventListener('load', () => {
    setTimeout(() => {
      const metrics = performanceMetrics.getLoadingMetrics();
      const memory = performanceMetrics.getMemoryUsage();
      const resources = performanceMetrics.getResourceMetrics();
      
      console.group('📊 Performance Metrics');
      console.table(metrics);
      console.log('Memory Usage:', memory);
      console.log('Resources:', resources);
      console.groupEnd();
    }, 1000);
  });

  // 성능 관찰자 설정
  performanceMetrics.setupObservers();
  
  // 주기적 메모리 모니터링
  setInterval(() => {
    const memory = performanceMetrics.getMemoryUsage();
    if (memory) {
      console.log('Memory Usage:', memory);
    }
  }, 30000); // 30초마다
};