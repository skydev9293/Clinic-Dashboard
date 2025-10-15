import {
  formatCurrency,
  formatDate,
  formatPercentage,
  abbreviateNumber,
  calculatePercentageChange,
  getStatusColor,
  truncateText,
} from '@/utils/formatters';

describe('formatters utility functions', () => {
  describe('formatCurrency', () => {
    it('should format positive numbers as USD currency', () => {
      expect(formatCurrency(1000)).toBe('$1,000');
      expect(formatCurrency(1234567)).toBe('$1,234,567');
    });

    it('should format zero correctly', () => {
      expect(formatCurrency(0)).toBe('$0');
    });

    it('should format negative numbers correctly', () => {
      expect(formatCurrency(-500)).toBe('-$500');
    });

    it('should format decimal numbers without decimals', () => {
      expect(formatCurrency(1234.56)).toBe('$1,235');
    });
  });

  describe('formatDate', () => {
    it('should format ISO date strings correctly', () => {
      const result = formatDate('2024-01-15T12:00:00Z');
      expect(result).toMatch(/Jan 1[45], 2024/);
    });

    it('should handle different date formats', () => {
      const result = formatDate('2024-12-25T12:00:00Z');
      expect(result).toMatch(/Dec 2[45], 2024/);
    });
  });

  describe('formatPercentage', () => {
    it('should format percentage with default 1 decimal', () => {
      expect(formatPercentage(75.5)).toBe('75.5%');
    });

    it('should format percentage with custom decimals', () => {
      expect(formatPercentage(75.567, 2)).toBe('75.57%');
    });

    it('should format whole numbers correctly', () => {
      expect(formatPercentage(100)).toBe('100.0%');
    });

    it('should format zero correctly', () => {
      expect(formatPercentage(0)).toBe('0.0%');
    });
  });

  describe('abbreviateNumber', () => {
    it('should abbreviate millions correctly', () => {
      expect(abbreviateNumber(1000000)).toBe('1.0M');
      expect(abbreviateNumber(2500000)).toBe('2.5M');
    });

    it('should abbreviate thousands correctly', () => {
      expect(abbreviateNumber(1000)).toBe('1.0K');
      expect(abbreviateNumber(5500)).toBe('5.5K');
    });

    it('should not abbreviate numbers under 1000', () => {
      expect(abbreviateNumber(999)).toBe('999');
      expect(abbreviateNumber(100)).toBe('100');
    });

    it('should handle zero', () => {
      expect(abbreviateNumber(0)).toBe('0');
    });
  });

  describe('calculatePercentageChange', () => {
    it('should calculate positive change correctly', () => {
      expect(calculatePercentageChange(150, 100)).toBe(50);
    });

    it('should calculate negative change correctly', () => {
      expect(calculatePercentageChange(75, 100)).toBe(-25);
    });

    it('should return 0 when previous is 0', () => {
      expect(calculatePercentageChange(100, 0)).toBe(0);
    });

    it('should handle equal values', () => {
      expect(calculatePercentageChange(100, 100)).toBe(0);
    });

    it('should handle decimal values', () => {
      expect(calculatePercentageChange(110, 100)).toBe(10);
    });
  });

  describe('getStatusColor', () => {
    it('should return correct color for Active status', () => {
      expect(getStatusColor('Active')).toBe('#4caf50');
    });

    it('should return correct color for Critical status', () => {
      expect(getStatusColor('Critical')).toBe('#f44336');
    });

    it('should return correct color for Discharged status', () => {
      expect(getStatusColor('Discharged')).toBe('#9e9e9e');
    });

    it('should return correct color for Scheduled status', () => {
      expect(getStatusColor('Scheduled')).toBe('#2196f3');
    });

    it('should return default color for unknown status', () => {
      expect(getStatusColor('Unknown')).toBe('#757575');
    });
  });

  describe('truncateText', () => {
    it('should truncate text longer than maxLength', () => {
      expect(truncateText('This is a long text', 10)).toBe('This is a ...');
    });

    it('should not truncate text shorter than maxLength', () => {
      expect(truncateText('Short', 10)).toBe('Short');
    });

    it('should not truncate text equal to maxLength', () => {
      expect(truncateText('Exactly10!', 10)).toBe('Exactly10!');
    });

    it('should handle empty string', () => {
      expect(truncateText('', 10)).toBe('');
    });
  });
});
