import { BaseEntity } from '../types';

// 일정 관리 타입
export type ReminderType = '마감일' | '정기계산' | '회의' | '지원';
export type ReminderPriority = 'high' | 'medium' | 'low';

export interface Reminder extends BaseEntity {
  title: string;
  description?: string;
  date: string;
  type: ReminderType;
  priority: ReminderPriority;
  completed: boolean;
  userId: string;
  isRecurring?: boolean;
  recurringPattern?: RecurringPattern;
  notifications?: ReminderNotification[];
}

export interface RecurringPattern {
  type: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number; // 매 N일/주/월/년
  endDate?: string;
  daysOfWeek?: number[]; // 0=일요일, 1=월요일, ...
  dayOfMonth?: number; // 월별 반복시 특정 일
}

export interface ReminderNotification {
  id: string;
  reminderId: string;
  notifyBefore: number; // 분 단위
  type: 'email' | 'push' | 'sms';
  sent: boolean;
  sentAt?: string;
}