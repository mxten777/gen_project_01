import React, { memo, useMemo } from 'react';
import { performanceMetrics } from '../utils/performance';

// 성능 대시보드 컴포넌트
const PerformanceDashboard: React.FC = memo(() => {
  const [metrics, setMetrics] = React.useState<any>(null);
  const [memory, setMemory] = React.useState<any>(null);
  const [resources, setResources] = React.useState<any[]>([]);

  React.useEffect(() => {
    // 초기 메트릭 수집
    const loadMetrics = () => {
      setMetrics(performanceMetrics.getLoadingMetrics());
      setMemory(performanceMetrics.getMemoryUsage());
      setResources(performanceMetrics.getResourceMetrics());
    };

    // 페이지 로드 후 수집
    if (document.readyState === 'complete') {
      loadMetrics();
    } else {
      window.addEventListener('load', loadMetrics);
      return () => window.removeEventListener('load', loadMetrics);
    }

    // 주기적 업데이트
    const interval = setInterval(() => {
      setMemory(performanceMetrics.getMemoryUsage());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const resourcesByType = useMemo(() => {
    const grouped = resources.reduce((acc, resource) => {
      const type = resource.type;
      if (!acc[type]) acc[type] = [];
      acc[type].push(resource);
      return acc;
    }, {} as Record<string, any[]>);

    return Object.entries(grouped).map(([type, items]) => ({
      type,
      count: items.length,
      totalSize: items.reduce((sum, item) => sum + item.size, 0),
      cached: items.filter(item => item.cached).length,
    }));
  }, [resources]);

  if (!metrics && !memory) {
    return (
      <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">성능 대시보드</h2>
      
      {/* 핵심 메트릭 */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="DOM 로딩"
            value={`${metrics.domContentLoaded.toFixed(0)}ms`}
            description="DOM 콘텐츠 로딩 시간"
            color="blue"
          />
          <MetricCard
            title="페이지 완료"
            value={`${metrics.loadComplete.toFixed(0)}ms`}
            description="전체 페이지 로딩 시간"
            color="green"
          />
          <MetricCard
            title="첫 콘텐츠"
            value={`${metrics.firstContentfulPaint.toFixed(0)}ms`}
            description="First Contentful Paint"
            color="yellow"
          />
          <MetricCard
            title="응답 시간"
            value={`${metrics.responseTime.toFixed(0)}ms`}
            description="서버 응답 시간"
            color="purple"
          />
        </div>
      )}

      {/* 메모리 사용량 */}
      {memory && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">메모리 사용량</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">사용 중</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{memory.usedJSHeapSize}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">총 할당</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{memory.totalJSHeapSize}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">사용률</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{memory.usage}</p>
            </div>
          </div>
        </div>
      )}

      {/* 리소스 분석 */}
      {resourcesByType.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">리소스 분석</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    타입
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    개수
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    총 크기
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    캐시됨
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {resourcesByType.map((resource) => (
                  <tr key={resource.type}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {resource.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {resource.count}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {(resource.totalSize / 1024).toFixed(1)} KB
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {resource.cached} / {resource.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
});

// 메트릭 카드 컴포넌트
interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  color: 'blue' | 'green' | 'yellow' | 'purple' | 'red';
}

const MetricCard: React.FC<MetricCardProps> = memo(({ title, value, description, color }) => {
  const colorClasses = {
    blue: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20',
    green: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20',
    yellow: 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20',
    purple: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20',
    red: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20',
  };

  return (
    <div className={`rounded-lg p-6 ${colorClasses[color]}`}>
      <h3 className="text-sm font-medium opacity-75">{title}</h3>
      <p className="text-2xl font-bold mt-1">{value}</p>
      <p className="text-xs mt-2 opacity-75">{description}</p>
    </div>
  );
});

MetricCard.displayName = 'MetricCard';
PerformanceDashboard.displayName = 'PerformanceDashboard';

export default PerformanceDashboard;