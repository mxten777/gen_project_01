import React, { useState } from 'react';
import { Card, Button, PageHeader } from '../../components/ui';
import Input from '../../components/ui/Input';

type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
type TicketPriority = 'urgent' | 'high' | 'medium' | 'low';
type TicketCategory = 'IT 지원' | '시설 관리' | '인사' | '기타' | '기술';

interface Ticket {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  requester: string;
  assignee?: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
}

interface Comment {
  id: number;
  ticketId: number;
  author: string;
  content: string;
  createdAt: string;
}

const HelpdeskPage: React.FC = () => {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showNewTicketForm, setShowNewTicketForm] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [commentIdCounter, setCommentIdCounter] = useState(100);
  const [ticketIdCounter, setTicketIdCounter] = useState(10);
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: 1,
      title: 'PC 속도 문제',
      description: '컴퓨터가 느려져서 작업에 지장이 있습니다.',
      status: 'open',
      priority: 'high',
      category: 'IT 지원',
      requester: '김철수',
      assignee: '이영희',
      createdAt: '2025-11-10T09:00:00Z',
      updatedAt: '2025-11-10T09:00:00Z',
      comments: [
        {
          id: 1,
          ticketId: 1,
          author: '이영희',
          content: '확인해보겠습니다. 어떤 프로그램 사용 시 특히 느려지나요?',
          createdAt: '2025-11-10T10:30:00Z'
        }
      ]
    },
    {
      id: 2,
      title: '프린터 용지걸림',
      description: '3층 프린터에서 용지가 자주 걸립니다.',
      status: 'in_progress',
      priority: 'medium',
      category: '시설 관리',
      requester: '박민수',
      assignee: '정현우',
      createdAt: '2025-11-09T14:20:00Z',
      updatedAt: '2025-11-10T08:15:00Z',
      comments: [
        {
          id: 2,
          ticketId: 2,
          author: '정현우',
          content: '프린터 점검을 진행하겠습니다.',
          createdAt: '2025-11-10T08:15:00Z'
        }
      ]
    },
    {
      id: 3,
      title: '회의실 예약 시스템 오류',
      description: '회의실 예약이 제대로 되지 않습니다.',
      status: 'resolved',
      priority: 'low',
      category: 'IT 지원',
      requester: '최지영',
      assignee: '이영희',
      createdAt: '2025-11-08T11:00:00Z',
      updatedAt: '2025-11-09T16:30:00Z',
      comments: [
        {
          id: 3,
          ticketId: 3,
          author: '이영희',
          content: '시스템 업데이트를 통해 문제를 해결했습니다.',
          createdAt: '2025-11-09T16:30:00Z'
        }
      ]
    }
  ]);

  const [newTicket, setNewTicket] = useState({
    title: '',
    description: '',
    priority: 'medium' as TicketPriority,
    category: 'IT 지원' as TicketCategory
  });

  const getStatusBadge = (status: TicketStatus) => {
    const statusMap = {
      'open': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'in_progress': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'resolved': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'closed': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-50'
    };
    return statusMap[status];
  };

  const getStatusText = (status: TicketStatus) => {
    const statusText = {
      'open': '신규',
      'in_progress': '진행중',
      'resolved': '해결됨',
      'closed': '완료'
    };
    return statusText[status];
  };

  const getPriorityBadge = (priority: TicketPriority) => {
    const priorityMap = {
      'urgent': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'high': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'medium': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'low': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-50'
    };
    return priorityMap[priority];
  };

  const getPriorityText = (priority: TicketPriority) => {
    const priorityText = {
      'urgent': '긴급',
      'high': '높음',
      'medium': '보통',
      'low': '낮음'
    };
    return priorityText[priority];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ko-KR');
  };

  const openTickets = tickets.filter(t => t.status === 'open').length;
  const inProgressTickets = tickets.filter(t => t.status === 'in_progress').length;
  const resolvedTickets = tickets.filter(t => t.status === 'resolved').length;
  const closedTickets = tickets.filter(t => t.status === 'closed').length;

  const addComment = () => {
    if (newComment.trim() && selectedTicket) {
      const comment: Comment = {
        id: commentIdCounter,
        ticketId: selectedTicket.id,
        author: '현재 사용자',
        content: newComment,
        createdAt: new Date().toISOString()
      };
      
      setTickets(tickets.map(ticket => 
        ticket.id === selectedTicket.id 
          ? { ...ticket, comments: [...ticket.comments, comment] }
          : ticket
      ));
      
      setSelectedTicket({
        ...selectedTicket,
        comments: [...selectedTicket.comments, comment]
      });
      
      setNewComment('');
      setCommentIdCounter(commentIdCounter + 1);
    }
  };

  const createTicket = () => {
    if (newTicket.title && newTicket.description) {
      const ticket: Ticket = {
        id: ticketIdCounter,
        title: newTicket.title,
        description: newTicket.description,
        status: 'open',
        priority: newTicket.priority,
        category: newTicket.category,
        requester: '현재 사용자',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        comments: []
      };
      
      setTickets([ticket, ...tickets]);
      setNewTicket({
        title: '',
        description: '',
        priority: 'medium',
        category: 'IT 지원'
      });
      setShowNewTicketForm(false);
      setTicketIdCounter(ticketIdCounter + 1);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="헬프데스크"
        description="지원 요청을 관리하고 고객 문의에 신속하게 대응하세요"
        actions={
          <Button 
            onClick={() => setShowNewTicketForm(true)}
            variant="primary"
          >
            새 티켓 생성
          </Button>
        }
      />

      {/* 통계 카드 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
          <Card.Body className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">📋</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                  신규
                </p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{openTickets}</p>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-700">
          <Card.Body className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">⚡</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                  진행중
                </p>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{inProgressTickets}</p>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
          <Card.Body className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">✅</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                  해결됨
                </p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{resolvedTickets}</p>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border-gray-200 dark:border-gray-700">
          <Card.Body className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-gray-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">📁</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                  완료
                </p>
                <p className="text-2xl font-bold text-gray-600 dark:text-gray-200">{closedTickets}</p>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 새 티켓 생성 폼 */}
        {showNewTicketForm && (
          <Card>
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                새 지원 요청
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    제목
                  </label>
                  <input
                    type="text"
                    value={newTicket.title}
                    onChange={(e) => setNewTicket({...newTicket, title: e.target.value})}
                    className="w-full px-4 py-3 text-sm border border-gray-300 dark:border-gray-500 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 placeholder-gray-500 dark:placeholder-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
                    placeholder="문제를 간단히 설명해주세요"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    카테고리
                  </label>
                  <select
                    value={newTicket.category}
                    onChange={(e) => setNewTicket({...newTicket, category: e.target.value as TicketCategory})}
                    className="w-full px-4 py-3 text-sm border border-gray-300 dark:border-gray-500 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
                  >
                    <option value="IT 지원">IT 지원</option>
                    <option value="시설 관리">시설 관리</option>
                    <option value="인사">인사</option>
                    <option value="기타">기타</option>
                    <option value="기술">기술</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    우선순위
                  </label>
                  <select
                    value={newTicket.priority}
                    onChange={(e) => setNewTicket({...newTicket, priority: e.target.value as TicketPriority})}
                    className="w-full px-4 py-3 text-sm border border-gray-300 dark:border-gray-500 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
                  >
                    <option value="low">낮음</option>
                    <option value="medium">보통</option>
                    <option value="high">높음</option>
                    <option value="urgent">긴급</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    상세 설명
                  </label>
                  <textarea
                    value={newTicket.description}
                    onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 text-sm border border-gray-300 dark:border-gray-500 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 placeholder-gray-500 dark:placeholder-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none shadow-sm"
                    placeholder="문제에 대한 자세한 설명을 입력해주세요"
                  />
                </div>

                <div className="flex space-x-3">
                  <Button onClick={createTicket} variant="primary">
                    티켓 생성
                  </Button>
                  <Button 
                    onClick={() => setShowNewTicketForm(false)} 
                    variant="outline"
                  >
                    취소
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        )}

        {/* 티켓 목록 */}
        <Card>
          <Card.Header>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
              지원 요청 목록
            </h2>
          </Card.Header>
          <Card.Body>
            {tickets.length === 0 ? (
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📝</span>
              </div>
            ) : null}
            {tickets.length === 0 ? (
              <div className="text-center py-8 text-gray-600 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-lg font-medium">등록된 지원 요청이 없습니다</p>
                <p className="text-sm">새로운 지원 요청을 등록해보세요!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="p-4 border rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors dark:border-gray-600"
                    onClick={() => setSelectedTicket(ticket)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-medium text-gray-900 dark:text-gray-50">{ticket.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200`}>
                            #{ticket.id}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{ticket.description}</p>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(ticket.status)}`}>
                            {getStatusText(ticket.status)}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadge(ticket.priority)}`}>
                            {getPriorityText(ticket.priority)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>

        {/* 선택된 티켓 상세보기 */}
        {selectedTicket && (
          <Card className="lg:col-span-2">
            <Card.Header>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                  티켓 상세 - #{selectedTicket.id}
                </h2>
                <Button 
                  onClick={() => setSelectedTicket(null)}
                  variant="outline"
                  size="sm"
                >
                  닫기
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 mb-2">
                    {selectedTicket.title}
                  </h3>
                  <p className="text-gray-900 dark:text-gray-50 leading-relaxed font-medium">
                    {selectedTicket.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-wrap gap-4 text-sm text-gray-800 dark:text-gray-50">
                    <div>
                      <span className="font-medium">상태:</span>
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(selectedTicket.status)}`}>
                        {getStatusText(selectedTicket.status)}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium">우선순위:</span>
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadge(selectedTicket.priority)}`}>
                        {getPriorityText(selectedTicket.priority)}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium">요청자:</span>
                      <span className="ml-2">{selectedTicket.requester}</span>
                    </div>
                    <div>
                      <span className="font-medium">담당자:</span>
                      <span className="ml-2">{selectedTicket.assignee || '미배정'}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 dark:text-gray-50 mb-3">답변</h4>
                  {selectedTicket.comments.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <p className="text-lg font-medium">답변이 없습니다</p>
                      <p className="text-sm opacity-75">첫 번째 답변을 작성해보세요!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedTicket.comments.map((comment) => (
                        <div key={comment.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900 dark:text-gray-50">
                                {comment.author}
                              </span>
                              <span className="text-xs text-gray-600 dark:text-gray-200 bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded">
                                {formatDate(comment.createdAt)}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-900 dark:text-gray-50 leading-relaxed font-medium">
                            {comment.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="답변을 입력해주세요..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                    <div className="mt-3 flex justify-end">
                      <Button onClick={addComment} variant="primary" size="sm">
                        답변 추가
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
    </div>
  );
};

export default HelpdeskPage;