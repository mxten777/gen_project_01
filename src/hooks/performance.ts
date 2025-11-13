import { useMemo, useCallback, useState, useRef, useEffect } from 'react';

// 가상화된 목록을 위한 훅
interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
}

export const useVirtualList = <T,>({ 
  items, 
  itemHeight, 
  containerHeight, 
  overscan = 5 
}: VirtualListProps<T>) => {
  const [scrollTop, setScrollTop] = useState(0);

  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + overscan,
      items.length
    );

    return {
      startIndex: Math.max(0, startIndex - overscan),
      endIndex,
      items: items.slice(
        Math.max(0, startIndex - overscan),
        endIndex
      ),
    };
  }, [items, itemHeight, containerHeight, scrollTop, overscan]);

  const totalHeight = items.length * itemHeight;
  const offsetY = visibleItems.startIndex * itemHeight;

  return {
    visibleItems: visibleItems.items,
    startIndex: visibleItems.startIndex,
    totalHeight,
    offsetY,
    onScroll: (e: React.UIEvent<HTMLDivElement>) => {
      setScrollTop(e.currentTarget.scrollTop);
    },
  };
};

// 이미지 지연 로딩 훅
export const useLazyImage = (src: string, options?: IntersectionObserverInit) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>('');
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageSrc(src);
          observer.disconnect();
        }
      },
      { threshold: 0.1, ...options }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [src, options]);

  useEffect(() => {
    if (!imageSrc) return;

    const img = new Image();
    img.onload = () => setLoaded(true);
    img.onerror = () => setError(true);
    img.src = imageSrc;
  }, [imageSrc]);

  return {
    ref: imgRef,
    src: loaded ? imageSrc : '',
    loaded,
    error,
  };
};

// 무한 스크롤 훅
interface UseInfiniteScrollProps {
  hasNextPage: boolean;
  fetchNextPage: () => void;
  threshold?: number;
}

export const useInfiniteScroll = ({ 
  hasNextPage, 
  fetchNextPage, 
  threshold = 1.0 
}: UseInfiniteScrollProps) => {
  const [isFetching, setIsFetching] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetching) {
          setIsFetching(true);
          fetchNextPage();
          setIsFetching(false);
        }
      },
      { threshold }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage, threshold, isFetching]);

  return {
    ref: observerRef,
    isFetching,
  };
};

// 메모이제이션된 필터링 훅
export const useFilteredData = <T,>(
  data: T[],
  filterFn: (item: T) => boolean,
  deps: React.DependencyList = []
) => {
  return useMemo(() => {
    return data.filter(filterFn);
  }, [data, ...deps]);
};

// 메모이제이션된 정렬 훅
export const useSortedData = <T,>(
  data: T[],
  sortFn: (a: T, b: T) => number,
  deps: React.DependencyList = []
) => {
  return useMemo(() => {
    return [...data].sort(sortFn);
  }, [data, ...deps]);
};

// 데이터 캐싱 훅
export const useCache = <T,>(key: string, fetchFn: () => Promise<T>, ttl: number = 5 * 60 * 1000) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    // 캐시 확인
    const cachedData = localStorage.getItem(key);
    if (cachedData) {
      const { data: cached, timestamp } = JSON.parse(cachedData);
      if (Date.now() - timestamp < ttl) {
        setData(cached);
        return;
      }
    }

    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchFn();
      setData(result);
      
      // 캐시에 저장
      localStorage.setItem(key, JSON.stringify({
        data: result,
        timestamp: Date.now(),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : '데이터 로딩 실패');
    } finally {
      setLoading(false);
    }
  }, [key, fetchFn, ttl]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const invalidateCache = useCallback(() => {
    localStorage.removeItem(key);
    fetchData();
  }, [key, fetchData]);

  return { data, loading, error, refetch: fetchData, invalidateCache };
};

// 성능 모니터링 훅
export const usePerformanceMonitor = (name: string) => {
  const startTime = useRef<number>();

  useEffect(() => {
    startTime.current = performance.now();
    
    return () => {
      if (startTime.current) {
        const duration = performance.now() - startTime.current;
        console.log(`Performance: ${name} took ${duration.toFixed(2)}ms`);
        
        // 성능 마크 생성
        if ('mark' in performance) {
          performance.mark(`${name}-end`);
          performance.measure(name, `${name}-start`, `${name}-end`);
        }
      }
    };
  }, [name]);

  const mark = useCallback((label: string) => {
    if ('mark' in performance) {
      performance.mark(`${name}-${label}`);
    }
  }, [name]);

  return { mark };
};