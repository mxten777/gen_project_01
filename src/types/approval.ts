import { BaseEntity } from '../types';

// 결재 모듈 타입
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';
export type ApprovalPriority = 'high' | 'medium' | 'low';

export interface ApprovalRequest extends BaseEntity {
  title: string;
  requester: string;
  requestDate: string;
  status: ApprovalStatus;
  priority: ApprovalPriority;
  amount?: number;
  category: string;
  description: string;
  assignee?: string;
  comments?: ApprovalComment[];
  attachments?: ApprovalAttachment[];
}

export interface ApprovalComment extends BaseEntity {
  approvalId: string;
  author: string;
  content: string;
  type: 'comment' | 'approval' | 'rejection';
}

export interface ApprovalAttachment extends BaseEntity {
  approvalId: string;
  filename: string;
  url: string;
  size: number;
  mimeType: string;
}