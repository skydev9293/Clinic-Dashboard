import {
  calculateTotalRevenue,
  calculateAverage,
  groupRevenueByDepartment,
  calculateGrowthRate,
  filterByDateRange,
  calculateCompletionRate,
  getTrendDirection,
  calculatePatientDistribution,
} from '@/utils/calculations';
import { Revenue, Appointment, Patient } from '@/types';

describe('calculations utility functions', () => {
  describe('calculateTotalRevenue', () => {
    it('should calculate total revenue correctly', () => {
      const revenues: Revenue[] = [
        { date: '2024-01-01', amount: 1000, department: 'Cardiology', category: 'Consultation' },
        { date: '2024-01-02', amount: 2000, department: 'Neurology', category: 'Surgery' },
        { date: '2024-01-03', amount: 1500, department: 'Orthopedics', category: 'Laboratory' },
      ];
      expect(calculateTotalRevenue(revenues)).toBe(4500);
    });

    it('should return 0 for empty array', () => {
      expect(calculateTotalRevenue([])).toBe(0);
    });
  });

  describe('calculateAverage', () => {
    it('should calculate average correctly', () => {
      expect(calculateAverage([10, 20, 30, 40])).toBe(25);
    });

    it('should return 0 for empty array', () => {
      expect(calculateAverage([])).toBe(0);
    });

    it('should handle single value', () => {
      expect(calculateAverage([42])).toBe(42);
    });

    it('should handle decimal results', () => {
      expect(calculateAverage([1, 2, 3])).toBeCloseTo(2);
    });
  });

  describe('groupRevenueByDepartment', () => {
    it('should group revenues by department', () => {
      const revenues: Revenue[] = [
        { date: '2024-01-01', amount: 1000, department: 'Cardiology', category: 'Consultation' },
        { date: '2024-01-02', amount: 2000, department: 'Cardiology', category: 'Surgery' },
        { date: '2024-01-03', amount: 1500, department: 'Neurology', category: 'Laboratory' },
      ];
      const result = groupRevenueByDepartment(revenues);
      expect(result).toEqual({
        Cardiology: 3000,
        Neurology: 1500,
      });
    });

    it('should return empty object for empty array', () => {
      expect(groupRevenueByDepartment([])).toEqual({});
    });
  });

  describe('calculateGrowthRate', () => {
    it('should calculate positive growth rate', () => {
      expect(calculateGrowthRate(150, 100)).toBe(50);
    });

    it('should calculate negative growth rate', () => {
      expect(calculateGrowthRate(75, 100)).toBe(-25);
    });

    it('should return 100 when previous is 0 and current is positive', () => {
      expect(calculateGrowthRate(100, 0)).toBe(100);
    });

    it('should return 0 when both values are 0', () => {
      expect(calculateGrowthRate(0, 0)).toBe(0);
    });

    it('should handle decimal values', () => {
      expect(calculateGrowthRate(110.5, 100)).toBe(10.5);
    });
  });

  describe('filterByDateRange', () => {
    it('should filter data within date range', () => {
      const data = [
        { date: '2024-01-01', value: 1 },
        { date: '2024-01-15', value: 2 },
        { date: '2024-01-31', value: 3 },
        { date: '2024-02-15', value: 4 },
      ];
      const result = filterByDateRange(data, '2024-01-10', '2024-02-01');
      expect(result).toHaveLength(2);
      expect(result[0].date).toBe('2024-01-15');
      expect(result[1].date).toBe('2024-01-31');
    });

    it('should return empty array when no data in range', () => {
      const data = [{ date: '2024-01-01', value: 1 }];
      const result = filterByDateRange(data, '2024-02-01', '2024-02-28');
      expect(result).toHaveLength(0);
    });
  });

  describe('calculateCompletionRate', () => {
    it('should calculate completion rate correctly', () => {
      const appointments: Appointment[] = [
        {
          id: 'A1',
          patientId: 'P1',
          patientName: 'John',
          doctorName: 'Dr. Smith',
          department: 'Cardiology',
          date: '2024-01-01',
          time: '09:00',
          status: 'Completed',
          type: 'Consultation',
        },
        {
          id: 'A2',
          patientId: 'P2',
          patientName: 'Jane',
          doctorName: 'Dr. Doe',
          department: 'Neurology',
          date: '2024-01-01',
          time: '10:00',
          status: 'Scheduled',
          type: 'Follow-up',
        },
        {
          id: 'A3',
          patientId: 'P3',
          patientName: 'Bob',
          doctorName: 'Dr. Lee',
          department: 'Orthopedics',
          date: '2024-01-01',
          time: '11:00',
          status: 'Completed',
          type: 'Routine',
        },
      ];
      expect(calculateCompletionRate(appointments)).toBeCloseTo(66.67, 1);
    });

    it('should return 0 for empty array', () => {
      expect(calculateCompletionRate([])).toBe(0);
    });

    it('should return 100 when all completed', () => {
      const appointments: Appointment[] = [
        {
          id: 'A1',
          patientId: 'P1',
          patientName: 'John',
          doctorName: 'Dr. Smith',
          department: 'Cardiology',
          date: '2024-01-01',
          time: '09:00',
          status: 'Completed',
          type: 'Consultation',
        },
      ];
      expect(calculateCompletionRate(appointments)).toBe(100);
    });
  });

  describe('getTrendDirection', () => {
    it('should return "up" for positive change', () => {
      expect(getTrendDirection(150, 100)).toBe('up');
    });

    it('should return "down" for negative change', () => {
      expect(getTrendDirection(75, 100)).toBe('down');
    });

    it('should return "stable" for minimal change', () => {
      expect(getTrendDirection(100, 100)).toBe('stable');
      expect(getTrendDirection(100.005, 100)).toBe('stable');
    });
  });

  describe('calculatePatientDistribution', () => {
    it('should calculate patient distribution by status', () => {
      const patients: Patient[] = [
        {
          id: 'P1',
          name: 'John',
          age: 45,
          gender: 'Male',
          diagnosis: 'Hypertension',
          admissionDate: '2024-01-01',
          status: 'Active',
        },
        {
          id: 'P2',
          name: 'Jane',
          age: 32,
          gender: 'Female',
          diagnosis: 'Diabetes',
          admissionDate: '2024-01-02',
          status: 'Active',
        },
        {
          id: 'P3',
          name: 'Bob',
          age: 67,
          gender: 'Male',
          diagnosis: 'Stroke',
          admissionDate: '2024-01-03',
          status: 'Critical',
        },
      ];
      const result = calculatePatientDistribution(patients);
      expect(result).toEqual({
        Active: 2,
        Critical: 1,
      });
    });

    it('should return empty object for empty array', () => {
      expect(calculatePatientDistribution([])).toEqual({});
    });
  });
});
