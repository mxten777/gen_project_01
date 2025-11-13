import React, { memo, useMemo } from 'react';

// 이미지 최적화 컴포넌트
interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  lazy?: boolean;
  placeholder?: string;
  quality?: number;
  format?: 'webp' | 'avif' | 'jpeg' | 'png';
}

export const OptimizedImage = memo<OptimizedImageProps>(({
  src,
  alt,
  width,
  height,
  lazy = true,
  placeholder,
  quality = 80,
  format = 'webp',
  className = '',
  ...props
}) => {
  const optimizedSrc = useMemo(() => {
    // 이미지 최적화 URL 생성 (실제 CDN 서비스 사용 시)
    const params = new URLSearchParams();
    if (width) params.set('w', width.toString());
    if (height) params.set('h', height.toString());
    params.set('q', quality.toString());
    params.set('f', format);
    
    return `${src}${src.includes('?') ? '&' : '?'}${params.toString()}`;
  }, [src, width, height, quality, format]);

  const [loaded, setLoaded] = React.useState(false);
  const [error, setError] = React.useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* 플레이스홀더 */}
      {!loaded && placeholder && (
        <div 
          className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center"
          style={{ aspectRatio: width && height ? `${width}/${height}` : undefined }}
        >
          {placeholder && (
            <span className="text-gray-400 dark:text-gray-500 text-sm">{placeholder}</span>
          )}
        </div>
      )}
      
      {/* 실제 이미지 */}
      <img
        src={optimizedSrc}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${error ? 'hidden' : ''}`}
        {...props}
      />
      
      {/* 에러 상태 */}
      {error && (
        <div className="absolute inset-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <span className="text-gray-400 dark:text-gray-500 text-sm">이미지 로드 실패</span>
        </div>
      )}
    </div>
  );
});

OptimizedImage.displayName = 'OptimizedImage';

// 가상화된 테이블 컴포넌트
interface VirtualTableProps<T> {
  data: T[];
  columns: Array<{
    key: keyof T;
    header: string;
    width?: number;
    render?: (value: T[keyof T], item: T) => React.ReactNode;
  }>;
  rowHeight?: number;
  containerHeight?: number;
  className?: string;
}

export const VirtualTable = memo(<T extends Record<string, any>>({
  data,
  columns,
  rowHeight = 60,
  containerHeight = 400,
  className = '',
}: VirtualTableProps<T>) => {
  const [scrollTop, setScrollTop] = React.useState(0);

  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / rowHeight);
    const visibleCount = Math.ceil(containerHeight / rowHeight);
    const endIndex = Math.min(startIndex + visibleCount + 5, data.length);
    
    return {
      startIndex: Math.max(0, startIndex - 5),
      endIndex,
      items: data.slice(Math.max(0, startIndex - 5), endIndex),
    };
  }, [data, scrollTop, rowHeight, containerHeight]);

  const totalHeight = data.length * rowHeight;
  const offsetY = visibleItems.startIndex * rowHeight;

  return (
    <div className={`border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden ${className}`}>
      {/* 헤더 */}
      <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex">
        {columns.map((column, index) => (
          <div
            key={String(column.key)}
            className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
            style={{ width: column.width || `${100 / columns.length}%` }}
          >
            {column.header}
          </div>
        ))}
      </div>
      
      {/* 가상화된 바디 */}
      <div
        className="relative overflow-auto"
        style={{ height: containerHeight }}
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      >
        <div style={{ height: totalHeight, position: 'relative' }}>
          <div
            style={{
              transform: `translateY(${offsetY}px)`,
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
            }}
          >
            {visibleItems.items.map((item, index) => (
              <div
                key={visibleItems.startIndex + index}
                className="flex border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                style={{ height: rowHeight }}
              >
                {columns.map((column) => (
                  <div
                    key={String(column.key)}
                    className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 flex items-center"
                    style={{ width: column.width || `${100 / columns.length}%` }}
                  >
                    {column.render 
                      ? column.render(item[column.key], item)
                      : String(item[column.key])
                    }
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

VirtualTable.displayName = 'VirtualTable';

// 지연 로딩 컨테이너
interface LazyContainerProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  threshold?: number;
  rootMargin?: string;
}

export const LazyContainer = memo<LazyContainerProps>(({
  children,
  fallback = <div className="animate-pulse bg-gray-200 dark:bg-gray-700 rounded h-32" />,
  threshold = 0.1,
  rootMargin = '100px',
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return (
    <div ref={ref}>
      {isVisible ? children : fallback}
    </div>
  );
});

LazyContainer.displayName = 'LazyContainer';

// 메모이제이션된 차트 래퍼
interface MemoizedChartProps {
  data: any[];
  children: React.ReactNode;
}

export const MemoizedChart = memo<MemoizedChartProps>(({ data, children }) => {
  return <>{children}</>;
}, (prevProps, nextProps) => {
  // 데이터가 실제로 변경되었는지 깊은 비교
  return JSON.stringify(prevProps.data) === JSON.stringify(nextProps.data);
});

MemoizedChart.displayName = 'MemoizedChart';