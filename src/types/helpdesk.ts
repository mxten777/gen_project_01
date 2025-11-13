import type { BaseEntity } from '../types';

// 헬프데스크 타입
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'urgent' | 'high' | 'medium' | 'low';
export type TicketCategory = 'IT 지원' | '시설 관리' | '인사' | '기타' | '기술';

export interface Ticket extends BaseEntity {
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  requester: string;
  requesterId: string;
  assignee?: string;
  assigneeId?: string;
  comments: TicketComment[];
  attachments?: TicketAttachment[];
  tags?: string[];
  estimatedResolutionTime?: string;
  actualResolutionTime?: string;
}

export interface TicketComment extends BaseEntity {
  ticketId: string;
  author: string;
  authorId: string;
  content: string;
  isInternal?: boolean; // 내부 전용 댓글
  attachments?: TicketAttachment[];
}

export interface TicketAttachment extends BaseEntity {
  ticketId?: string;
  commentId?: string;
  filename: string;
  url: string;
  size: number;
  mimeType: string;
}

export interface TicketTemplate extends BaseEntity {
  name: string;
  category: TicketCategory;
  title: string;
  description: string;
  priority: TicketPriority;
  estimatedResolutionTime?: string;
}