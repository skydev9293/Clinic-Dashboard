import { Revenue, DailyStats, Appointment, Patient } from '@/types';

/**
 * Calculates total revenue from an array of revenue records
 * @param revenues - Array of revenue records
 * @returns Total revenue
 */
export const calculateTotalRevenue = (revenues: Revenue[]): number => {
  return revenues.reduce((sum, revenue) => sum + revenue.amount, 0);
};

/**
 * Calculates average value from an array of numbers
 * @param values - Array of numbers
 * @returns Average value
 */
export const calculateAverage = (values: number[]): number => {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, val) => acc + val, 0);
  return sum / values.length;
};

/**
 * Groups revenue by department
 * @param revenues - Array of revenue records
 * @returns Object with department totals
 */
export const groupRevenueByDepartment = (
  revenues: Revenue[]
): Record<string, number> => {
  return revenues.reduce((acc, revenue) => {
    acc[revenue.department] = (acc[revenue.department] || 0) + revenue.amount;
    return acc;
  }, {} as Record<string, number>);
};

/**
 * Calculates growth rate between two periods
 * @param current - Current period value
 * @param previous - Previous period value
 * @returns Growth rate as percentage
 */
export const calculateGrowthRate = (current: number, previous: number): number => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
};

/**
 * Filters data by date range
 * @param data - Array of data with date property
 * @param startDate - Start date string
 * @param endDate - End date string
 * @returns Filtered data
 */
export const filterByDateRange = <T extends { date: string }>(
  data: T[],
  startDate: string,
  endDate: string
): T[] => {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  return data.filter((item) => {
    const itemDate = new Date(item.date).getTime();
    return itemDate >= start && itemDate <= end;
  });
};

/**
 * Calculates appointment completion rate
 * @param appointments - Array of appointments
 * @returns Completion rate as percentage
 */
export const calculateCompletionRate = (appointments: Appointment[]): number => {
  if (appointments.length === 0) return 0;
  const completed = appointments.filter((apt) => apt.status === 'Completed').length;
  return (completed / appointments.length) * 100;
};

/**
 * Gets trend direction from values
 * @param current - Current value
 * @param previous - Previous value
 * @returns Trend direction ('up', 'down', or 'stable')
 */
export const getTrendDirection = (
  current: number,
  previous: number
): 'up' | 'down' | 'stable' => {
  const change = current - previous;
  if (Math.abs(change) < 0.01) return 'stable';
  return change > 0 ? 'up' : 'down';
};

/**
 * Calculates patient distribution by status
 * @param patients - Array of patients
 * @returns Object with status counts
 */
export const calculatePatientDistribution = (
  patients: Patient[]
): Record<string, number> => {
  return patients.reduce((acc, patient) => {
    acc[patient.status] = (acc[patient.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
};
