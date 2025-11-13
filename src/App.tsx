import React, { useState, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LoadingOverlay } from './components/ui';
import { setupPerformanceMonitoring } from './utils/performance';
import { 
  DashboardPage, 
  ApprovalPage, 
  ReminderPage, 
  QuotePage, 
  HelpdeskPage 
} from './components/LazyComponents';

// 성능 대시보드 지연 로딩
const LazyPerformanceDashboard = React.lazy(() => import('./components/PerformanceDashboard'));

function Navigation({ sidebarOpen, setSidebarOpen, dark }: { sidebarOpen: boolean; setSidebarOpen: (open: boolean) => void; dark: boolean }) {
  const location = useLocation();
  
  const navItems = [
    { path: '/', name: '대시보드', icon: '📊', color: 'text-blue-600 dark:text-blue-400' },
    { path: '/approval', name: '결재', icon: '✅', color: 'text-green-600 dark:text-green-400' },
    { path: '/quote', name: '견적', icon: '💰', color: 'text-yellow-600 dark:text-yellow-400' },
    { path: '/reminder', name: '일정', icon: '⏰', color: 'text-orange-600 dark:text-orange-400' },
    { path: '/helpdesk', name: '헬프데스크', icon: '💬', color: 'text-purple-600 dark:text-purple-400' },
    { path: '/performance', name: '성능', icon: '⚡', color: 'text-red-600 dark:text-red-400' },
  ];

  return (
    <>
      {/* 데스크톱 사이드바 */}
      <aside 
        className="hidden sm:flex w-64 border-r flex-col shadow-sm"
        style={{
          backgroundColor: dark ? '#374151' : '#ffffff',
          borderColor: dark ? '#6b7280' : '#e5e7eb'
        }}
      >
        <div className="p-6">
          <h2 
            className="text-lg font-bold text-gray-800 mb-6" 
            style={{ color: dark ? '#f9fafb' : '#1f2937' }}
            data-debug="sidebar-title"
          >
            비브 오피스 허브
          </h2>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                    isActive
                      ? 'bg-blue-100 shadow-lg border border-blue-200'
                      : 'hover:bg-gray-100'
                  }`}
                  style={{
                    backgroundColor: isActive 
                      ? (dark ? '#1d4ed8' : '#dbeafe')
                      : 'transparent',
                    color: isActive 
                      ? (dark ? '#ffffff' : '#1e40af')
                      : (dark ? '#f9fafb' : '#374151'),
                    borderColor: isActive 
                      ? (dark ? '#2563eb' : '#93c5fd')
                      : 'transparent'
                  }}
                  data-debug={`nav-link-${item.path}`}
                >
                  <span className={`text-xl ${item.color} group-hover:animate-float`}>{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-blue-500 dark:bg-purple-400 animate-glow"></div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* 모바일 사이드바 */}
      <aside 
        id="mobile-sidebar"
        className={`sm:hidden fixed inset-y-0 left-0 z-40 w-72 sm:w-80 transform transition-transform duration-300 ease-in-out border-r shadow-lg ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          backgroundColor: dark ? '#374151' : '#ffffff',
          borderColor: dark ? '#6b7280' : '#e5e7eb'
        }}
      >
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 
              className="text-lg font-bold text-gray-800" 
              style={{ color: dark ? '#f9fafb' : '#1f2937' }}
              data-debug="mobile-sidebar-title"
            >
              비브 오피스 허브
            </h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{
                backgroundColor: dark ? '#4b5563' : '#f3f4f6',
                color: dark ? '#f9fafb' : '#4b5563'
              }}
              data-debug="mobile-sidebar-close"
            >
              ✕
            </button>
          </div>
          <nav className="space-y-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 group ${
                    isActive
                      ? 'shadow-lg'
                      : 'hover:bg-gray-100'
                  }`}
                  style={{
                    backgroundColor: isActive 
                      ? (dark ? '#1d4ed8' : '#dbeafe')
                      : 'transparent',
                    color: isActive 
                      ? (dark ? '#ffffff' : '#1e40af')
                      : (dark ? '#f9fafb' : '#374151'),
                    borderColor: isActive 
                      ? (dark ? '#2563eb' : '#93c5fd')
                      : 'transparent'
                  }}
                  data-debug={`mobile-nav-link-${item.path}`}
                >
                  <span className={`text-2xl ${item.color} group-hover:animate-float`}>{item.icon}</span>
                  <span className="font-medium text-lg">{item.name}</span>
                  {isActive && (
                    <div className="ml-auto w-3 h-3 rounded-full bg-blue-500 dark:bg-purple-400 animate-glow"></div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  React.useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
    console.log('Dark mode:', dark, 'HTML classes:', document.documentElement.className);
  }, [dark]);

  React.useEffect(() => {
    // 성능 모니터링 설정
    setupPerformanceMonitoring();
  }, []);

  const toggleDarkMode = () => {
    setDark(!dark);
  };

  return (
    <Router>
      <div className="min-h-screen transition-colors duration-300" style={{
        background: dark 
          ? '#1f2937'
          : 'linear-gradient(135deg, #dbeafe, #ffffff, #faf5ff)'
      }}>
        
        {/* 헤더 */}
        <header 
          className="fixed top-0 left-0 right-0 border-b shadow-xl z-50 overflow-hidden"
          style={{
            background: dark 
              ? '#374151' 
              : '#ffffff',
            borderColor: dark ? '#6b7280' : '#e5e7eb'
          }}
        >
          <div className="relative z-10 px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 sm:h-20">
              {/* 모바일 햄버거 버튼 + 로고 */}
              <div className="flex items-center space-x-3 sm:space-x-4">
                {/* 모바일 햄버거 버튼 */}
                <button 
                  className="sm:hidden w-11 h-11 rounded-xl backdrop-blur-md border-2 hover:scale-105 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 shadow-lg hover:shadow-xl" 
                  style={{
                    backgroundColor: dark ? '#1f2937' : '#ffffff',
                    borderColor: dark ? '#60a5fa' : '#3b82f6',
                    color: dark ? '#60a5fa' : '#1d4ed8'
                  }}
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  aria-label={sidebarOpen ? "메뉴 닫기" : "메뉴 열기"}
                  aria-expanded={sidebarOpen}
                  aria-controls="mobile-sidebar"
                >
                  <span className="text-xl font-bold">
                    {sidebarOpen ? '✕' : '☰'}
                  </span>
                </button>

                {/* 로고 및 브랜드명 */}
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl p-1 sm:p-2 shadow-md">
                    <img 
                      src={dark ? "/images/baikal_logo_white.png" : "/images/baikal_logo_trans.png"}
                      alt="Baikal Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="hidden sm:block">
                    <h1 
                      className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900" 
                      style={{ color: dark ? '#f9fafb' : '#111827' }}
                    >
                      Vibe Office Hub
                    </h1>
                    <span 
                      className="text-xs sm:text-sm text-gray-600" 
                      style={{ color: dark ? '#e5e7eb' : '#4b5563' }}
                    >
                      Business Management Suite
                    </span>
                  </div>
                  {/* 모바일용 간소화된 제목 */}
                  <div className="sm:hidden">
                    <h1 
                      className="text-lg font-bold text-gray-900" 
                      style={{ color: dark ? '#f9fafb' : '#111827' }}
                    >
                      Vibe Hub
                    </h1>
                  </div>
                </div>
              </div>
              
              {/* 오른쪽 옵션 */}
              <div className="flex items-center space-x-3 sm:space-x-6">
                {/* 다크모드 토글 */}
                <div className="relative">
                  <button 
                    onClick={toggleDarkMode} 
                    className="relative w-16 h-8 sm:w-20 sm:h-10 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-lg hover:shadow-xl border-2"
                    style={{
                      background: dark 
                        ? 'linear-gradient(to right, #1e293b, #475569)' 
                        : 'linear-gradient(to right, #fbbf24, #f59e0b)',
                      borderColor: dark ? '#60a5fa' : '#f59e0b'
                    }}
                    title={dark ? '라이트 모드로 전환' : '다크 모드로 전환'}
                    aria-label={dark ? '라이트 모드로 전환' : '다크 모드로 전환'}
                  >
                    {/* 슬라이더 원 */}
                    <div 
                      className={`absolute top-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full shadow-lg transform transition-all duration-300 flex items-center justify-center border ${
                        dark ? 'translate-x-9 sm:translate-x-11' : 'translate-x-1'
                      }`}
                      style={{
                        backgroundColor: dark ? '#1f2937' : '#ffffff',
                        borderColor: dark ? '#3b82f6' : '#f59e0b'
                      }}
                    >
                      <span className="text-xs sm:text-sm font-bold">
                        {dark ? '🌙' : '☀️'}
                      </span>
                    </div>
                  </button>
                </div>
                
                {/* 프로필 설정 버튼 */}
                <button 
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl hover:scale-105 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 shadow-md hover:shadow-lg border-2"
                  style={{
                    backgroundColor: dark ? '#1f2937' : '#f8fafc',
                    borderColor: dark ? '#64748b' : '#cbd5e1',
                    color: dark ? '#e2e8f0' : '#475569'
                  }}
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* 모바일 오버레이 */}
        {sidebarOpen && (
          <div 
            className="sm:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-30 transition-opacity duration-300"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="flex pt-16 sm:pt-20">
          <Navigation sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} dark={dark} />
          
          {/* 메인 콘텐츠 */}
          <main className="flex-1 overflow-auto">
            <div className="p-3 sm:p-6 lg:p-8">
              <Suspense fallback={
                <LoadingOverlay 
                  isLoading={true} 
                  message="페이지를 로딩중입니다..." 
                />
              }>
                <Routes>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/approval" element={<ApprovalPage />} />
                  <Route path="/quote" element={<QuotePage />} />
                  <Route path="/reminder" element={<ReminderPage />} />
                  <Route path="/helpdesk" element={<HelpdeskPage />} />
                  <Route path="/performance" element={<LazyPerformanceDashboard />} />
                </Routes>
              </Suspense>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}