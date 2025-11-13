import React from 'react';
import DashboardSummary from '../../components/DashboardSummary';
import { Card } from '../../components/ui';
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';

const DashboardPage: React.FC = () => {
  const data = [
    { month: '1월', sales: 12000000, expenses: 8000000 },
    { month: '2월', sales: 15000000, expenses: 9000000 },
    { month: '3월', sales: 11000000, expenses: 7000000 },
    { month: '4월', sales: 17000000, expenses: 12000000 },
    { month: '5월', sales: 16000000, expenses: 10000000 },
    { month: '6월', sales: 14000000, expenses: 9500000 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 페이지 헤더 */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-3 sm:mb-4 animate-slide-up">
          📊 비즈니스 대시보드
        </h1>
        <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-50 mt-3 font-semibold">
          실시간 업무 현황과 성과 지표를 한눈에 확인하세요
        </p>
      </div>

      {/* 요약 통계 카드들 */}
      <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <DashboardSummary />
      </div>

      {/* 상세 정보 섹션 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* 월별 매출/지출 차트 */}
        <Card className="animate-slide-up hover-lift" style={{ animationDelay: '0.4s' }} hover={true}>
          <Card.Header>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-50 mb-2">
              📈 월별 매출 및 지출 현황
            </h3>
            <p className="text-sm sm:text-base text-gray-800 dark:text-gray-50 font-semibold mt-1">
              최근 6개월간의 재무 성과 추이
            </p>
          </Card.Header>
          <Card.Body>
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="month" 
                    className="text-xs sm:text-sm"
                    tick={{ fontSize: 12, fill: 'currentColor' }}
                  />
                  <YAxis 
                    className="text-xs sm:text-sm"
                    tick={{ fontSize: 12, fill: 'currentColor' }}
                    tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                  />
                  <Tooltip 
                    formatter={(value, name) => [
                      `₩${(value as number).toLocaleString()}`, 
                      name === 'sales' ? '매출' : '지출'
                    ]}
                    labelFormatter={(label) => `${label}`}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e5e7eb',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Legend 
                    formatter={(value) => value === 'sales' ? '매출' : '지출'}
                    wrapperStyle={{ fontSize: '14px', fontWeight: '600' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="sales" 
                    stackId="1" 
                    stroke="#3b82f6" 
                    fill="url(#salesGradient)" 
                    strokeWidth={3}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="expenses" 
                    stackId="2" 
                    stroke="#ef4444" 
                    fill="url(#expensesGradient)" 
                    strokeWidth={3}
                  />
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card.Body>
        </Card>

        {/* 빠른 액션 버튼들 */}
        <Card className="animate-slide-up hover-lift" style={{ animationDelay: '0.6s' }} hover={true}>
          <Card.Header>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-50 mb-2">
              ⚡ 빠른 작업
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-200 opacity-90">
              주요 업무를 빠르게 처리하세요
            </p>
          </Card.Header>
          <Card.Body>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { title: '새 결재 요청', icon: '📝', color: 'blue', desc: '결재 문서 작성' },
                { title: '견적서 생성', icon: '💰', color: 'green', desc: '고객 견적 작성' },
                { title: '일정 추가', icon: '📅', color: 'purple', desc: '새 일정 등록' },
                { title: '티켓 생성', icon: '🎫', color: 'orange', desc: '지원 요청 등록' }
              ].map((action, index) => (
                <button
                  key={index}
                  className={`p-3 sm:p-4 rounded-xl border-2 hover:scale-105 transition-all duration-300 text-left group animate-slide-up hover-lift bg-gradient-to-br ${
                    action.color === 'blue' ? 'from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border-blue-200 hover:border-blue-300 dark:from-blue-900/20 dark:to-blue-800/20 dark:border-blue-700' :
                    action.color === 'green' ? 'from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 border-green-200 hover:border-green-300 dark:from-green-900/20 dark:to-green-800/20 dark:border-green-700' :
                    action.color === 'purple' ? 'from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 border-purple-200 hover:border-purple-300 dark:from-purple-900/20 dark:to-purple-800/20 dark:border-purple-700' :
                    'from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 border-orange-200 hover:border-orange-300 dark:from-orange-900/20 dark:to-orange-800/20 dark:border-orange-700'
                  }`}
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl sm:text-2xl group-hover:animate-bounce">{action.icon}</span>
                    <h4 className="font-bold text-gray-900 dark:text-gray-50 text-sm sm:text-base">{action.title}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-medium">{action.desc}</p>
                </button>
              ))}
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* 최근 활동 및 알림 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
        {/* 최근 활동 */}
        <Card className="xl:col-span-2 animate-slide-up hover-lift" style={{ animationDelay: '1.2s' }} hover={true}>
          <Card.Header>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-50 mb-2">
              🕒 최근 활동
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-200 opacity-90">
              오늘의 주요 업무 활동
            </p>
          </Card.Header>
          <Card.Body>
            <div className="space-y-3 sm:space-y-4">
              {[
                { time: '10분 전', action: '김철수님이 프로젝트 예산 결재를 요청했습니다', type: 'approval' },
                { time: '25분 전', action: '신규 고객 견적서가 승인되었습니다', type: 'quote' },
                { time: '1시간 전', action: '월말 정산 회의 일정이 등록되었습니다', type: 'schedule' },
                { time: '2시간 전', action: '서버 점검 지원 티켓이 해결되었습니다', type: 'ticket' }
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 sm:gap-4 p-2 sm:p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full mt-2 animate-glow ${
                    activity.type === 'approval' ? 'bg-blue-500' :
                    activity.type === 'quote' ? 'bg-green-500' :
                    activity.type === 'schedule' ? 'bg-purple-500' :
                    'bg-orange-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm sm:text-base text-gray-900 dark:text-gray-50 font-medium">{activity.action}</p>
                    <div className="text-xs text-gray-500 dark:text-gray-300 mt-1 opacity-80">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

        {/* 중요 알림 */}
        <Card className="animate-slide-up hover-lift" style={{ animationDelay: '1.4s' }} hover={true}>
          <Card.Header>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-50 mb-2">
              🔔 중요 알림
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-200 opacity-90">
              놓치면 안 되는 중요한 사항들
            </p>
          </Card.Header>
          <Card.Body>
            <div className="space-y-3 sm:space-y-4">
              {[
                { priority: 'high', title: '월말 결산 마감', desc: 'D-3일 남음', urgent: true },
                { priority: 'medium', title: '고객 미팅 준비', desc: '내일 오후 2시', urgent: false },
                { priority: 'medium', title: '시스템 업데이트', desc: '주말 예정', urgent: false },
                { priority: 'low', title: '직원 교육', desc: '다음 주 화요일', urgent: false }
              ].map((alert, index) => (
                <div key={index} className={`p-3 sm:p-4 rounded-xl border-l-4 ${
                  alert.priority === 'high' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' :
                  alert.priority === 'medium' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500' :
                  'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                } ${alert.urgent ? 'animate-pulse' : ''}`}>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-gray-900 dark:text-gray-50 text-sm sm:text-base">{alert.title}</h4>
                    {alert.urgent && <span className="text-red-500 text-xs font-bold animate-bounce">긴급!</span>}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-medium">{alert.desc}</p>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;