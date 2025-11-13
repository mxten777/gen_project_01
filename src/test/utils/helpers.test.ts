import { describe, it, expect } from 'vitest'
import { formatDate, formatCurrency, debounce, validateEmail } from '../../utils/helpers'

describe('Utility Functions', () => {
  describe('formatDate', () => {
    it('formats date correctly with default locale', () => {
      const date = new Date('2023-12-25T10:30:00Z')
      const result = formatDate(date)
      expect(result).toMatch(/2023/)
      expect(result).toMatch(/12/)
      expect(result).toMatch(/25/)
    })

    it('formats date with custom format', () => {
      const date = new Date('2023-12-25')
      const result = formatDate(date, { year: 'numeric', month: 'short' })
      expect(result).toBe('Dec 2023')
    })
  })

  describe('formatCurrency', () => {
    it('formats currency with default settings', () => {
      const result = formatCurrency(1234.56)
      expect(result).toBe('$1,234.56')
    })

    it('formats currency with custom currency', () => {
      const result = formatCurrency(1234.56, 'EUR')
      expect(result).toBe('€1,234.56')
    })

    it('formats currency with custom locale', () => {
      const result = formatCurrency(1234.56, 'USD', 'ko-KR')
      expect(result).toBe('US$1,234.56')
    })
  })

  describe('validateEmail', () => {
    it('validates correct email addresses', () => {
      expect(validateEmail('test@example.com')).toBe(true)
      expect(validateEmail('user.name+tag@domain.co.uk')).toBe(true)
      expect(validateEmail('user123@sub.domain.org')).toBe(true)
    })

    it('rejects invalid email addresses', () => {
      expect(validateEmail('invalid-email')).toBe(false)
      expect(validateEmail('test@')).toBe(false)
      expect(validateEmail('@domain.com')).toBe(false)
      expect(validateEmail('test..test@domain.com')).toBe(false)
      expect(validateEmail('')).toBe(false)
    })
  })

  describe('debounce', () => {
    it('delays function execution', async () => {
      let callCount = 0
      const debouncedFn = debounce(() => {
        callCount++
      }, 100)

      debouncedFn()
      debouncedFn()
      debouncedFn()

      expect(callCount).toBe(0)

      await new Promise(resolve => setTimeout(resolve, 150))
      expect(callCount).toBe(1)
    })

    it('cancels previous calls', async () => {
      let lastValue = ''
      const debouncedFn = debounce((value: string) => {
        lastValue = value
      }, 100)

      debouncedFn('first')
      debouncedFn('second')
      debouncedFn('third')

      await new Promise(resolve => setTimeout(resolve, 150))
      expect(lastValue).toBe('third')
    })
  })
})