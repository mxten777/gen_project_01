import React, { useState } from 'react';
import { Card, Table, Button, PageHeader } from '../../components/ui';

interface ApprovalRequest {
  id: number;
  title: string;
  requester: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  priority: 'high' | 'medium' | 'low';
  amount?: number;
  category: string;
  description: string;
}

export function ApprovalPage() {
  const [approvalRequests] = useState<ApprovalRequest[]>([
    {
      id: 1,
      title: '사무용품 구매 요청',
      requester: '김철수',
      requestDate: '2025-11-10',
      status: 'pending',
      priority: 'medium',
      amount: 150000,
      category: '사무용품',
      description: '프린터 토너 및 A4 용지 구매'
    },
    {
      id: 2,
      title: '출장비 정산 승인',
      requester: '이영희',
      requestDate: '2025-11-09',
      status: 'approved',
      priority: 'high',
      amount: 450000,
      category: '출장비',
      description: '부산 지점 방문 출장비'
    },
    {
      id: 3,
      title: '소프트웨어 라이센스 구매',
      requester: '박민수',
      requestDate: '2025-11-08',
      status: 'pending',
      priority: 'high',
      amount: 1200000,
      category: '소프트웨어',
      description: 'Adobe Creative Suite 연간 라이센스'
    },
    {
      id: 4,
      title: '회사 행사 예산 승인',
      requester: '최지영',
      requestDate: '2025-11-07',
      status: 'rejected',
      priority: 'low',
      amount: 300000,
      category: '행사비',
      description: '연말 송년회 예산'
    },
    {
      id: 5,
      title: '장비 구매 요청',
      requester: '정현우',
      requestDate: '2025-11-06',
      status: 'approved',
      priority: 'medium',
      amount: 800000,
      category: '장비',
      description: '노트북 및 모니터 구매'
    }
  ]);

  const getStatusBadge = (status: string) => {
    const statusMap = {
      'pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'approved': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'rejected': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityMap = {
      'high': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'medium': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'low': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-50'
    };
    return priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium;
  };

  const getStatusText = (status: string) => {
    const statusText = {
      'pending': '대기중',
      'approved': '승인됨',
      'rejected': '반려됨'
    };
    return statusText[status as keyof typeof statusText] || '대기중';
  };

  const getPriorityText = (priority: string) => {
    const priorityText = {
      'high': '높음',
      'medium': '보통',
      'low': '낮음'
    };
    return priorityText[priority as keyof typeof priorityText] || '보통';
  };

  const formatAmount = (amount?: number) => {
    if (!amount) return '-';
    return `₩${amount.toLocaleString()}`;
  };

  const pendingCount = approvalRequests.filter(req => req.status === 'pending').length;
  const approvedCount = approvalRequests.filter(req => req.status === 'approved').length;
  const rejectedCount = approvalRequests.filter(req => req.status === 'rejected').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="전자결재"
        description="결재 요청 현황을 확인하고 승인/반려 처리를 진행하세요"
        actions={
          <Button variant="primary">
            새 결재 요청
          </Button>
        }
      />

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-700">
          <Card.Body className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">⏳</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">대기 중</p>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{pendingCount}건</p>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
          <Card.Body className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">✅</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">승인됨</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{approvedCount}건</p>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-700">
          <Card.Body className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">❌</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">반려됨</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{rejectedCount}건</p>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* 결재 요청 목록 */}
      <Card>
        <Card.Header>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">결재 요청 목록</h2>
        </Card.Header>
        <Card.Body>
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>제목</Table.HeaderCell>
                <Table.HeaderCell>요청자</Table.HeaderCell>
                <Table.HeaderCell>카테고리</Table.HeaderCell>
                <Table.HeaderCell>금액</Table.HeaderCell>
                <Table.HeaderCell>우선순위</Table.HeaderCell>
                <Table.HeaderCell>상태</Table.HeaderCell>
                <Table.HeaderCell>요청일</Table.HeaderCell>
                <Table.HeaderCell>작업</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {approvalRequests.map((request) => (
                <Table.Row key={request.id}>
                  <Table.Cell>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-50">{request.title}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-300">{request.description}</p>
                    </div>
                  </Table.Cell>
                  <Table.Cell>{request.requester}</Table.Cell>
                  <Table.Cell>{request.category}</Table.Cell>
                  <Table.Cell className="font-medium">{formatAmount(request.amount)}</Table.Cell>
                  <Table.Cell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadge(request.priority)}`}>
                      {getPriorityText(request.priority)}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(request.status)}`}>
                      {getStatusText(request.status)}
                    </span>
                  </Table.Cell>
                  <Table.Cell>{request.requestDate}</Table.Cell>
                  <Table.Cell>
                    <div className="flex space-x-2">
                      {request.status === 'pending' && (
                        <>
                          <Button variant="secondary" size="sm">
                            승인
                          </Button>
                          <Button variant="outline" size="sm">
                            반려
                          </Button>
                        </>
                      )}
                      <Button variant="outline" size="sm">
                        상세
                      </Button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}

export default ApprovalPage;