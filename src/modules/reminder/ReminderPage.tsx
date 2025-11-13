import React, { useState } from 'react';
import { Card, Button, PageHeader } from '../../components/ui';

interface Reminder {
  id: number;
  title: string;
  date: string;
  type: '마감일' | '정기계산' | '회의' | '지원';
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

const ReminderPage = () => {
  const [reminders, setReminders] = useState<Reminder[]>([
    { 
      id: 1, 
      title: '프로젝트 마감일', 
      date: '2025-11-20', 
      type: '마감일', 
      priority: 'high', 
      completed: false 
    },
    { 
      id: 2, 
      title: '월간 정산 회의', 
      date: '2025-11-25', 
      type: '회의', 
      priority: 'medium', 
      completed: false 
    },
    { 
      id: 3, 
      title: '고객 지원 미팅', 
      date: '2025-11-18', 
      type: '지원', 
      priority: 'low', 
      completed: true 
    },
    { 
      id: 4, 
      title: '분기별 정산', 
      date: '2025-12-01', 
      type: '정기계산', 
      priority: 'high', 
      completed: false 
    }
  ]);

  const [newReminder, setNewReminder] = useState({
    title: '',
    date: '',
    type: '마감일' as Reminder['type'],
    priority: 'medium' as Reminder['priority']
  });

  const addReminder = () => {
    if (newReminder.title && newReminder.date) {
      const reminder: Reminder = {
        id: Date.now(),
        title: newReminder.title,
        date: newReminder.date,
        type: newReminder.type,
        priority: newReminder.priority,
        completed: false
      };
      setReminders([...reminders, reminder]);
      setNewReminder({
        title: '',
        date: '',
        type: '마감일',
        priority: 'medium'
      });
    }
  };

  const toggleComplete = (id: number) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id ? { ...reminder, completed: !reminder.completed } : reminder
    ));
  };

  const deleteReminder = (id: number) => {
    setReminders(reminders.filter(reminder => reminder.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      'high': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'low': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-50'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      '마감일': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      '정기계산': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      '회의': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      '지원': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
    };
    return colors[type as keyof typeof colors] || colors['마감일'];
  };

  const getPriorityText = (priority: string) => {
    const text = {
      'high': '높음',
      'medium': '보통',
      'low': '낮음'
    };
    return text[priority as keyof typeof text] || '보통';
  };

  const totalReminders = reminders.length;
  const completedReminders = reminders.filter(r => r.completed).length;
  const pendingReminders = reminders.filter(r => !r.completed).length;
  const overdueReminders = reminders.filter(r => !r.completed && new Date(r.date) < new Date()).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="일정 관리"
        description="중요한 일정과 마감일을 효율적으로 관리하세요"
      />

      {/* 통계 카드 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
          <Card.Body className="p-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-50">전체 일정</p>
              <p className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{totalReminders}</p>
            </div>
          </Card.Body>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
          <Card.Body className="p-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-50">진행중</p>
              <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{pendingReminders}</p>
            </div>
          </Card.Body>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700">
          <Card.Body className="p-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-50">완료됨</p>
              <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{completedReminders}</p>
            </div>
          </Card.Body>
        </Card>
        
        <Card className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-700">
          <Card.Body className="p-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-50">지연됨</p>
              <p className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{overdueReminders}</p>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 새 일정 추가 */}
        <Card>
          <Card.Header>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">새 일정 추가</h2>
          </Card.Header>
          <Card.Body>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  제목
                </label>
                <input
                  type="text"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="일정 제목을 입력하세요"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  날짜
                </label>
                <input
                  type="date"
                  value={newReminder.date}
                  onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    유형
                  </label>
                  <select
                    value={newReminder.type}
                    onChange={(e) => setNewReminder({ ...newReminder, type: e.target.value as Reminder['type'] })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="마감일">마감일</option>
                    <option value="정기계산">정기계산</option>
                    <option value="회의">회의</option>
                    <option value="지원">지원</option>  
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    우선순위
                  </label>
                  <select
                    value={newReminder.priority}
                    onChange={(e) => setNewReminder({ ...newReminder, priority: e.target.value as Reminder['priority'] })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="high">높음</option>
                    <option value="medium">보통</option>
                    <option value="low">낮음</option>
                  </select>
                </div>
              </div>
              
              <Button 
                onClick={addReminder}
                variant="primary"
                className="w-full"
              >
                일정 추가
              </Button>
            </div>
          </Card.Body>
        </Card>

        {/* 일정 목록 */}
        <Card>
          <Card.Header>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">일정 목록</h2>
          </Card.Header>
          <Card.Body>
            {reminders.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-200">
                <p className="text-lg font-medium">등록된 일정이 없습니다</p>
                <p className="text-sm">새로운 일정을 추가해보세요!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {reminders.map((reminder) => (
                  <div
                    key={reminder.id}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      reminder.completed 
                        ? 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 opacity-75' 
                        : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={reminder.completed}
                          onChange={() => toggleComplete(reminder.id)}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <div>
                          <h3 className={`font-medium ${
                            reminder.completed 
                              ? 'text-gray-500 dark:text-gray-300 line-through' 
                              : 'text-gray-900 dark:text-gray-50'
                          }`}>
                            {reminder.title}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-300">{reminder.date}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(reminder.type)}`}>
                          {reminder.type}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(reminder.priority)}`}>
                          {getPriorityText(reminder.priority)}
                        </span>
                        <Button
                          onClick={() => deleteReminder(reminder.id)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
                        >
                          삭제
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default ReminderPage;