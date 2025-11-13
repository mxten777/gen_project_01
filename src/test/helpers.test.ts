import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { formatCurrency, formatDate, validateEmail } from '../utils/helpers';

describe('Helper Functions', () => {
  describe('formatCurrency', () => {
    it('formats numbers as currency correctly', () => {
      expect(formatCurrency(1234.56)).toBe('₩1,234');
      expect(formatCurrency(0)).toBe('₩0');
      expect(formatCurrency(-500)).toBe('-₩500');
    });
  });

  describe('formatDate', () => {
    it('formats dates correctly', () => {
      const date = new Date('2023-12-25T10:30:00');
      expect(formatDate(date)).toMatch(/2023/);
    });
  });

  describe('validateEmail', () => {
    it('validates email addresses correctly', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
    });
  });
});