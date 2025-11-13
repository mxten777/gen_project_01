import React from 'react';
import { Card } from './ui';

const DashboardSummary: React.FC = () => {
  // TODO: 실제 데이터 연결 시 props 로 데이터를 받아올 예정
  const summaryData = [
    {
      title: '진행중 업무',
      value: '3',
      icon: '📊',
      color: 'primary',
      change: '+2',
      changeType: 'increase'
    },
    {
      title: '월 총 매출',
      value: '₩12,000,000',
      icon: '💰',
      color: 'green',
      change: '+15%',
      changeType: 'increase'
    },
    {
      title: '대기중 업무',
      value: '5',
      icon: '⏳',
      color: 'yellow',
      change: '-2',
      changeType: 'decrease'
    },
    {
      title: '다음 일정까지',
      value: 'D-5',
      icon: '📅',
      color: 'blue',
      change: '11/20',
      changeType: 'neutral'
    }
  ];

  const getCardStyles = (color: string) => {
    const styles = {
      primary: 'border-blue-200/50 dark:border-blue-700/50 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-blue-500/10',
      green: 'border-green-200/50 dark:border-green-700/50 hover:border-green-300 dark:hover:border-green-600 hover:shadow-green-500/10',
      yellow: 'border-orange-200/50 dark:border-orange-700/50 hover:border-orange-300 dark:hover:border-orange-600 hover:shadow-orange-500/10',
      blue: 'border-purple-200/50 dark:border-purple-700/50 hover:border-purple-300 dark:hover:border-purple-600 hover:shadow-purple-500/10'
    };
    return styles[color as keyof typeof styles] || styles.primary;
  };

  const getValueColor = (color: string) => {
    const colors = {
      primary: 'text-blue-700 dark:text-blue-300',
      green: 'text-green-700 dark:text-green-400',
      yellow: 'text-orange-700 dark:text-orange-400',
      blue: 'text-purple-700 dark:text-purple-400'
    };
    return colors[color as keyof typeof colors] || colors.primary;
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case 'increase': return 'text-green-600 dark:text-green-400';
      case 'decrease': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-500 dark:text-gray-300';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-0">
      {summaryData.map((item, index) => (
        <Card 
          key={index}
          className={`${getCardStyles(item.color)} animate-slide-up hover-lift overflow-hidden relative bg-white dark:bg-gray-900`}
          style={{ animationDelay: `${index * 0.1}s` }}
          hover={true}
        >
          {/* ?? ????? ?? */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
          
          <Card.Body className="p-4 sm:p-5 relative z-10">
            <div className="text-center">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="text-2xl sm:text-3xl animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                  {item.icon}
                </div>
                <span className={`text-xs sm:text-sm px-3 py-1 rounded-full ${getChangeColor(item.changeType)} bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-semibold shadow-sm`}>
                  {item.change}
                </span>
              </div>
              <p className="text-sm sm:text-base text-gray-800 dark:text-gray-50 mb-2 sm:mb-3 font-bold">{item.title}</p>
              <p className={`text-xl sm:text-2xl lg:text-3xl font-black ${getValueColor(item.color)} leading-tight animate-pulse-subtle`}>{item.value}</p>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default DashboardSummary;