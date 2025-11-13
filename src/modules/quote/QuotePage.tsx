import React, { useState } from 'react';
import { Card, Table, Button, Input, PageHeader } from '../../components/ui';

interface QuoteItem {
  id: number;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface Quote {
  id: number;
  clientName: string;
  clientEmail: string;
  items: QuoteItem[];
  totalAmount: number;
  status: 'draft' | 'sent' | 'approved' | 'rejected';
  createdDate: string;
  validUntil: string;
}

const QuotePage: React.FC = () => {
  const [quotes] = useState<Quote[]>([
    {
      id: 1,
      clientName: '(주)테크솔루션',
      clientEmail: 'contact@techsolution.co.kr',
      items: [
        { id: 1, name: '웹사이트 개발', description: '반응형 웹사이트 제작', quantity: 1, unitPrice: 3000000, totalPrice: 3000000 },
        { id: 2, name: '모바일 앱 개발', description: 'iOS/Android 앱 개발', quantity: 1, unitPrice: 5000000, totalPrice: 5000000 }
      ],
      totalAmount: 8000000,
      status: 'sent',
      createdDate: '2025-11-10',
      validUntil: '2025-12-10'
    },
    {
      id: 2,
      clientName: '글로벌 마케팅',
      clientEmail: 'info@globalmarketing.com',
      items: [
        { id: 3, name: 'SEO 컨설팅', description: '검색엔진 최적화 서비스', quantity: 3, unitPrice: 500000, totalPrice: 1500000 }
      ],
      totalAmount: 1500000,
      status: 'approved',
      createdDate: '2025-11-08',
      validUntil: '2025-12-08'
    },
    {
      id: 3,
      clientName: '스마트 팩토리',
      clientEmail: 'admin@smartfactory.co.kr',
      items: [
        { id: 4, name: '시스템 통합', description: 'ERP 시스템 통합', quantity: 1, unitPrice: 10000000, totalPrice: 10000000 }
      ],
      totalAmount: 10000000,
      status: 'draft',
      createdDate: '2025-11-12',
      validUntil: '2025-12-12'
    }
  ]);

  const [newQuote, setNewQuote] = useState({
    clientName: '',
    clientEmail: '',
    items: [{ name: '', description: '', quantity: 1, unitPrice: 0 }]
  });

  const getStatusBadge = (status: string) => {
    const statusMap = {
      'draft': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-50',
      'sent': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'approved': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'rejected': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.draft;
  };

  const getStatusText = (status: string) => {
    const statusText = {
      'draft': '임시저장',
      'sent': '발송됨',
      'approved': '승인됨',
      'rejected': '거절됨'
    };
    return statusText[status as keyof typeof statusText] || '임시저장';
  };

  const formatCurrency = (amount: number) => {
    return `₩${amount.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="견적 관리"
        description="고객을 위한 견적서를 작성하고 PDF로 다운로드하세요"
      />

      {/* 견적서 정보 */}
      <Card>
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
            견적서 정보
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                고객명
              </label>
              <Input
                type="text"
                placeholder="고객명을 입력하세요"
                value={newQuote.clientName}
                onChange={(e) => setNewQuote({...newQuote, clientName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                이메일
              </label>
              <Input
                type="email"
                placeholder="이메일을 입력하세요"
                value={newQuote.clientEmail}
                onChange={(e) => setNewQuote({...newQuote, clientEmail: e.target.value})}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <Button variant="primary">
              견적서 저장
            </Button>
            <Button variant="secondary">
              PDF 다운로드
            </Button>
            <Button variant="outline">
              이메일 발송
            </Button>
          </div>
        </div>
      </Card>

      {/* 견적 항목 */}
      <Card>
        <Card.Header>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">견적 항목</h2>
        </Card.Header>
        <Card.Body>
          <div className="space-y-4">
            {newQuote.items.map((item, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg dark:border-gray-600">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    항목명
                  </label>
                  <Input
                    type="text"
                    placeholder="항목명"
                    value={item.name}
                    onChange={(e) => {
                      const updatedItems = [...newQuote.items];
                      updatedItems[index].name = e.target.value;
                      setNewQuote({...newQuote, items: updatedItems});
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    설명
                  </label>
                  <Input
                    type="text"
                    placeholder="설명"
                    value={item.description}
                    onChange={(e) => {
                      const updatedItems = [...newQuote.items];
                      updatedItems[index].description = e.target.value;
                      setNewQuote({...newQuote, items: updatedItems});
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    수량
                  </label>
                  <Input
                    type="number"
                    placeholder="1"
                    value={item.quantity}
                    onChange={(e) => {
                      const updatedItems = [...newQuote.items];
                      updatedItems[index].quantity = parseInt(e.target.value) || 1;
                      setNewQuote({...newQuote, items: updatedItems});
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    단가
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={item.unitPrice}
                    onChange={(e) => {
                      const updatedItems = [...newQuote.items];
                      updatedItems[index].unitPrice = parseInt(e.target.value) || 0;
                      setNewQuote({...newQuote, items: updatedItems});
                    }}
                  />
                </div>
              </div>
            ))}
            
            <Button 
              variant="outline" 
              onClick={() => setNewQuote({
                ...newQuote, 
                items: [...newQuote.items, { name: '', description: '', quantity: 1, unitPrice: 0 }]
              })}
            >
              항목 추가
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* 기존 견적서 목록 */}
      <Card>
        <Card.Header>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50">견적서 목록</h2>
        </Card.Header>
        <Card.Body>
          {quotes.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-200">
              <p className="text-lg font-medium">등록된 견적서가 없습니다</p>
              <p className="text-sm">새로운 견적서를 작성해보세요!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <Table.Header>
                  <Table.Row>
                    <Table.HeaderCell>견적서 번호</Table.HeaderCell>
                    <Table.HeaderCell>고객명</Table.HeaderCell>
                    <Table.HeaderCell className="hidden sm:table-cell">이메일</Table.HeaderCell>
                    <Table.HeaderCell>총액</Table.HeaderCell>
                    <Table.HeaderCell>상태</Table.HeaderCell>
                    <Table.HeaderCell className="hidden sm:table-cell">작성일</Table.HeaderCell>
                    <Table.HeaderCell>작업</Table.HeaderCell>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {quotes.map((quote) => (
                    <Table.Row key={quote.id}>
                      <Table.Cell className="font-medium">Q-{quote.id.toString().padStart(3, '0')}</Table.Cell>
                      <Table.Cell>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-gray-50">{quote.clientName}</div>
                          <div className="text-xs text-gray-700 dark:text-gray-200 sm:hidden">{quote.clientEmail}</div>
                        </div>
                      </Table.Cell>
                      <Table.Cell className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm text-gray-800 dark:text-gray-50 hidden sm:table-cell">{quote.clientEmail}</Table.Cell>
                      <Table.Cell className="font-bold text-blue-600 dark:text-blue-400">
                        {formatCurrency(quote.totalAmount)}
                      </Table.Cell>
                      <Table.Cell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(quote.status)}`}>
                          {getStatusText(quote.status)}
                        </span>
                      </Table.Cell>
                      <Table.Cell className="hidden sm:table-cell">{quote.createdDate}</Table.Cell>
                      <Table.Cell>
                        <div className="flex space-x-1 sm:space-x-2">
                          <Button variant="outline" size="sm">
                            보기
                          </Button>
                          <Button variant="secondary" size="sm">
                            PDF
                          </Button>
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default QuotePage;