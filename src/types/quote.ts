import { BaseEntity } from '../types';

// 견적 모듈 타입
export type QuoteStatus = 'draft' | 'sent' | 'approved' | 'rejected';

export interface Quote extends BaseEntity {
  clientName: string;
  clientEmail: string;
  items: QuoteItem[];
  totalAmount: number;
  status: QuoteStatus;
  validUntil: string;
  notes?: string;
  termsAndConditions?: string;
}

export interface QuoteItem extends BaseEntity {
  quoteId: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  category?: string;
}

export interface QuoteTemplate extends BaseEntity {
  name: string;
  description: string;
  items: Omit<QuoteItem, 'quoteId'>[];
  isDefault?: boolean;
}